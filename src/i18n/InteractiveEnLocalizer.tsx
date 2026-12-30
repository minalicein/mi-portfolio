import { useEffect, useRef, type ReactNode } from 'react';
import { INTERACTIVE_EN_DICT, INTERACTIVE_EN_PATTERNS } from './interactiveEnDict';
import { useLanguage } from './LanguageContext';

interface InteractiveEnLocalizerProps {
  children: ReactNode;
  className?: string;
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE']);
const ATTRS = ['title', 'placeholder', 'aria-label'] as const;

function translatePhrase(raw: string): string {
  const leading = raw.match(/^\s*/)?.[0] ?? '';
  const trailing = raw.match(/\s*$/)?.[0] ?? '';
  const collapsed = raw.trim().replace(/\s+/g, ' ');
  if (!collapsed) return raw;

  // Direct exact dictionary match (fastest & highest accuracy)
  const exact = INTERACTIVE_EN_DICT[collapsed];
  if (exact !== undefined) {
    return `${leading}${exact}${trailing}`;
  }

  // Pattern replacements for dynamic strings, split JSX fragments, dates, tooltips, composite labels
  let out = collapsed;
  let changed = false;
  for (const [regex, replacement] of INTERACTIVE_EN_PATTERNS) {
    if (regex.test(out)) {
      const next = out.replace(regex, replacement as never);
      if (next !== out) {
        out = next;
        changed = true;
        // Re-check exact dictionary in case a rule normalized a sub-part
        const reExact = INTERACTIVE_EN_DICT[out];
        if (reExact !== undefined) {
          return `${leading}${reExact}${trailing}`;
        }
      }
    }
  }

  return changed ? `${leading}${out}${trailing}` : raw;
}

/**
 * Deterministic ES <-> EN text localizer for interactive project demos and portals.
 * - Saves exact original Spanish strings in WeakMaps so toggling back to ES restores cleanly.
 * - Skips <code>, <pre>, and [data-no-translate] to keep SQL/Pandas snippets untouched.
 */
export function InteractiveEnLocalizer({ children, className }: InteractiveEnLocalizerProps) {
  const { lang } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const origTextMap = useRef<WeakMap<Text, string>>(new WeakMap());
  const appliedTextMap = useRef<WeakMap<Text, string>>(new WeakMap());
  const origAttrMap = useRef<WeakMap<Element, Map<string, string>>>(new WeakMap());
  const appliedAttrMap = useRef<WeakMap<Element, Map<string, string>>>(new WeakMap());

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const shouldSkipElement = (el: Element | null): boolean => {
      let cur: Element | null = el;
      while (cur && cur !== container) {
        if (SKIP_TAGS.has(cur.tagName) || cur.hasAttribute('data-no-translate')) {
          return true;
        }
        cur = cur.parentElement;
      }
      return false;
    };

    const processTextNode = (node: Text, targetLang: 'es' | 'en') => {
      if (!node.parentElement || shouldSkipElement(node.parentElement)) return;
      const current = node.nodeValue ?? '';
      const lastApplied = appliedTextMap.current.get(node);

      // If React changed the text externally (e.g., user clicked a filter or page tab), record new original
      if (lastApplied !== undefined && current !== lastApplied) {
        origTextMap.current.set(node, current);
      } else if (!origTextMap.current.has(node)) {
        origTextMap.current.set(node, current);
      }

      const original = origTextMap.current.get(node) ?? current;
      const desired = targetLang === 'en' ? translatePhrase(original) : original;

      if (current !== desired) {
        appliedTextMap.current.set(node, desired);
        node.nodeValue = desired;
      } else if (targetLang === 'es') {
        appliedTextMap.current.delete(node);
      }
    };

    const processAttributes = (el: Element, targetLang: 'es' | 'en') => {
      if (shouldSkipElement(el)) return;
      for (const attr of ATTRS) {
        if (!el.hasAttribute(attr)) continue;
        const current = el.getAttribute(attr) ?? '';
        if (!current) continue;

        let origStore = origAttrMap.current.get(el);
        let appliedStore = appliedAttrMap.current.get(el);
        if (!origStore) {
          origStore = new Map();
          origAttrMap.current.set(el, origStore);
        }
        if (!appliedStore) {
          appliedStore = new Map();
          appliedAttrMap.current.set(el, appliedStore);
        }

        const lastApplied = appliedStore.get(attr);
        if (lastApplied !== undefined && current !== lastApplied) {
          origStore.set(attr, current);
        } else if (!origStore.has(attr)) {
          origStore.set(attr, current);
        }

        const original = origStore.get(attr) ?? current;
        const desired = targetLang === 'en' ? translatePhrase(original) : original;

        if (current !== desired) {
          appliedStore.set(attr, desired);
          el.setAttribute(attr, desired);
        } else if (targetLang === 'es') {
          appliedStore.delete(attr);
        }
      }
    };

    const walk = (root: Node, targetLang: 'es' | 'en') => {
      if (root.nodeType === Node.TEXT_NODE) {
        processTextNode(root as Text, targetLang);
        return;
      }
      if (root.nodeType !== Node.ELEMENT_NODE) return;
      const el = root as Element;
      if (shouldSkipElement(el)) return;
      processAttributes(el, targetLang);

      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let cur = walker.nextNode();
      while (cur) {
        if (cur.nodeType === Node.TEXT_NODE) {
          processTextNode(cur as Text, targetLang);
        } else if (cur.nodeType === Node.ELEMENT_NODE) {
          processAttributes(cur as Element, targetLang);
        }
        cur = walker.nextNode();
      }
    };

    walk(container, lang);

    if (lang === 'es') return;

    const observer = new MutationObserver((mutations) => {
      observer.disconnect();
      for (const m of mutations) {
        if (m.type === 'characterData') {
          processTextNode(m.target as Text, 'en');
        } else if (m.type === 'attributes') {
          processAttributes(m.target as Element, 'en');
        } else if (m.type === 'childList') {
          m.addedNodes.forEach((n) => walk(n, 'en'));
        }
      }
      observer.observe(container, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: [...ATTRS],
      });
    });

    observer.observe(container, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRS],
    });

    return () => observer.disconnect();
  }, [lang]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
