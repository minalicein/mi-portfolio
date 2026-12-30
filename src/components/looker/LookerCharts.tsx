import { useId, useState, type ReactNode } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

export const LOOKER_COLORS = {
  header: '#0B192C',
  canvas: '#E7EEF5',
  card: '#FFFFFF',
  cardBorder: '#CFD9E5',
  grid: '#DCE4EE',
  text: '#0F172A',
  muted: '#526071',
  charcoal: '#123052',
  sand: '#8EA3B8',
  sandDark: '#64748B',
  ochre: '#B0863B',
  terracotta: '#B42318',
  forest: '#166534',
  slateBlue: '#2563EB',
} as const;

function roundedTopRectPath(x: number, y: number, w: number, h: number, r: number): string {
  const safeH = Math.max(0, h);
  const safeW = Math.max(0, w);
  const rr = Math.min(r, safeW / 2, safeH);
  if (safeH <= 0 || safeW <= 0) return '';
  if (rr <= 0) {
    return `M ${x} ${y + safeH} L ${x} ${y} L ${x + safeW} ${y} L ${x + safeW} ${y + safeH} Z`;
  }
  return [
    `M ${x} ${y + safeH}`,
    `L ${x} ${y + rr}`,
    `Q ${x} ${y} ${x + rr} ${y}`,
    `L ${x + safeW - rr} ${y}`,
    `Q ${x + safeW} ${y} ${x + safeW} ${y + rr}`,
    `L ${x + safeW} ${y + safeH}`,
    'Z',
  ].join(' ');
}

function formatNum(v: number, lang: 'es' | 'en', decimals = 0): string {
  return v.toLocaleString(lang === 'en' ? 'en-US' : 'es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function estimateLabelWidth(text: string, fontSize = 10): number {
  return text.length * fontSize * 0.56;
}

export function LookerCard({
  title,
  children,
  className = '',
  rightSlot,
  activeFilter = false,
  onClearFilter,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  rightSlot?: ReactNode;
  activeFilter?: boolean;
  onClearFilter?: () => void;
}) {
  const { lang } = useLanguage();
  return (
    <div
      className={`rounded-xl border bg-gradient-to-b from-white via-white to-[#F7FAFC] px-3.5 sm:px-4 py-3 sm:py-3.5 flex flex-col min-w-0 overflow-hidden transition-all duration-200 ${
        activeFilter
          ? 'border-[#123052]/65 ring-1 ring-[#123052]/15 shadow-[0_2px_8px_rgba(18,48,82,0.12),0_12px_28px_-14px_rgba(18,48,82,0.28)]'
          : 'border-[#CBD6E2] shadow-[0_1px_2px_rgba(15,23,42,0.05),0_10px_24px_-14px_rgba(12,30,54,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-[#A8B8CA] hover:shadow-[0_2px_4px_rgba(15,23,42,0.06),0_14px_28px_-14px_rgba(12,30,54,0.28),inset_0_1px_0_rgba(255,255,255,1)]'
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-2 pb-2 mb-2.5 border-b border-[#E7EDF4] min-w-0">
        <h4 className="text-[11px] sm:text-xs font-bold text-[#0F172A] tracking-[-0.01em] leading-snug break-words min-w-0">
          {title}
        </h4>
        <div className="flex items-center gap-2 shrink-0">
          {activeFilter && onClearFilter && (
            <button
              type="button"
              onClick={onClearFilter}
              className="text-[9.5px] font-semibold text-[#123052] hover:text-[#B42318] transition-colors cursor-pointer whitespace-nowrap"
            >
              × {lang === 'en' ? 'Clear' : 'Limpiar'}
            </button>
          )}
          {rightSlot}
        </div>
      </div>
      <div className="flex-1 min-w-0 flex flex-col">{children}</div>
    </div>
  );
}

export function LookerKpiCard({
  label,
  value,
  delta,
  deltaTone = 'up-bad',
  valueColor,
  subValue,
  compact = false,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: 'up-bad' | 'down-bad' | 'up-good' | 'down-good';
  valueColor?: string;
  subValue?: string;
  compact?: boolean;
}) {
  const isGood = deltaTone === 'up-good' || deltaTone === 'down-good';
  const deltaColor = isGood ? 'text-[#166534]' : 'text-[#B42318]';
  const accentBar =
    valueColor || (delta ? (isGood ? LOOKER_COLORS.forest : LOOKER_COLORS.terracotta) : LOOKER_COLORS.charcoal);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#CBD6E2] bg-gradient-to-b from-white via-white to-[#F4F7FB] text-center shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(12,30,54,0.2),inset_0_1px_0_rgba(255,255,255,1)] flex flex-col justify-center items-center min-w-0 ${
        compact ? 'px-2.5 py-2.5' : 'px-3 py-3'
      }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-[2.5px] opacity-85"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentBar}, transparent)`,
        }}
        aria-hidden="true"
      />
      <span
        className={`font-semibold uppercase tracking-[0.03em] text-[#5B6B7F] leading-tight mb-1.5 break-words text-balance max-w-full ${
          compact ? 'text-[9px] sm:text-[9.5px]' : 'text-[9.5px] sm:text-[10px]'
        }`}
      >
        {label}
      </span>
      <span
        className={`font-bold tracking-tight tabular-nums leading-none whitespace-nowrap ${
          compact ? 'text-base sm:text-lg lg:text-[19px]' : 'text-lg sm:text-xl lg:text-[22px]'
        }`}
        style={{ color: valueColor || LOOKER_COLORS.text }}
      >
        {value}
      </span>
      {delta && (
        <span className={`text-[10px] font-bold tabular-nums mt-1.5 ${deltaColor}`}>
          {delta}
        </span>
      )}
      {subValue && (
        <span className="text-[10px] text-[#64748B] tabular-nums mt-0.5 leading-tight">{subValue}</span>
      )}
    </div>
  );
}

