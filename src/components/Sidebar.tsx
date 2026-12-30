import { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Check,
  Copy,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  Workflow,
  X,
} from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { NAV_ITEMS_EN } from '../i18n/portfolioEn';

interface SidebarProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

function NavIcon({ id }: { id: string }) {
  const cls = 'w-3.5 h-3.5 shrink-0';
  switch (id) {
    case 'inicio':
      return <Home className={cls} aria-hidden="true" />;
    case 'casos-de-estudio':
      return <FolderKanban className={cls} aria-hidden="true" />;
    case 'proyectos-interactivos':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'arquitectura-stack':
      return <Workflow className={cls} aria-hidden="true" />;
    case 'trayectoria':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'contacto':
      return <Mail className={cls} aria-hidden="true" />;
    default:
      return null;
  }
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17V10.67H6.22V17H8.34M7.28 9.8C8 9.8 8.46 9.31 8.46 8.71C8.45 8.1 8 7.62 7.29 7.62C6.59 7.62 6.13 8.1 6.13 8.71C6.13 9.31 6.57 9.8 7.27 9.8H7.28M17.78 17V13.38C17.78 11.44 16.75 10.54 15.37 10.54C14.26 10.54 13.76 11.15 13.48 11.58V10.67H11.36C11.39 11.27 11.36 17 11.36 17H13.48V13.46C13.48 13.27 13.49 13.09 13.55 12.95C13.7 12.57 14.05 12.18 14.63 12.18C15.39 12.18 15.69 12.76 15.69 13.61V17H17.78Z" />
    </svg>
  );
}

function SidebarContactBlock({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      // Clipboard fallback ignored
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 1800);
  };

  return (
    <div
      className={`flex flex-col gap-2 border-t border-slate-900/10 dark:border-white/10 ${
        compact ? 'pt-3 mt-2' : 'p-5'
      }`}
    >
      <span className="font-label text-[10.5px] text-on-surface-variant dark:text-slate-400 tracking-wider px-1">
        {t('Contacto', 'Contact')}
      </span>

      <div className="flex flex-col gap-1.5">
        <a
          href={CONTACT_INFO.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group glass-subcard glass-interactive flex items-center justify-between gap-2.5 px-2.5 py-2"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-primary/10 dark:bg-sky-400/15 text-primary dark:text-sky-300 flex items-center justify-center shrink-0">
              <LinkedInIcon className="w-4 h-4" />
            </span>
            <span className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-on-surface dark:text-slate-100 leading-tight">
                LinkedIn
              </span>
              <span className="font-label text-[10px] text-on-surface-variant dark:text-slate-400 truncate">
                /in/yasmin-chicoy
              </span>
            </span>
          </span>
          <ArrowUpRight
            className="w-3.5 h-3.5 text-on-surface-variant dark:text-slate-400 group-hover:text-primary dark:group-hover:text-sky-300 shrink-0 transition-colors"
            aria-hidden="true"
          />
        </a>

        <a
          href={CONTACT_INFO.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group glass-subcard glass-interactive flex items-center justify-between gap-2.5 px-2.5 py-2"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/12 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-on-surface dark:text-slate-100 leading-tight">
                WhatsApp
              </span>
              <span className="font-label text-[10px] text-on-surface-variant dark:text-slate-400 truncate tabular-nums">
                {CONTACT_INFO.phoneShort}
              </span>
            </span>
          </span>
          <ArrowUpRight
            className="w-3.5 h-3.5 text-on-surface-variant dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 shrink-0 transition-colors"
            aria-hidden="true"
          />
        </a>

        <div className="glass-subcard flex items-center justify-between gap-1.5 px-2.5 py-2">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            title={CONTACT_INFO.email}
            className="flex items-center gap-2.5 min-w-0 flex-1"
          >
            <span className="w-7 h-7 rounded-lg bg-primary/10 dark:bg-sky-400/15 text-primary dark:text-sky-300 flex items-center justify-center shrink-0">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-on-surface dark:text-slate-100 leading-tight">
                {t('Correo', 'Email')}
              </span>
              <span className="font-label text-[10px] text-on-surface-variant dark:text-slate-400 truncate">
                {CONTACT_INFO.email}
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            title={emailCopied ? t('Correo copiado', 'Email copied') : t('Copiar correo', 'Copy email')}
            aria-label={
              emailCopied ? t('Correo copiado', 'Email copied') : t('Copiar correo', 'Copy email')
            }
            className="w-7 h-7 rounded-lg hover:bg-primary/10 dark:hover:bg-white/10 flex items-center justify-center text-on-surface-variant dark:text-slate-400 hover:text-primary dark:hover:text-sky-300 transition-colors cursor-pointer shrink-0"
          >
            {emailCopied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ activeSection, theme, onToggleTheme }: SidebarProps) {
  const { lang, setLang, isEn, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = isEn ? NAV_ITEMS_EN : NAV_ITEMS;

  return (
    <aside className="lg:w-64 lg:min-h-screen lg:sticky lg:top-0 lg:self-start shrink-0 glass-rail border-b lg:border-b-0 lg:border-r border-white/60 dark:border-white/10 flex flex-col justify-between z-30">
      <div className="px-5 py-3.5 lg:p-5 flex lg:flex-col items-center lg:items-start justify-between gap-4 lg:gap-5">
        <a href="#inicio" className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group">
          <span className="w-8 h-8 rounded-lg bg-primary dark:bg-sky-400/20 dark:border dark:border-sky-300/30 text-on-primary dark:text-sky-200 flex items-center justify-center shrink-0 shadow-[0_6px_16px_-6px_rgba(0,53,95,0.45)]">
            <Briefcase className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="font-label text-[11px] font-medium text-primary dark:text-sky-300 tracking-wider leading-none">
              Data Analyst
            </span>
            <span className="font-body text-sm font-semibold text-on-surface dark:text-slate-100 leading-tight group-hover:text-primary dark:group-hover:text-sky-300 transition-colors">
              {CONTACT_INFO.name}
            </span>
          </span>
        </a>

        <nav
          aria-label={t('Navegación principal', 'Primary navigation')}
          className="hidden lg:flex flex-col gap-1 w-full pt-4 border-t border-slate-900/10 dark:border-white/10"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg font-label text-xs transition-all duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-white/75 dark:bg-sky-400/15 text-primary dark:text-sky-200 font-medium border border-white/90 dark:border-sky-300/25 shadow-[0_4px_14px_-6px_rgba(0,53,95,0.18)]'
                    : 'border border-transparent text-on-surface-variant dark:text-slate-300/85 hover:text-primary dark:hover:text-sky-200 hover:bg-white/45 dark:hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <NavIcon id={item.id} />
                  <span className="truncate">{item.label}</span>
                </span>
                {isActive && <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              </a>
            );
          })}
        </nav>

        <div className="flex lg:hidden items-center gap-2">
          <div
            role="group"
            aria-label={t('Idioma', 'Language')}
            className="glass-subcard inline-flex items-center p-0.5 rounded-lg"
          >
            {(['es', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`px-2 py-1.5 rounded-md font-label text-[11px] font-semibold uppercase transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-primary dark:bg-sky-500 text-on-primary dark:text-slate-950 shadow-xs'
                    : 'text-on-surface-variant dark:text-slate-300 hover:text-on-surface dark:hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? t('Cambiar a modo claro', 'Switch to light mode')
                : t('Cambiar a modo oscuro', 'Switch to dark mode')
            }
            className="glass-subcard inline-flex items-center justify-center w-10 h-10 text-on-surface dark:text-slate-100 hover:text-primary dark:hover:text-sky-300 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? t('Cerrar navegación', 'Close navigation')
                : t('Abrir navegación', 'Open navigation')
            }
            aria-expanded={mobileOpen}
            className="glass-subcard inline-flex items-center justify-center w-10 h-10 text-on-surface dark:text-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={t('Navegación móvil', 'Mobile navigation')}
          className="lg:hidden border-t border-slate-900/10 dark:border-white/10 glass-header px-5 py-3 flex flex-col gap-1 panel-reveal"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg font-label text-xs transition-colors ${
                  isActive
                    ? 'bg-white/75 dark:bg-sky-400/15 text-primary dark:text-sky-200 font-medium border border-white/80 dark:border-sky-300/25'
                    : 'text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-sky-200'
                }`}
              >
                <NavIcon id={item.id} />
                <span>{item.mobileLabel}</span>
              </a>
            );
          })}

          <SidebarContactBlock compact />
        </nav>
      )}

      <div className="hidden lg:block">
        <SidebarContactBlock />
      </div>
    </aside>
  );
}