export function LookerLegend({
  items,
  className = '',
  hiddenKeys,
  onToggle,
}: {
  items: { label: string; color: string; variant?: 'dot' | 'square' | 'line' | 'dashed' }[];
  className?: string;
  hiddenKeys?: Set<string>;
  onToggle?: (label: string) => void;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-medium text-[#475569] leading-tight ${className}`}>
      {items.map((item) => {
        const isHidden = hiddenKeys?.has(item.label) ?? false;
        const swatch =
          item.variant === 'square' ? (
            <span
              className="w-2.5 h-2.5 rounded-[2px] inline-block shrink-0"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
          ) : item.variant === 'line' ? (
            <span
              className="w-3.5 h-[2.5px] rounded-full inline-block shrink-0"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
          ) : item.variant === 'dashed' ? (
            <span
              className="w-3.5 border-t-2 border-dashed inline-block shrink-0"
              style={{ borderColor: item.color }}
              aria-hidden="true"
            />
          ) : (
            <span
              className="w-2.5 h-2.5 rounded-full inline-block shrink-0 ring-2 ring-white shadow-sm"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
          );

        if (onToggle) {
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onToggle(item.label)}
              aria-pressed={!isHidden}
              className={`inline-flex items-center gap-1.5 min-w-0 rounded px-1 py-0.5 -mx-1 cursor-pointer transition-all hover:bg-[#EDF2F7] ${
                isHidden ? 'opacity-40 line-through' : ''
              }`}
            >
              {swatch}
              <span className="break-words">{item.label}</span>
            </button>
          );
        }

        return (
          <span key={item.label} className="inline-flex items-center gap-1.5 min-w-0">
            {swatch}
            <span className="break-words">{item.label}</span>
          </span>
        );
      })}
    </div>
  );
}

// ---------- LINE / MULTI-LINE CHART ----------
export interface LineSeries {
  name: string;
  values: number[];
  color: string;
  dashed?: boolean;
  smooth?: boolean;
  showDots?: boolean;
  strokeWidth?: number;
  axis?: 'left' | 'right';
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function LookerLineChart({
  labels,
  series,
  yMin,
  yMax,
  yTicks = 4,
  formatY,
  rightYMin,
  rightYMax,
  formatRightY,
  height = 190,
  viewWidth = 420,
  showLegend = true,
  areaTint,
}: {
  labels: string[];
  series: LineSeries[];
  yMin?: number;
  yMax?: number;
  yTicks?: number;
  formatY?: (v: number) => string;
  rightYMin?: number;
  rightYMax?: number;
  formatRightY?: (v: number) => string;
  height?: number;
  viewWidth?: number;
  showLegend?: boolean;
  areaTint?: string;
}) {
  const { lang } = useLanguage();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [hiddenNames, setHiddenNames] = useState<Set<string>>(() => new Set());
  const gradId = useId();
  const toggleSeries = (name: string) => {
    setHiddenNames((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else if (series.length - next.size > 1) {
        next.add(name);
      }
      return next;
    });
  };
  const visibleSeries = series.filter((s) => !hiddenNames.has(s.name));
  const hasRight = visibleSeries.some((s) => s.axis === 'right');

  const fmtY = formatY ?? ((v: number) => formatNum(Math.round(v), lang));

  const leftVals = series.filter((s) => s.axis !== 'right').flatMap((s) => s.values);
  const minL = yMin ?? Math.min(0, ...leftVals);
  const maxL = yMax ?? Math.max(...leftVals) * 1.12;
  const spanL = maxL - minL || 1;

  const rightVals = series.filter((s) => s.axis === 'right').flatMap((s) => s.values);
  const minR = rightYMin ?? 0;
  const maxR = rightYMax ?? (rightVals.length ? Math.max(...rightVals) * 1.15 : 100);
  const spanR = maxR - minR || 1;

  const maxLeftTickLen = Math.max(
    ...Array.from({ length: yTicks + 1 }).map((_, idx) =>
      estimateLabelWidth(fmtY(minL + (idx / yTicks) * spanL), 9.5)
    ),
    24
  );
  const maxRightTickLen =
    hasRight && formatRightY
      ? Math.max(
          ...Array.from({ length: yTicks + 1 }).map((_, idx) =>
            estimateLabelWidth(formatRightY(minR + (idx / yTicks) * spanR), 9.5)
          ),
          24
        )
      : 0;

  const rawMaxXLen = Math.max(...labels.map((l) => l.length), 1);
  const estPadL = Math.ceil(maxLeftTickLen + 12);
  const estPadR = hasRight ? Math.ceil(maxRightTickLen + 12) : 18;
  const approxInnerW = Math.max(120, viewWidth - estPadL - estPadR);
  const maxLabelsThatFit = Math.max(2, Math.floor(approxInnerW / Math.max(36, rawMaxXLen * 6.2 + 8)));
  const stepLabel = labels.length > maxLabelsThatFit ? Math.ceil(labels.length / maxLabelsThatFit) : 1;
  const shouldTilt = labels.length > 6 && (approxInnerW / Math.ceil(labels.length / stepLabel)) < rawMaxXLen * 6.2 + 8;

  const W = viewWidth;
  const padL = Math.max(estPadL, shouldTilt ? 46 : 40);
  const padR = estPadR;
  const padT = 14;
  const padB = shouldTilt ? 38 : 26;
  const H = shouldTilt ? Math.max(height, 200) : height;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const xAt = (i: number) =>
    labels.length <= 1 ? padL + innerW / 2 : padL + (i / (labels.length - 1)) * innerW;
  const yAtL = (v: number) => padT + innerH - ((v - minL) / spanL) * innerH;
  const yAtR = (v: number) => padT + innerH - ((v - minR) / spanR) * innerH;

  // Build non-overlapping X label indices
  const visibleXIndices: number[] = [];
  for (let i = 0; i < labels.length; i += stepLabel) {
    visibleXIndices.push(i);
  }
  const lastIdx = labels.length - 1;
  if (lastIdx > 0 && visibleXIndices[visibleXIndices.length - 1] !== lastIdx) {
    const prevIdx = visibleXIndices[visibleXIndices.length - 1];
    const minGapPx = shouldTilt ? 26 : Math.max(34, rawMaxXLen * 5.6);
    if (xAt(lastIdx) - xAt(prevIdx) < minGapPx) {
      visibleXIndices[visibleXIndices.length - 1] = lastIdx;
    } else {
      visibleXIndices.push(lastIdx);
    }
  }
  const visibleXSet = new Set(visibleXIndices);

  const primarySeries = visibleSeries.find((s) => !s.dashed);

  return (
    <div className="relative flex flex-col justify-between gap-2 w-full flex-1 min-w-0">
      {showLegend && (
        <LookerLegend
          hiddenKeys={hiddenNames}
          onToggle={series.length > 1 ? toggleSeries : undefined}
          items={series.map((s) => ({
            label: s.name,
            color: s.color,
            variant: s.dashed ? 'dashed' : 'line',
          }))}
        />
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none my-auto"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={`${gradId}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE6F2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={`${gradId}-area`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={areaTint || primarySeries?.color || LOOKER_COLORS.charcoal} stopOpacity="0.22" />
            <stop offset="70%" stopColor={areaTint || primarySeries?.color || LOOKER_COLORS.charcoal} stopOpacity="0.06" />
            <stop offset="100%" stopColor={areaTint || primarySeries?.color || LOOKER_COLORS.charcoal} stopOpacity="0" />
          </linearGradient>
          <filter id={`${gradId}-shadow`} x="-10%" y="-20%" width="120%" height="150%">
            <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodColor="#0F172A" floodOpacity="0.18" />
          </filter>
        </defs>

        <rect
          x={padL}
          y={padT}
          width={innerW}
          height={innerH}
          fill={`url(#${gradId}-bg)`}
          rx="4"
          stroke="#E7EDF4"
          strokeWidth="1"
        />

        {/* Horizontal gridlines */}
        {Array.from({ length: yTicks + 1 }).map((_, idx) => {
          const frac = idx / yTicks;
          const y = padT + innerH - frac * innerH;
          const valL = minL + frac * spanL;
          const valR = minR + frac * spanR;
          return (
            <g key={idx}>
              <line
                x1={padL}
                x2={padL + innerW}
                y1={y}
                y2={y}
                stroke={idx === 0 ? '#CBD5E1' : LOOKER_COLORS.grid}
                strokeWidth={idx === 0 ? 1.2 : 1}
                strokeDasharray={idx === 0 ? undefined : '3 3'}
              />
              <text
                x={padL - 6}
                y={y + 3.2}
                textAnchor="end"
                fontSize="9.5"
                fontWeight="500"
                fill={LOOKER_COLORS.muted}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {fmtY(valL)}
              </text>
              {hasRight && formatRightY && (
                <text
                  x={padL + innerW + 6}
                  y={y + 3.2}
                  textAnchor="start"
                  fontSize="9.5"
                  fontWeight="500"
                  fill={LOOKER_COLORS.muted}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatRightY(valR)}
                </text>
              )}
            </g>
          );
        })}

        {/* Vertical subtle crosshair guides at labels */}
        {labels.map((_, i) => {
          if (i === 0 || i === labels.length - 1 || !visibleXSet.has(i)) return null;
          return (
            <line
              key={i}
              x1={xAt(i)}
              x2={xAt(i)}
              y1={padT}
              y2={padT + innerH}
              stroke="#E2E8F0"
              strokeWidth="0.8"
              strokeDasharray="2 3"
            />
          );
        })}

        {/* Area fill under primary series */}
        {primarySeries && (() => {
          const pts = primarySeries.values.map((v, i) => ({
            x: xAt(i),
            y: primarySeries.axis === 'right' ? yAtR(v) : yAtL(v),
          }));
          const linePath = primarySeries.smooth
            ? buildSmoothPath(pts)
            : pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
          const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;
          return <path d={areaPath} fill={`url(#${gradId}-area)`} />;
        })()}

        {/* Series paths */}
        {visibleSeries.map((s) => {
          const pts = s.values.map((v, i) => ({
            x: xAt(i),
            y: s.axis === 'right' ? yAtR(v) : yAtL(v),
          }));
          const path = s.smooth
            ? buildSmoothPath(pts)
            : pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
          return (
            <g key={s.name}>
              <path
                d={path}
                fill="none"
                stroke={s.color}
                strokeWidth={s.strokeWidth ?? (s.dashed ? 1.6 : 2.3)}
                strokeDasharray={s.dashed ? '5 3.5' : undefined}
                strokeLinejoin="round"
                strokeLinecap="round"
                filter={s.dashed ? undefined : `url(#${gradId}-shadow)`}
              />
              {pts.map((p, i) => {
                const isActive = hoverIdx === i;
                if (!s.showDots && !isActive) return null;
                return (
                  <g key={i}>
                    {isActive && (
                      <circle cx={p.x} cy={p.y} r="7.5" fill={s.color} fillOpacity="0.18" />
                    )}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isActive ? 4.4 : 3}
                      fill={s.color}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* X labels */}
        {labels.map((lbl, i) => {
          if (!visibleXSet.has(i)) return null;
          const x = xAt(i);
          const ly = shouldTilt ? padT + innerH + 14 : H - 9;
          const anchor = shouldTilt ? 'end' : i === 0 && labels.length > 5 ? 'start' : i === lastIdx && labels.length > 5 ? 'end' : 'middle';
          return (
            <text
              key={`${lbl}-${i}`}
              x={shouldTilt ? x + 3 : x}
              y={ly}
              textAnchor={anchor}
              fontSize="9.3"
              fontWeight={hoverIdx === i ? '700' : '500'}
              fill={hoverIdx === i ? LOOKER_COLORS.text : LOOKER_COLORS.muted}
              transform={shouldTilt ? `rotate(-28 ${x + 3} ${ly})` : undefined}
            >
              {lbl}
            </text>
          );
        })}

        {/* Hover guide + hit zones */}
        {hoverIdx !== null && (
          <line
            x1={xAt(hoverIdx)}
            x2={xAt(hoverIdx)}
            y1={padT}
            y2={padT + innerH}
            stroke={LOOKER_COLORS.charcoal}
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        )}
        {labels.map((_, i) => {
          const sliceW = innerW / Math.max(labels.length - 1, 1);
          return (
            <rect
              key={i}
              x={Math.max(padL, xAt(i) - sliceW / 2)}
              y={padT}
              width={sliceW}
              height={innerH}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoverIdx(i)}
            />
          );
        })}
      </svg>

      {hoverIdx !== null && (
        <div className="absolute top-7 right-2 pointer-events-none rounded-lg bg-[#0B192C]/95 text-white px-3 py-2 text-[10px] shadow-[0_8px_20px_-6px_rgba(11,25,44,0.55)] z-10 border border-[#2C4B72] backdrop-blur-sm">
          <div className="font-bold pb-1 mb-1 border-b border-white/15">{labels[hoverIdx]}</div>
          {visibleSeries.map((s) => (
            <div key={s.name} className="flex items-center justify-between gap-3 tabular-nums py-0.5">
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name}:
              </span>
              <span className="font-bold text-white">
                {s.axis === 'right' && formatRightY
                  ? formatRightY(s.values[hoverIdx])
                  : fmtY(s.values[hoverIdx])}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- COMBO CHART (BARS + LINE) ----------
export function LookerComboChart({
  items,
  barLabel,
  lineLabel,
  barMax,
  lineMax,
  formatBar,
  formatLine = (v) => `${Math.round(v)}%`,
  height = 195,
  viewWidth = 380,
  showRightAxis = false,
  formatRightAxis,
  selectedLabel,
  onSelect,
}: {
  items: { label: string; bar: number; line: number; isMax?: boolean }[];
  barLabel: string;
  lineLabel: string;
  barMax?: number;
  lineMax?: number;
  formatBar?: (v: number) => string;
  formatLine?: (v: number) => string;
  height?: number;
  viewWidth?: number;
  showRightAxis?: boolean;
  formatRightAxis?: (v: number) => string;
  selectedLabel?: string;
  onSelect?: (label: string) => void;
}) {
  const { lang } = useLanguage();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const fmtBar = formatBar ?? ((v: number) => formatNum(Math.round(v), lang));
  const hasSelection = Boolean(selectedLabel);

  const maxB = barMax ?? Math.max(...items.map((d) => d.bar), 1) * 1.25;
  const maxL = lineMax ?? Math.max(...items.map((d) => d.line), 1) * 1.25;

  const maxLeftTickLen = Math.max(
    ...[0, 0.25, 0.5, 0.75, 1].map((f) => estimateLabelWidth(formatLine(f * maxL), 9.4)),
    24
  );
  const maxRightTickLen =
    showRightAxis && formatRightAxis
      ? Math.max(
          ...[0, 0.25, 0.5, 0.75, 1].map((f) => estimateLabelWidth(formatRightAxis(f * maxB), 9.4)),
          24
        )
      : 0;

  const maxXLen = Math.max(...items.map((d) => d.label.length), 1);
  const padL = Math.ceil(maxLeftTickLen + 12);
  const padR = showRightAxis ? Math.ceil(maxRightTickLen + 12) : 14;
  const approxInnerW = Math.max(120, viewWidth - padL - padR);
  const approxSlotW = approxInnerW / Math.max(items.length, 1);
  const tiltX = maxXLen * 5.8 > approxSlotW - 4;
  const skipBarLabels = items.length > 7 && approxSlotW < 40;

  const W = viewWidth;
  const padT = 28;
  const padB = tiltX ? 38 : 26;
  const H = tiltX ? Math.max(height, 206) : height;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const slotW = innerW / Math.max(items.length, 1);
  const barW = Math.min(44, Math.max(14, slotW * 0.62));
  const barLblFont = slotW < 46 ? 8.2 : 9.1;

  const linePts = items.map((d, i) => ({
    x: padL + i * slotW + slotW / 2,
    y: padT + innerH - Math.min(1, d.line / maxL) * innerH,
  }));

  return (
    <div className="relative flex flex-col justify-between gap-2 w-full flex-1 min-w-0">
      <LookerLegend
        items={[
          { label: lineLabel, color: LOOKER_COLORS.ochre, variant: 'dot' },
          { label: barLabel, color: LOOKER_COLORS.sand, variant: 'square' },
          { label: lang === 'en' ? 'Peak' : 'Máximo', color: LOOKER_COLORS.charcoal, variant: 'square' },
        ]}
      />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none my-auto"
        onMouseLeave={() => setHoverIdx(null)}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((f) => {
          const y = padT + innerH - f * innerH;
          return (
            <g key={f}>
              <line
                x1={padL}
                x2={padL + innerW}
                y1={y}
                y2={y}
                stroke={f === 0 ? '#CBD5E1' : '#E2E8F0'}
                strokeWidth={f === 0 ? 1.2 : 0.9}
                strokeDasharray={f === 0 ? undefined : '2 3'}
              />
              <text
                x={padL - 6}
                y={y + 3.2}
                textAnchor="end"
                fontSize="9.3"
                fontWeight="500"
                fill={LOOKER_COLORS.muted}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formatLine(f * maxL)}
              </text>
              {showRightAxis && formatRightAxis && (
                <text
                  x={padL + innerW + 6}
                  y={y + 3.2}
                  textAnchor="start"
                  fontSize="9.3"
                  fontWeight="500"
                  fill={LOOKER_COLORS.muted}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatRightAxis(f * maxB)}
                </text>
              )}
            </g>
          );
        })}

        {/* Hover column band */}
        {hoverIdx !== null && (
          <rect
            x={padL + hoverIdx * slotW + 2}
            y={padT - 4}
            width={Math.max(0, slotW - 4)}
            height={innerH + 4}
            rx="4"
            fill="#F1F5F9"
          />
        )}

        {/* Bars */}
        {items.map((d, i) => {
          const cx = padL + i * slotW + slotW / 2;
          const bh = Math.max(2, Math.min(innerH, (d.bar / maxB) * innerH));
          const y = padT + innerH - bh;
          const active = hoverIdx === i;
          const showLbl = !skipBarLabels || d.isMax || active || i % 2 === 0;
          const lineY = linePts[i].y;

          // Avoid collision between bar value label and ochre line/dot
          let labelY = Math.max(11, y - 6);
          let insideBar = false;
          if (Math.abs(lineY - labelY) < 12) {
            if (bh > 24 && Math.abs(lineY - (y + 13)) >= 11) {
              labelY = y + 13;
              insideBar = true;
            } else {
              labelY = Math.max(10, Math.min(y, lineY) - 10);
            }
          }

          const isSelected = selectedLabel === d.label;
          const barDimmed = (hasSelection && !isSelected) || (!hasSelection && hoverIdx !== null && !active);
          return (
            <g
              key={`${d.label}-${i}`}
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => onSelect?.(d.label)}
              className="cursor-pointer"
            >
              <rect
                x={padL + i * slotW}
                y={padT}
                width={slotW}
                height={innerH + 18}
                fill="transparent"
              />
              <path
                d={roundedTopRectPath(cx - barW / 2, y, barW, bh, 4)}
                fill={isSelected ? LOOKER_COLORS.slateBlue : d.isMax ? LOOKER_COLORS.charcoal : LOOKER_COLORS.sand}
                opacity={barDimmed ? 0.35 : 1}
                className="transition-all duration-150"
              />
              {showLbl && (
                <text
                  x={cx}
                  y={labelY}
                  textAnchor="middle"
                  fontSize={barLblFont}
                  fontWeight={insideBar ? '700' : '600'}
                  fill={insideBar ? '#FFFFFF' : d.isMax ? LOOKER_COLORS.charcoal : '#334155'}
                  stroke={insideBar ? undefined : '#FFFFFF'}
                  strokeWidth={insideBar ? undefined : 2.8}
                  strokeLinejoin="round"
                  style={{ fontVariantNumeric: 'tabular-nums', paintOrder: 'stroke' }}
                >
                  {fmtBar(d.bar)}
                </text>
              )}
              <text
                x={tiltX ? cx + 3 : cx}
                y={tiltX ? padT + innerH + 14 : H - 9}
                textAnchor={tiltX ? 'end' : 'middle'}
                fontSize="9.2"
                fontWeight={active ? '700' : '500'}
                fill={active ? LOOKER_COLORS.text : LOOKER_COLORS.muted}
                transform={tiltX ? `rotate(-26 ${cx + 3} ${padT + innerH + 14})` : undefined}
              >
                {d.label}
              </text>
            </g>
          );
        })}

        {/* Smooth ochre line overlay */}
        <path
          d={buildSmoothPath(linePts)}
          fill="none"
          stroke={LOOKER_COLORS.ochre}
          strokeWidth="2.1"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="pointer-events-none"
        />
        {linePts.map((p, i) => (
          <g key={i} className="pointer-events-none">
            {hoverIdx === i && (
              <circle cx={p.x} cy={p.y} r="6.5" fill={LOOKER_COLORS.ochre} fillOpacity="0.18" />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === i ? 4.2 : 3}
              fill={LOOKER_COLORS.ochre}
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
          </g>
        ))}
      </svg>

      {hoverIdx !== null && (
        <div className="absolute top-6 right-2 pointer-events-none rounded-lg bg-[#0B192C]/95 text-white px-3 py-2 text-[10px] shadow-[0_8px_20px_-6px_rgba(11,25,44,0.45)] z-10 border border-[#2C4B72]">
          <div className="font-bold pb-1 mb-1 border-b border-white/15">{items[hoverIdx].label}</div>
          <div className="tabular-nums flex justify-between gap-3">
            <span className="text-slate-200">{barLabel}:</span>
            <span className="font-bold">{fmtBar(items[hoverIdx].bar)}</span>
          </div>
          <div className="tabular-nums flex justify-between gap-3">
            <span className="text-slate-200">{lineLabel}:</span>
            <span className="font-bold text-[#E7C27B]">{formatLine(items[hoverIdx].line)}</span>
          </div>
          {onSelect && (
            <div className="text-[8.5px] text-slate-300 mt-1 pt-0.5 border-t border-white/10">
              {selectedLabel === items[hoverIdx].label
                ? lang === 'en'
                  ? 'Click to clear'
                  : 'Clic para quitar'
                : lang === 'en'
                  ? 'Click to filter'
                  : 'Clic para filtrar'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- VERTICAL BAR (SINGLE / STACKED / GROUPED) ----------
export function LookerBarChart({
  labels,
  bars,
  legend,
  yMax,
  yTicks = 4,
  formatY,
  height = 198,
  viewWidth = 360,
  refLine,
  topLabels,
  grouped = false,
  selectedLabel,
  onSelect,
}: {
  labels: string[];
  bars: { name: string; values: number[]; colors?: string[]; color: string }[];
  legend?: { label: string; color: string }[];
  yMax?: number;
  yTicks?: number;
  formatY?: (v: number) => string;
  height?: number;
  viewWidth?: number;
  refLine?: number;
  topLabels?: string[];
  grouped?: boolean;
  selectedLabel?: string;
  onSelect?: (label: string) => void;
}) {
  const { lang } = useLanguage();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [hiddenNames, setHiddenNames] = useState<Set<string>>(() => new Set());
  const fmtY = formatY ?? ((v: number) => formatNum(Math.round(v), lang));
  const hasSelection = Boolean(selectedLabel);

  const toggleBarSeries = (lbl: string) => {
    setHiddenNames((prev) => {
      const next = new Set(prev);
      if (next.has(lbl)) next.delete(lbl);
      else if (bars.length - next.size > 1) next.add(lbl);
      return next;
    });
  };
  const activeBars = bars.filter((b, i) => !hiddenNames.has(legend?.[i]?.label ?? b.name));

  const computedMax = grouped
    ? Math.max(...activeBars.flatMap((b) => b.values), 0) * 1.18
    : Math.max(...labels.map((_, i) => activeBars.reduce((acc, b) => acc + b.values[i], 0)), 0) * 1.22;
  const maxV = yMax ?? (computedMax || 100);

  const maxLeftTickLen = Math.max(
    ...Array.from({ length: yTicks + 1 }).map((_, idx) =>
      estimateLabelWidth(fmtY((idx / yTicks) * maxV), 9.5)
    ),
    24
  );
  const maxXLen = Math.max(...labels.map((l) => l.length), 1);
  const estPadL = Math.ceil(maxLeftTickLen + 12);
  const estPadR = 14;
  const approxInnerW = Math.max(120, viewWidth - estPadL - estPadR);
  const approxSlotW = approxInnerW / Math.max(labels.length, 1);
  const needsTilt = maxXLen * 5.7 > approxSlotW - 4;

  const W = viewWidth;
  const padL = Math.max(estPadL, needsTilt ? 48 : 40);
  const padR = estPadR;
  const padT = 26;
  const padB = needsTilt ? 44 : 28;
  const H = needsTilt ? Math.max(height, 212) : height;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const slotW = innerW / Math.max(labels.length, 1);

  const refText = lang === 'en' ? 'Target' : 'Meta';
  const refBadgeW = lang === 'en' ? 42 : 34;

  return (
    <div className="relative flex flex-col justify-between gap-2 w-full flex-1 min-w-0">
      {legend && (
        <LookerLegend
          hiddenKeys={hiddenNames}
          onToggle={legend.length > 1 ? toggleBarSeries : undefined}
          items={legend.map((l) => ({ label: l.label, color: l.color, variant: 'square' }))}
        />
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none my-auto"
        onMouseLeave={() => setHoverIdx(null)}
      >
        {Array.from({ length: yTicks + 1 }).map((_, idx) => {
          const frac = idx / yTicks;
          const y = padT + innerH - frac * innerH;
          return (
            <g key={idx}>
              <line
                x1={padL}
                x2={padL + innerW}
                y1={y}
                y2={y}
                stroke={idx === 0 ? '#CBD5E1' : '#E2E8F0'}
                strokeWidth={idx === 0 ? 1.2 : 0.9}
                strokeDasharray={idx === 0 ? undefined : '2 3'}
              />
              <text
                x={padL - 7}
                y={y + 3.2}
                textAnchor="end"
                fontSize="9.5"
                fontWeight="500"
                fill={LOOKER_COLORS.muted}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {fmtY(frac * maxV)}
              </text>
            </g>
          );
        })}

        {hoverIdx !== null && (
          <rect
            x={padL + hoverIdx * slotW + 2}
            y={padT - 4}
            width={Math.max(0, slotW - 4)}
            height={innerH + 4}
            rx="4"
            fill="#F1F5F9"
          />
        )}

        {refLine !== undefined && (() => {
          const ry = padT + innerH - Math.min(1, refLine / maxV) * innerH;
          return (
            <g className="pointer-events-none">
              <line
                x1={padL}
                x2={padL + innerW}
                y1={ry}
                y2={ry}
                stroke={LOOKER_COLORS.terracotta}
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />
              <rect
                x={padL + innerW - refBadgeW - 2}
                y={ry - 14}
                width={refBadgeW}
                height={12}
                rx="3"
                fill="#FFFFFF"
                stroke={LOOKER_COLORS.terracotta}
                strokeOpacity="0.4"
                strokeWidth="0.9"
              />
              <text
                x={padL + innerW - refBadgeW / 2 - 2}
                y={ry - 5.2}
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill={LOOKER_COLORS.terracotta}
              >
                {refText}
              </text>
            </g>
          );
        })()}

        {labels.map((lbl, i) => {
          const cx = padL + i * slotW + slotW / 2;
          const isHovered = hoverIdx === i;
          const ly = needsTilt ? padT + innerH + 14 : H - 9;

          if (grouped) {
            const gapBetween = 3;
            const gBarW = Math.min(
              24,
              Math.max(7, (slotW * 0.72 - gapBetween * (activeBars.length - 1)) / Math.max(activeBars.length, 1))
            );
            const totalW = gBarW * activeBars.length + (activeBars.length - 1) * gapBetween;
            const isSelected = selectedLabel === lbl;
            const dimmed = (hasSelection && !isSelected) || (!hasSelection && hoverIdx !== null && !isHovered);
            return (
              <g
                key={`${lbl}-${i}`}
                onMouseEnter={() => setHoverIdx(i)}
                onClick={() => onSelect?.(lbl)}
                className="cursor-pointer"
              >
                <rect x={padL + i * slotW} y={padT} width={slotW} height={innerH + 22} fill="transparent" />
                {activeBars.map((b, bi) => {
                  const v = b.values[i];
                  const bh = Math.min(innerH, (v / maxV) * innerH);
                  const bx = cx - totalW / 2 + bi * (gBarW + gapBetween);
                  const hex = b.colors ? b.colors[i] : b.color;
                  return (
                    <path
                      key={b.name}
                      d={roundedTopRectPath(bx, padT + innerH - bh, gBarW, bh, 3.5)}
                      fill={hex}
                      opacity={dimmed ? 0.34 : 1}
                      className="transition-all duration-150"
                    />
                  );
                })}
                <text
                  x={needsTilt ? cx + 3 : cx}
                  y={ly}
                  textAnchor={needsTilt ? 'end' : 'middle'}
                  fontSize="9.2"
                  fontWeight={isSelected || isHovered ? '700' : '500'}
                  fill={isSelected ? LOOKER_COLORS.charcoal : isHovered ? LOOKER_COLORS.text : LOOKER_COLORS.muted}
                  transform={needsTilt ? `rotate(-28 ${cx + 3} ${ly})` : undefined}
                >
                  {lbl}
                </text>
              </g>
            );
          }

          const bW = Math.min(52, Math.max(18, slotW * 0.62));
          const segGap = activeBars.length > 1 ? 1.5 : 0;
          const total = activeBars.reduce((s, b) => s + b.values[i], 0);
          const isSelected = selectedLabel === lbl;
          const dimmed = (hasSelection && !isSelected) || (!hasSelection && hoverIdx !== null && !isHovered);
          const positiveBars = activeBars
            .map((b, bi) => ({ b, bi, v: b.values[i] }))
            .filter((item) => item.v > 0);
          const topVisibleBi = positiveBars[positiveBars.length - 1]?.bi ?? -1;

          let currentY = padT + innerH;
          const drawnSegments = positiveBars.map(({ b, bi, v }, idx) => {
            const rawH = Math.min(innerH, (v / maxV) * innerH);
            const yTop = currentY - rawH;
            const visualGap = idx > 0 && rawH > segGap + 1 ? segGap : 0;
            const segH = Math.max(1, rawH - visualGap);
            const segY = yTop;
            currentY = yTop;
            const hex = b.colors ? b.colors[i] : b.color;
            const isTop = bi === topVisibleBi;
            return (
              <path
                key={b.name}
                d={roundedTopRectPath(cx - bW / 2, segY, bW, segH, isTop ? 4 : 0)}
                fill={hex}
                opacity={dimmed ? 0.34 : 1}
                className="transition-all duration-150"
              />
            );
          });

          const topText = activeBars.length === bars.length ? (topLabels?.[i] ?? (total > 0 ? fmtY(total) : '')) : (total > 0 ? fmtY(total) : '');
          const labelY = Math.max(11, currentY - 6);
          const topFont = slotW < 42 ? 8.3 : 9.4;

          return (
            <g
              key={`${lbl}-${i}`}
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => onSelect?.(lbl)}
              className="cursor-pointer"
            >
              <rect x={padL + i * slotW} y={padT} width={slotW} height={innerH + 22} fill="transparent" />
              {drawnSegments}
              {topText && (
                <text
                  x={cx}
                  y={labelY}
                  textAnchor="middle"
                  fontSize={topFont}
                  fontWeight="700"
                  fill={isSelected || isHovered ? LOOKER_COLORS.charcoal : '#1E293B'}
                  opacity={dimmed ? 0.45 : 1}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  style={{ fontVariantNumeric: 'tabular-nums', paintOrder: 'stroke' }}
                >
                  {topText}
                </text>
              )}
              <text
                x={needsTilt ? cx + 3 : cx}
                y={ly}
                textAnchor={needsTilt ? 'end' : 'middle'}
                fontSize="9.2"
                fontWeight={isSelected || isHovered ? '700' : '500'}
                fill={isSelected ? LOOKER_COLORS.charcoal : isHovered ? LOOKER_COLORS.text : LOOKER_COLORS.muted}
                transform={needsTilt ? `rotate(-28 ${cx + 3} ${ly})` : undefined}
              >
                {lbl}
              </text>
            </g>
          );
        })}
      </svg>

      {hoverIdx !== null && (
        <div className="absolute top-6 right-2 pointer-events-none rounded-lg bg-[#0B192C]/95 text-white px-3 py-2 text-[10px] shadow-[0_8px_20px_-6px_rgba(11,25,44,0.45)] z-10 border border-[#2C4B72]">
          <div className="font-bold pb-1 mb-1 border-b border-white/15">{labels[hoverIdx]}</div>
          {activeBars.map((b) => (
            <div key={b.name} className="tabular-nums flex items-center justify-between gap-3 py-0.5">
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <span
                  className="w-2 h-2 rounded-[2px]"
                  style={{ backgroundColor: b.colors ? b.colors[hoverIdx] : b.color }}
                />
                {b.name}:
              </span>
              <span className="font-bold text-white">{fmtY(b.values[hoverIdx])}</span>
            </div>
          ))}
          {onSelect && (
            <div className="text-[8.5px] text-slate-300 mt-1 pt-0.5 border-t border-white/10">
              {selectedLabel === labels[hoverIdx]
                ? lang === 'en'
                  ? 'Click to clear'
                  : 'Clic para quitar'
                : lang === 'en'
                  ? 'Click to filter'
                  : 'Clic para filtrar'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- HORIZONTAL BAR CHART ----------
export function LookerHBarChart({
  rows,
  maxVal,
  labelWidth = 116,
  barHeight = 12,
  gap = 6,
  stacked = false,
  selectedLabel,
  onSelect,
}: {
  rows: {
    label: string;
    value: number;
    secondaryValue?: number;
    display: string;
    color?: string;
    secondaryColor?: string;
  }[];
  maxVal?: number;
  labelWidth?: number;
  barHeight?: number;
  gap?: number;
  stacked?: boolean;
  selectedLabel?: string;
  onSelect?: (label: string) => void;
}) {
  const maxV =
    maxVal ??
    Math.max(...rows.map((r) => r.value + (stacked ? r.secondaryValue ?? 0 : 0)), 1) * 1.12;
  const hasSelection = Boolean(selectedLabel);

  return (
    <div className="flex flex-col gap-1.5 w-full min-w-0">
      {rows.map((r) => {
        const w1 = Math.min(100, Math.max(r.value > 0 ? 2 : 0, (r.value / maxV) * 100));
        const w2 =
          stacked && r.secondaryValue
            ? Math.min(Math.max(0, 100 - w1), (r.secondaryValue / maxV) * 100)
            : 0;
        const c1 = r.color || LOOKER_COLORS.sand;
        const c2 = r.secondaryColor || LOOKER_COLORS.terracotta;
        const isSelected = selectedLabel === r.label;
        const dimmed = hasSelection && !isSelected;
        const rowClass = `grid items-center gap-2 text-[10px] sm:text-[10.5px] rounded-md px-1.5 py-0.5 -mx-1.5 transition-all duration-150 min-w-0 ${
          onSelect ? 'cursor-pointer text-left' : ''
        } ${
          isSelected
            ? 'bg-[#E6EEF8] ring-1 ring-[#123052]/30'
            : dimmed
              ? 'opacity-40 hover:opacity-85 hover:bg-[#F1F5F9]'
              : 'hover:bg-[#F1F5F9]'
        }`;
        const inner = (
          <>
            <span
              className={`text-right leading-[1.15] break-words ${
                isSelected ? 'text-[#0F233D] font-bold' : 'text-[#334155] font-medium'
              }`}
              title={r.label}
            >
              {r.label}
            </span>
            <div
              className="bg-[#EEF2F6] rounded-[4px] flex items-center gap-[1.5px] overflow-hidden min-w-0"
              style={{ height: `${barHeight}px` }}
            >
              <div
                className="h-full transition-all duration-200"
                style={{
                  width: `${w1}%`,
                  backgroundColor: isSelected ? LOOKER_COLORS.charcoal : c1,
                  borderTopRightRadius: w2 > 0 ? '0px' : '4px',
                  borderBottomRightRadius: w2 > 0 ? '0px' : '4px',
                }}
              />
              {stacked && w2 > 0 && (
                <div
                  className="h-full transition-all duration-200 rounded-r-[4px]"
                  style={{
                    width: `${w2}%`,
                    backgroundColor: c2,
                  }}
                />
              )}
            </div>
            <span className="text-[9.5px] font-bold text-[#0F172A] tabular-nums text-right shrink-0 whitespace-nowrap min-w-[54px]">
              {r.display}
            </span>
          </>
        );
        return onSelect ? (
          <button
            key={r.label}
            type="button"
            onClick={() => onSelect(r.label)}
            aria-pressed={isSelected}
            className={rowClass}
            style={{
              gridTemplateColumns: `minmax(72px, ${labelWidth}px) minmax(52px, 1fr) auto`,
            }}
          >
            {inner}
          </button>
        ) : (
          <div
            key={r.label}
            className={rowClass}
            style={{
              gridTemplateColumns: `minmax(72px, ${labelWidth}px) minmax(52px, 1fr) auto`,
            }}
          >
            {inner}
          </div>
        );
      })}
      <div style={{ height: gap > 0 ? 1 : 0 }} />
    </div>
  );
}

// ---------- DONUT CHART ----------
export function LookerDonutChart({
  slices,
  size = 132,
  strokeWidth = 26,
  selectedLabel,
  onSelect,
}: {
  slices: { label: string; value: number; color: string }[];
  size?: number;
  strokeWidth?: number;
  selectedLabel?: string;
  onSelect?: (label: string) => void;
}) {
  const { lang } = useLanguage();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const gradId = useId();
  const total = slices.reduce((s, d) => s + d.value, 0) || 1;
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const cx = size / 2;
  const cy = size / 2;
  const hasSelection = Boolean(selectedLabel);

  const fmtPct = (val: number) =>
    lang === 'en' ? `${val.toFixed(1)}%` : `${val.toFixed(1).replace('.', ',')}%`;

  let acc = 0;
  const segments = slices.map((s, idx) => {
    const frac = s.value / total;
    const len = frac * c;
    const offset = -acc * c;
    const midAngle = (acc + frac / 2) * 2 * Math.PI - Math.PI / 2;
    acc += frac;
    return { ...s, len, offset, midAngle, idx, frac };
  });

  const activeSlice =
    hoverIdx !== null
      ? slices[hoverIdx]
      : selectedLabel
        ? slices.find((s) => s.label === selectedLabel) ?? slices[0]
        : slices[0];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3.5 py-1 w-full min-w-0">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
          <defs>
            <filter id={`${gradId}-ring`} x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0F172A" floodOpacity="0.16" />
            </filter>
          </defs>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E2E8F0" strokeWidth={strokeWidth} />
          <g filter={`url(#${gradId}-ring)`}>
            {segments.map((seg) => {
              const isSelected = selectedLabel === seg.label;
              const dimmed =
                (hasSelection && !isSelected) || (!hasSelection && hoverIdx !== null && hoverIdx !== seg.idx);
              return (
                <circle
                  key={seg.label}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={hoverIdx === seg.idx || isSelected ? strokeWidth + 3.5 : strokeWidth}
                  strokeDasharray={`${Math.max(seg.len - 2.5, 1)} ${c}`}
                  strokeDashoffset={seg.offset}
                  opacity={dimmed ? 0.35 : 1}
                  className="transition-all duration-150 cursor-pointer"
                  onMouseEnter={() => setHoverIdx(seg.idx)}
                  onMouseLeave={() => setHoverIdx(null)}
                  onClick={() => onSelect?.(seg.label)}
                />
              );
            })}
          </g>
        </svg>

        {/* Center executive readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-3">
          <span
            className="text-[13px] font-bold tabular-nums leading-none"
            style={{ color: activeSlice?.color || LOOKER_COLORS.text }}
          >
            {activeSlice ? fmtPct(activeSlice.value) : '100%'}
          </span>
          <span className="text-[8px] font-medium text-[#64748B] mt-0.5 leading-[1.1] max-w-[66px] break-words line-clamp-2">
            {activeSlice?.label}
          </span>
        </div>

        {/* Segment labels */}
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {segments.map((seg) => {
            if (seg.frac < 0.16) return null;
            const lx = cx + Math.cos(seg.midAngle) * r;
            const ly = cy + Math.sin(seg.midAngle) * r;
            return (
              <text
                key={seg.label}
                x={lx}
                y={ly + 3}
                textAnchor="middle"
                fontSize="8.2"
                fontWeight="700"
                fill="#FFFFFF"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {fmtPct(seg.value)}
              </text>
            );
          })}
        </svg>
      </div>

      <ul className="flex flex-col gap-1.5 text-[10.5px] text-[#0F172A] min-w-[120px] flex-1 max-w-[220px]">
        {slices.map((s, i) => {
          const isActive = hoverIdx === i;
          const isSelected = selectedLabel === s.label;
          const dimmed = hasSelection && !isSelected;
          return (
            <li
              key={s.label}
              className={`flex flex-col gap-1 cursor-pointer rounded-md px-2 py-1 transition-all min-w-0 ${
                isSelected
                  ? 'bg-[#E2EBF6] ring-1 ring-[#123052]/30'
                  : isActive
                    ? 'bg-[#E6EEF7]'
                    : dimmed
                      ? 'opacity-45 hover:opacity-85'
                      : 'hover:bg-[#F1F5F9]'
              }`}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              onClick={() => onSelect?.(s.label)}
            >
              <div className="flex items-center justify-between gap-2 min-w-0">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#334155] min-w-0 leading-tight">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm ring-1 ring-white"
                    style={{ backgroundColor: s.color }}
                    aria-hidden="true"
                  />
                  <span className={`break-words ${isSelected ? 'font-bold text-[#0F233D]' : ''}`}>{s.label}</span>
                </span>
                <span className="font-bold tabular-nums text-[#0F172A] shrink-0 whitespace-nowrap">
                  {fmtPct(s.value)}
                </span>
              </div>
              <div className="h-[3px] w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: `${Math.min(100, (s.value / total) * 100)}%`, backgroundColor: s.color }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
