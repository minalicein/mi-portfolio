import { useId, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export const TI = {
  header: '#0F1E1C',
  headerSub: '#182D2A',
  canvas: '#F1F5F4',
  border: '#CBD5D1',
  borderHover: '#8FA8A0',
  grid: '#DCE5E2',
  baseline: '#9BB0A9',
  text: '#0F172A',
  muted: '#526360',
  emeraldDeep: '#064E3B',
  emeraldDark: '#047857',
  emerald: '#059669',
  emeraldMid: '#10B981',
  emeraldSoft: '#A7F3D0',
  teal: '#0D9488',
  tealLight: '#5EEAD4',
  slateDark: '#334155',
  slate: '#475569',
  slateLight: '#94A3B8',
  slatePale: '#CBD5E1',
  amber: '#B45309',
  amberMid: '#D97706',
  amberSoft: '#FEF3C7',
} as const;

export function fmtMoneyMillions(ars: number, isEn: boolean): string {
  const m = ars / 1_000_000;
  return `$${m.toLocaleString(isEn ? 'en-US' : 'es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} M`;
}

export function fmtMoneyExact(ars: number, isEn: boolean): string {
  return `$${ars.toLocaleString(isEn ? 'en-US' : 'es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function fmtNum(v: number, isEn: boolean, decimals = 0): string {
  return v.toLocaleString(isEn ? 'en-US' : 'es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtCompact(v: number, isEn: boolean): string {
  if (Math.abs(v) >= 1000) {
    const k = v / 1000;
    const dec = Number.isInteger(k) || Math.abs(k) >= 10 ? 0 : 1;
    return `${fmtNum(k, isEn, dec)}k`;
  }
  return fmtNum(v, isEn, 0);
}

export function fmtPct(v: number, isEn: boolean, decimals = 2): string {
  return `${v.toLocaleString(isEn ? 'en-US' : 'es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}%`;
}

/** Flat-bottom, rounded-top SVG bar path so bars sit flush on the baseline axis. */
function topRoundedBarPath(x: number, y: number, w: number, h: number, r = 5): string {
  if (h <= 0 || w <= 0) return '';
  const rad = Math.min(r, w / 2, h);
  const right = x + w;
  const bottom = y + h;
  return [
    `M ${x} ${bottom}`,
    `L ${x} ${y + rad}`,
    `Q ${x} ${y} ${x + rad} ${y}`,
    `L ${right - rad} ${y}`,
    `Q ${right} ${y} ${right} ${y + rad}`,
    `L ${right} ${bottom}`,
    'Z',
  ].join(' ');
}

/** Smooth horizontal-tangent cubic Bezier path that never overshoots local extrema. */
function smoothSplinePath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const dx = (p2.x - p1.x) * 0.44;
    d += ` C ${(p1.x + dx).toFixed(1)} ${p1.y.toFixed(1)}, ${(p2.x - dx).toFixed(1)} ${p2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function TiCard({
  title,
  subtitle,
  children,
  className = '',
  activeFilter,
  onClearFilter,
  headerRight,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  activeFilter?: boolean;
  onClearFilter?: () => void;
  headerRight?: ReactNode;
}) {
  const { isEn } = useLanguage();
  return (
    <div
      className={`rounded-xl border bg-gradient-to-b from-white via-white to-[#F4F9F7] px-4 py-3.5 flex flex-col min-w-0 transition-all duration-150 ${
        activeFilter
          ? 'border-[#059669] ring-1 ring-[#059669]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_rgba(5,150,105,0.14),0_14px_28px_-14px_rgba(6,78,59,0.3)]'
          : 'border-[#C8D4D0] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_2px_rgba(15,30,28,0.05),0_10px_22px_-16px_rgba(15,30,28,0.22)] hover:border-[#8FA8A0]'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#E1EBE7] min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          {activeFilter && (
            <span
              aria-hidden="true"
              className="w-1.5 h-3.5 rounded-full bg-gradient-to-b from-[#059669] to-[#064E3B] shrink-0"
            />
          )}
          <div className="flex items-baseline gap-2 min-w-0">
            <h4 className="text-[11px] sm:text-xs font-bold text-[#0F172A] tracking-[-0.015em] truncate">
              {title}
            </h4>
            {subtitle && (
              <span className="text-[9.5px] font-medium text-[#526360] whitespace-nowrap shrink-0 tabular-nums">
                {subtitle}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {headerRight}
          {activeFilter && onClearFilter && (
            <button
              type="button"
              onClick={onClearFilter}
              className="inline-flex items-center gap-0.5 text-[9.5px] font-semibold text-[#047857] hover:text-[#064E3B] cursor-pointer whitespace-nowrap"
              title={isEn ? 'Clear selection' : 'Quitar selección'}
            >
              <X className="w-3 h-3" aria-hidden="true" />
              <span>{isEn ? 'Clear' : 'Limpiar'}</span>
            </button>
          )}
        </div>
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-center">{children}</div>
    </div>
  );
}

export function TiKpiTile({
  label,
  value,
  meta,
  accent = 'emerald',
}: {
  label: string;
  value: string;
  meta?: string;
  accent?: 'emerald' | 'slate' | 'amber';
}) {
  const accentBar =
    accent === 'emerald'
      ? 'from-[#064E3B] via-[#059669] to-[#34D399]'
      : accent === 'amber'
        ? 'from-[#92400E] via-[#D97706] to-[#FBBF24]'
        : 'from-[#1E293B] via-[#475569] to-[#94A3B8]';
  const cornerGlow =
    accent === 'emerald'
      ? 'bg-[#10B981]/10'
      : accent === 'amber'
        ? 'bg-[#F59E0B]/10'
        : 'bg-[#64748B]/10';
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#C8D4D0] bg-gradient-to-b from-white to-[#F3F8F6] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_2px_rgba(15,30,28,0.05),0_10px_22px_-16px_rgba(15,30,28,0.2)] flex flex-col gap-1 min-w-0">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accentBar}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-6 -top-8 w-24 h-24 rounded-full blur-2xl ${cornerGlow}`}
      />
      <span className="relative text-[10px] font-semibold text-[#526360] tracking-[0.02em] truncate">
        {label}
      </span>
      <span className="relative text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight tabular-nums leading-tight truncate">
        {value}
      </span>
      {meta && (
        <span className="relative text-[10px] font-medium text-[#526360] tabular-nums truncate">
          {meta}
        </span>
      )}
    </div>
  );
}

export interface TiDonutSlice {
  id: string;
  label: string;
  value: number;
  color: string;
}

export function TiDonutChart({
  slices,
  centerLabel,
  centerValue,
  formatVal,
  selectedId,
  onSelect,
}: {
  slices: TiDonutSlice[];
  centerLabel: string;
  centerValue: string;
  formatVal: (v: number) => string;
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const { isEn } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const [hoverId, setHoverId] = useState<string | null>(null);
  const total = slices.reduce((s, d) => s + Math.max(0, d.value), 0);
  const radius = 56;
  const strokeW = 19;
  const circ = 2 * Math.PI * radius;

  if (total <= 0) {
    return (
      <div className="py-6 text-center text-[11px] text-[#526360]">
        {isEn ? 'No data for active filters' : 'Sin datos para los filtros activos'}
      </div>
    );
  }

  let cumulative = 0;
  const segments = slices
    .filter((d) => d.value > 0)
    .map((d) => {
      const share = d.value / total;
      const dash = share * circ;
      const offset = -cumulative * circ;
      cumulative += share;
      return { ...d, share, dash, offset };
    });

  const maxShare = Math.max(...segments.map((s) => s.share), 0.01);
  const activeSeg = segments.find((s) => s.id === (hoverId ?? selectedId));

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0">
      <div className="relative w-[156px] h-[156px] shrink-0">
        <svg
          viewBox="0 0 160 160"
          className="w-full h-full -rotate-90"
          role="img"
          aria-label={centerLabel}
        >
          <defs>
            <filter id={`donutGlow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="2.5" floodColor="#0F1E1C" floodOpacity="0.28" />
            </filter>
          </defs>
          {/* Subtle outer halo & inner instrument guide ring */}
          <circle
            cx="80"
            cy="80"
            r={radius + strokeW / 2 + 4}
            fill="none"
            stroke="#E3ECE9"
            strokeWidth="1"
          />
          <circle cx="80" cy="80" r={radius} fill="none" stroke="#E8F0ED" strokeWidth={strokeW} />
          <circle
            cx="80"
            cy="80"
            r={radius - strokeW / 2 - 4}
            fill="none"
            stroke="#CFDCD7"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          {segments.map((seg) => {
            const isSel = selectedId === seg.id;
            const isHov = hoverId === seg.id;
            const isActive = isSel || isHov;
            const isDim = (selectedId && !isSel) || (hoverId && !isHov && !isSel);
            return (
              <circle
                key={seg.id}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isActive ? strokeW + 4 : strokeW}
                strokeDasharray={`${Math.max(1.5, seg.dash - 2.2)} ${circ}`}
                strokeDashoffset={seg.offset}
                filter={isActive ? `url(#donutGlow-${uid})` : undefined}
                className={`transition-all duration-200 ${onSelect ? 'cursor-pointer' : ''}`}
                opacity={isDim ? 0.3 : 1}
                onMouseEnter={() => setHoverId(seg.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => onSelect?.(seg.id)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 pointer-events-none">
          <span className="text-[9px] font-semibold uppercase tracking-[0.04em] text-[#526360] leading-tight truncate max-w-[84px]">
            {activeSeg ? activeSeg.label : centerLabel}
          </span>
          <span className="text-[13px] font-extrabold text-[#0F172A] tabular-nums leading-tight mt-0.5">
            {activeSeg ? formatVal(activeSeg.value) : centerValue}
          </span>
          {activeSeg && (
            <span
              className="text-[9.5px] font-bold tabular-nums mt-0.5"
              style={{ color: activeSeg.color }}
            >
              {fmtPct(activeSeg.share * 100, isEn, 1)}
            </span>
          )}
        </div>
      </div>

      <ul className="flex-1 w-full min-w-0 flex flex-col gap-1.5">
        {segments.map((seg) => {
          const isSel = selectedId === seg.id;
          const isHov = hoverId === seg.id;
          const isDim = Boolean(selectedId && !isSel);
          const relPct = Math.max(4, Math.round((seg.share / maxShare) * 100));
          return (
            <li key={seg.id}>
              <button
                type="button"
                onClick={() => onSelect?.(seg.id)}
                onMouseEnter={() => setHoverId(seg.id)}
                onMouseLeave={() => setHoverId(null)}
                disabled={!onSelect}
                className={`w-full flex flex-col gap-1 px-2.5 py-1.5 rounded-lg text-left transition-all text-[10.5px] ${
                  onSelect ? 'cursor-pointer hover:bg-[#ECF4F1]' : 'cursor-default'
                } ${
                  isSel
                    ? 'bg-[#E4F3EE] ring-1 ring-[#059669]/45 font-semibold'
                    : isHov
                      ? 'bg-[#EFF6F3]'
                      : ''
                } ${isDim ? 'opacity-42' : 'opacity-100'}`}
              >
                <div className="flex items-center justify-between gap-2 w-full min-w-0">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-[3px] shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.18)]"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="truncate text-[#0F172A] font-medium">{seg.label}</span>
                  </span>
                  <span className="shrink-0 tabular-nums text-[#1E293B] font-semibold whitespace-nowrap">
                    {formatVal(seg.value)}{' '}
                    <span className="text-[#64748B] font-medium">
                      ({fmtPct(seg.share * 100, isEn, 1)})
                    </span>
                  </span>
                </div>
                <div className="w-full h-[3.5px] rounded-full bg-[#E2ECE8] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${relPct}%`, backgroundColor: seg.color }}
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export interface TiBarPoint {
  key: string;
  label: string;
  sublabel?: string;
  value: number;
}

export function TiBarChart({
  data,
  color = TI.emeraldDark,
  peakColor = TI.emeraldDeep,
  height = 186,
  formatVal,
  formatAxis,
  refLine,
  refLabel,
  selectedKey,
  onSelect,
  showAllLabels = true,
  showTrend = false,
}: {
  data: TiBarPoint[];
  color?: string;
  peakColor?: string;
  height?: number;
  formatVal: (v: number) => string;
  formatAxis?: (v: number) => string;
  refLine?: number;
  refLabel?: string;
  selectedKey?: string;
  onSelect?: (key: string) => void;
  showAllLabels?: boolean;
  showTrend?: boolean;
}) {
  const { isEn } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="py-8 text-center text-[11px] text-[#526360]">
        {isEn ? 'No data available' : 'Sin datos disponibles'}
      </div>
    );
  }

  const W = 520;
  const H = height;
  const padL = 40;
  const padR = 14;
  const padT = 26;
  const padB = data.some((d) => d.sublabel) ? 38 : 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const rawMax = Math.max(...data.map((d) => d.value), refLine ?? 0, 1);
  const yMax = rawMax * 1.2;
  const yTicks = [0, 0.5, 1].map((t) => t * yMax);
  const axisFmt = formatAxis ?? ((v: number) => fmtNum(v, isEn, rawMax < 10 ? 1 : 0));

  const maxVal = Math.max(...data.map((d) => d.value));
  const slotW = plotW / data.length;
  const barW = Math.min(44, Math.max(12, slotW * 0.62));
  const hoverItem = hoverIdx !== null ? data[hoverIdx] : null;
  const showLabel = (i: number) =>
    showAllLabels || data.length <= 9 || i === 0 || i === data.length - 1 || i % 2 === 0;

  const points = data.map((d, i) => {
    const cx = padL + slotW * i + slotW / 2;
    const bh = Math.max(2, (d.value / yMax) * plotH);
    const y = padT + plotH - bh;
    return { d, i, cx, bh, y };
  });

  const trendPath = showTrend && points.length > 1 ? smoothSplinePath(points.map((p) => ({ x: p.cx, y: p.y }))) : '';
  const areaPath =
    showTrend && points.length > 1
      ? `${trendPath} L ${points[points.length - 1].cx.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${points[0].cx.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

  const refY =
    refLine !== undefined && refLine > 0 ? padT + plotH - (refLine / yMax) * plotH : undefined;
  const badgeW = refLabel ? Math.max(38, refLabel.length * 5.6 + 14) : 0;
  const hoverCx = hoverIdx !== null ? points[hoverIdx].cx : 0;
  const tooltipLeftPct = Math.min(82, Math.max(18, (hoverCx / W) * 100));

  return (
    <div className="relative w-full min-w-0">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto overflow-visible block"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={`tiBar-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id={`tiPeak-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={peakColor} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id={`tiArea-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={peakColor} stopOpacity="0.16" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines + Y-axis labels */}
        {yTicks.map((tv) => {
          const y = padT + plotH - (tv / yMax) * plotH;
          const isBase = tv === 0;
          return (
            <g key={tv}>
              <line
                x1={padL}
                x2={W - padR}
                y1={y}
                y2={y}
                stroke={isBase ? TI.baseline : TI.grid}
                strokeWidth={isBase ? 1.15 : 1}
                strokeDasharray={isBase ? undefined : '2.5 3.5'}
              />
              <text
                x={padL - 7}
                y={y + 3}
                textAnchor="end"
                className="fill-[#526360] text-[9.5px] font-medium tabular-nums"
              >
                {axisFmt(tv)}
              </text>
            </g>
          );
        })}

        {/* Optional soft area wash under trend spline */}
        {areaPath && <path d={areaPath} fill={`url(#tiArea-${uid})`} className="pointer-events-none" />}

        {/* Vertical crosshair on hover */}
        {hoverIdx !== null && (
          <line
            x1={hoverCx}
            x2={hoverCx}
            y1={padT}
            y2={padT + plotH}
            stroke={TI.emerald}
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="2 2"
            className="pointer-events-none"
          />
        )}

        {/* Bars */}
        {points.map(({ d, i, cx, bh, y }) => {
          const isSel = selectedKey === d.key;
          const isHov = hoverIdx === i;
          const isPeak = d.value === maxVal;
          const isDim = Boolean(selectedKey && !isSel);
          const bx = cx - barW / 2;
          const barPath = topRoundedBarPath(bx, y, barW, bh, 4.5);
          return (
            <g
              key={d.key}
              className={onSelect ? 'cursor-pointer' : ''}
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => onSelect?.(d.key)}
            >
              <rect
                x={padL + slotW * i}
                y={padT}
                width={slotW}
                height={plotH}
                fill={isHov ? 'rgba(5, 150, 105, 0.08)' : 'transparent'}
                rx="4"
              />
              <path
                d={barPath}
                fill={isSel || isPeak ? `url(#tiPeak-${uid})` : `url(#tiBar-${uid})`}
                opacity={isDim ? 0.32 : isHov ? 1 : 0.96}
                stroke={isSel ? TI.emeraldDeep : isHov ? peakColor : 'none'}
                strokeWidth={isSel ? 1.5 : isHov ? 0.9 : 0}
                className="transition-opacity duration-150"
              />
              {/* Crisp top specular cap inside bar */}
              {bh > 6 && (
                <line
                  x1={bx + 3}
                  x2={bx + barW - 3}
                  y1={y + 1.5}
                  y2={y + 1.5}
                  stroke="#FFFFFF"
                  strokeOpacity={isDim ? 0.15 : 0.48}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  className="pointer-events-none"
                />
              )}
              {(showLabel(i) || isHov || isSel) && (
                <text
                  x={cx}
                  y={Math.max(11, y - (showTrend ? 8 : 5))}
                  textAnchor="middle"
                  style={{ paintOrder: 'stroke' }}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  className={`text-[9px] tabular-nums ${
                    isSel || isPeak || isHov
                      ? 'fill-[#064E3B] font-bold'
                      : 'fill-[#334155] font-semibold'
                  }`}
                >
                  {formatVal(d.value)}
                </text>
              )}
              <text
                x={cx}
                y={padT + plotH + 14}
                textAnchor="middle"
                className={`text-[9.5px] ${
                  isSel || isHov ? 'fill-[#064E3B] font-bold' : 'fill-[#526360] font-medium'
                }`}
              >
                {d.label}
              </text>
              {d.sublabel && (
                <text
                  x={cx}
                  y={padT + plotH + 26}
                  textAnchor="middle"
                  className="fill-[#7B8E89] text-[8px] tabular-nums"
                >
                  {d.sublabel}
                </text>
              )}
            </g>
          );
        })}

        {/* Optional smooth spline trendline overlay */}
        {trendPath && (
          <g className="pointer-events-none">
            <path
              d={trendPath}
              fill="none"
              stroke={TI.header}
              strokeOpacity="0.65"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            {points.map(({ d, i, cx, y }) => {
              const isActive = hoverIdx === i || selectedKey === d.key;
              return (
                <circle
                  key={`pt-${d.key}`}
                  cx={cx}
                  cy={y}
                  r={isActive ? 4 : 2.6}
                  fill={isActive ? TI.emeraldMid : '#FFFFFF'}
                  stroke={isActive ? TI.header : peakColor}
                  strokeWidth={isActive ? 1.8 : 1.5}
                />
              );
            })}
          </g>
        )}

        {/* Reference line with clean inline badge pill (never clips outside viewBox) */}
        {refY !== undefined && (
          <g className="pointer-events-none">
            <line
              x1={padL}
              x2={W - padR}
              y1={refY}
              y2={refY}
              stroke={TI.header}
              strokeOpacity="0.7"
              strokeWidth="1.25"
              strokeDasharray="4.5 3.5"
            />
            {refLabel && (
              <g transform={`translate(${W - padR - badgeW}, ${Math.max(2, refY - 17)})`}>
                <rect
                  width={badgeW}
                  height={14}
                  rx="4"
                  fill={TI.header}
                  fillOpacity="0.92"
                />
                <text
                  x={badgeW / 2}
                  y={9.8}
                  textAnchor="middle"
                  className="fill-[#A7F3D0] text-[8px] font-bold tabular-nums"
                >
                  {refLabel}
                </text>
              </g>
            )}
          </g>
        )}
      </svg>

      {hoverItem && (
        <div
          className="absolute -top-1 -translate-x-1/2 pointer-events-none rounded-lg bg-[#0F1E1C]/95 text-white px-2.5 py-1.5 text-[10px] shadow-xl border border-[#2F5750] tabular-nums z-10 whitespace-nowrap"
          style={{ left: `${tooltipLeftPct}%` }}
        >
          <div className="font-semibold text-[#A7F3D0]">
            {hoverItem.label}
            {hoverItem.sublabel ? ` ${hoverItem.sublabel}` : ''}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[11px]">{formatVal(hoverItem.value)}</span>
            {refLine !== undefined && refLine > 0 && (
              <span
                className={`text-[9px] font-semibold ${
                  hoverItem.value >= refLine ? 'text-[#6EE7B7]' : 'text-[#FCD34D]'
                }`}
              >
                {hoverItem.value >= refLine ? '+' : ''}
                {fmtNum(((hoverItem.value - refLine) / refLine) * 100, isEn, 0)}%
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export interface TiMultiSeries {
  key: string;
  label: string;
  color: string;
}

export interface TiMultiDatum {
  key: string;
  label: string;
  sublabel?: string;
  values: Record<string, number>;
}

export function TiMultiBarChart({
  data,
  series,
  mode = 'grouped',
  height = 212,
  formatVal,
  formatAxis,
  selectedKey,
  onSelect,
  hiddenKeys = [],
  onToggleSeries,
}: {
  data: TiMultiDatum[];
  series: TiMultiSeries[];
  mode?: 'grouped' | 'stacked' | 'percent';
  height?: number;
  formatVal: (v: number) => string;
  formatAxis?: (v: number) => string;
  selectedKey?: string;
  onSelect?: (key: string) => void;
  hiddenKeys?: string[];
  onToggleSeries?: (key: string) => void;
}) {
  const { isEn } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const visible = series.filter((s) => !hiddenKeys.includes(s.key));

  if (data.length === 0 || visible.length === 0) {
    return (
      <div className="py-8 text-center text-[11px] text-[#526360]">
        {isEn ? 'Select at least one series' : 'Seleccioná al menos una serie'}
      </div>
    );
  }

  const W = 560;
  const H = height;
  const padL = 42;
  const padR = 14;
  const padT = 18;
  const padB = data.some((d) => d.sublabel) ? 38 : 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yMax =
    mode === 'percent'
      ? 100
      : mode === 'stacked'
        ? Math.max(
            ...data.map((d) => visible.reduce((sum, s) => sum + (d.values[s.key] ?? 0), 0)),
            1
          ) * 1.18
        : Math.max(...data.flatMap((d) => visible.map((s) => d.values[s.key] ?? 0)), 1) * 1.2;

  const yTicks = mode === 'percent' ? [0, 25, 50, 75, 100] : [0, 0.5, 1].map((t) => t * yMax);
  const slotW = plotW / data.length;
  const hoverItem = hoverIdx !== null ? data[hoverIdx] : null;
  const hoverTotal = hoverItem
    ? visible.reduce((sum, s) => sum + (hoverItem.values[s.key] ?? 0), 0)
    : 0;
  const axisFmt = formatAxis ?? ((v: number) => fmtCompact(v, isEn));
  const hoverCx = hoverIdx !== null ? padL + slotW * hoverIdx + slotW / 2 : 0;
  const tooltipLeftPct = Math.min(78, Math.max(22, (hoverCx / W) * 100));

  return (
    <div className="flex flex-col gap-2 min-w-0">
      <div className="flex flex-wrap items-center gap-1.5">
        {series.map((s) => {
          const isHidden = hiddenKeys.includes(s.key);
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => onToggleSeries?.(s.key)}
              disabled={!onToggleSeries}
              className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-md border transition-all ${
                onToggleSeries ? 'cursor-pointer hover:bg-[#EAF3F0]' : 'cursor-default'
              } ${
                isHidden
                  ? 'opacity-40 line-through border-transparent text-[#64748B]'
                  : 'opacity-100 border-[#D9E5E1] bg-white/80 text-[#1E293B]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-[3px] shrink-0 shadow-[0_1px_1px_rgba(0,0,0,0.16)]"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="relative w-full min-w-0">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto overflow-visible block"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            {series.map((s) => (
              <linearGradient key={`g-${s.key}`} id={`tiM-${uid}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="1" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.76" />
              </linearGradient>
            ))}
          </defs>

          {yTicks.map((tv) => {
            const y = padT + plotH - (tv / yMax) * plotH;
            const isBase = tv === 0;
            return (
              <g key={tv}>
                <line
                  x1={padL}
                  x2={W - padR}
                  y1={y}
                  y2={y}
                  stroke={isBase ? TI.baseline : TI.grid}
                  strokeWidth={isBase ? 1.15 : 1}
                  strokeDasharray={isBase ? undefined : '2.5 3.5'}
                />
                <text
                  x={padL - 7}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-[#526360] text-[9.5px] font-medium tabular-nums"
                >
                  {mode === 'percent' ? `${tv}%` : axisFmt(Math.round(tv))}
                </text>
              </g>
            );
          })}

          {data.map((d, i) => {
            const cx = padL + slotW * i + slotW / 2;
            const isSel = selectedKey === d.key;
            const isHov = hoverIdx === i;
            const isDim = Boolean(selectedKey && !isSel);
            const colTotal = visible.reduce((sum, s) => sum + (d.values[s.key] ?? 0), 0) || 1;
            const stackedW = Math.min(46, Math.max(16, slotW * 0.6));

            return (
              <g
                key={d.key}
                className={onSelect ? 'cursor-pointer' : ''}
                onMouseEnter={() => setHoverIdx(i)}
                onClick={() => onSelect?.(d.key)}
                opacity={isDim ? 0.34 : 1}
              >
                <rect
                  x={padL + slotW * i}
                  y={padT}
                  width={slotW}
                  height={plotH}
                  fill={isHov ? 'rgba(5, 150, 105, 0.08)' : 'transparent'}
                  rx="4"
                />

                {mode === 'grouped' ? (
                  (() => {
                    const groupW = Math.min(slotW * 0.8, visible.length * 24);
                    const singleW = Math.max(
                      6,
                      (groupW - (visible.length - 1) * 3) / visible.length
                    );
                    const startX = cx - groupW / 2;
                    return visible.map((s, si) => {
                      const val = d.values[s.key] ?? 0;
                      const bh = Math.max(2, (val / yMax) * plotH);
                      const bx = startX + si * (singleW + 3);
                      const by = padT + plotH - bh;
                      return (
                        <g key={s.key}>
                          <path
                            d={topRoundedBarPath(bx, by, singleW, bh, 3.5)}
                            fill={`url(#tiM-${uid}-${s.key})`}
                          />
                          {bh > 6 && (
                            <line
                              x1={bx + 2}
                              x2={bx + singleW - 2}
                              y1={by + 1.4}
                              y2={by + 1.4}
                              stroke="#FFFFFF"
                              strokeOpacity="0.4"
                              strokeWidth="1"
                              strokeLinecap="round"
                            />
                          )}
                          {(isHov || (singleW >= 15 && data.length <= 10)) && val > 0 && (
                            <text
                              x={bx + singleW / 2}
                              y={Math.max(10, by - 4)}
                              textAnchor="middle"
                              className="fill-[#334155] text-[7.8px] font-semibold tabular-nums"
                            >
                              {fmtCompact(val, isEn)}
                            </text>
                          )}
                        </g>
                      );
                    });
                  })()
                ) : (
                  (() => {
                    let yCursor = padT + plotH;
                    const lastNonZeroIdx = [...visible]
                      .map((s, idx) => ((d.values[s.key] ?? 0) > 0 ? idx : -1))
                      .filter((idx) => idx >= 0)
                      .pop();
                    return (
                      <>
                        {visible.map((s, si) => {
                          const rawVal = d.values[s.key] ?? 0;
                          const pctVal = (rawVal / colTotal) * 100;
                          const scaled = mode === 'percent' ? pctVal : rawVal;
                          const bh = Math.max(0, (scaled / yMax) * plotH);
                          yCursor -= bh;
                          const bx = cx - stackedW / 2;
                          const isTop = si === lastNonZeroIdx;
                          const barPath = isTop
                            ? topRoundedBarPath(bx, yCursor, stackedW, bh, 4)
                            : '';
                          return (
                            <g key={s.key}>
                              {isTop ? (
                                <path
                                  d={barPath}
                                  fill={`url(#tiM-${uid}-${s.key})`}
                                  stroke="#FFFFFF"
                                  strokeWidth="1"
                                />
                              ) : (
                                bh > 0 && (
                                  <rect
                                    x={bx}
                                    y={yCursor}
                                    width={stackedW}
                                    height={bh}
                                    fill={`url(#tiM-${uid}-${s.key})`}
                                    stroke="#FFFFFF"
                                    strokeWidth="1"
                                  />
                                )
                              )}
                              {mode === 'percent' && bh >= 16 && (
                                <text
                                  x={cx}
                                  y={yCursor + bh / 2 + 3}
                                  textAnchor="middle"
                                  className="fill-white text-[8.5px] font-bold tabular-nums pointer-events-none"
                                >
                                  {`${Math.round(pctVal)}%`}
                                </text>
                              )}
                            </g>
                          );
                        })}
                        {mode === 'stacked' && (
                          <text
                            x={cx}
                            y={Math.max(10, yCursor - 5)}
                            textAnchor="middle"
                            className={`text-[8.5px] font-bold tabular-nums ${
                              isHov || isSel ? 'fill-[#064E3B]' : 'fill-[#0F172A]'
                            }`}
                          >
                            {fmtCompact(colTotal, isEn)}
                          </text>
                        )}
                      </>
                    );
                  })()
                )}

                <text
                  x={cx}
                  y={padT + plotH + 14}
                  textAnchor="middle"
                  className={`text-[9.5px] ${
                    isSel || isHov ? 'fill-[#064E3B] font-bold' : 'fill-[#526360] font-medium'
                  }`}
                >
                  {d.label}
                </text>
                {d.sublabel && (
                  <text
                    x={cx}
                    y={padT + plotH + 26}
                    textAnchor="middle"
                    className="fill-[#7B8E89] text-[8px] tabular-nums"
                  >
                    {d.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {hoverItem && (
          <div
            className="absolute -top-1 -translate-x-1/2 pointer-events-none rounded-lg bg-[#0F1E1C]/95 text-white px-2.5 py-2 text-[10px] shadow-xl border border-[#2F5750] tabular-nums z-10 min-w-[148px]"
            style={{ left: `${tooltipLeftPct}%` }}
          >
            <div className="font-semibold text-[#A7F3D0] mb-1">
              {hoverItem.label}
              {hoverItem.sublabel ? ` ${hoverItem.sublabel}` : ''}
            </div>
            {visible.map((s) => {
              const v = hoverItem.values[s.key] ?? 0;
              const pct = hoverTotal > 0 ? (v / hoverTotal) * 100 : 0;
              return (
                <div key={s.key} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-white/85">
                    <span
                      className="w-2 h-2 rounded-[2px] shrink-0"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="truncate max-w-[92px]">{s.label}</span>
                  </span>
                  <span className="font-semibold">
                    {mode === 'percent' ? fmtPct(pct, isEn, 1) : formatVal(v)}
                  </span>
                </div>
              );
            })}
            {mode !== 'percent' && (
              <div className="flex items-center justify-between gap-3 border-t border-white/15 mt-1 pt-1 font-bold">
                <span>Total</span>
                <span>{formatVal(hoverTotal)}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export interface TiBubbleDatum {
  id: string;
  label: string;
  x: number; // Sales (ARS)
  y: number; // Pending Debt (ARS)
  pct: number;
}

export function TiBubbleChart({
  data,
  selectedId,
  onSelect,
}: {
  data: TiBubbleDatum[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const { isEn } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const [hoverId, setHoverId] = useState<string | null>(null);

  if (data.length === 0) {
    return (
      <div className="py-10 text-center text-[11px] text-[#526360]">
        {isEn ? 'No clients match active filters' : 'Sin clientes para los filtros activos'}
      </div>
    );
  }

  const W = 540;
  const H = 228;
  const padL = 52;
  const padR = 18;
  const padT = 16;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxX = Math.max(...data.map((d) => d.x), 1) * 1.14;
  const maxY = Math.max(...data.map((d) => d.y), 1) * 1.22;

  const xTicks = [0, 0.33, 0.66, 1].map((t) => t * maxX);
  const yTicks = [0, 0.5, 1].map((t) => t * maxY);
  const hovered = data.find((d) => d.id === hoverId);

  // Diagonal reference line for 15% debt-to-sales threshold
  const refSlope = 0.15;
  const xAtTop = maxY / refSlope;
  const refEndX = xAtTop <= maxX ? padL + (xAtTop / maxX) * plotW : W - padR;
  const refEndY =
    xAtTop <= maxX ? padT : padT + plotH - ((maxX * refSlope) / maxY) * plotH;

  // Precompute bubble screen geometry for collision-free flat 2D label placement
  const bubbles = data.map((d) => ({
    ...d,
    cx: padL + (d.x / maxX) * plotW,
    cy: padT + plotH - (d.y / maxY) * plotH,
    r: 5.5 + Math.sqrt(Math.max(0, d.y) / maxY) * 13.5,
  }));

  // Choose top non-overlapping labels cleanly (avoiding ALL circles and prior labels)
  const sortedByDebt = [...bubbles].sort((a, b) => b.y - a.y);
  const sortedBySales = [...bubbles].sort((a, b) => b.x - a.x);
  const autoLabelIds = new Set<string>([
    ...sortedByDebt.slice(0, 3).map((d) => d.id),
    ...sortedBySales.slice(0, 1).map((d) => d.id),
  ]);

  const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const labelPositions = new Map<
    string,
    { x: number; y: number; anchor: 'start' | 'middle' | 'end' }
  >();

  for (const b of [...bubbles].sort((a, c) => c.y - a.y)) {
    if (!autoLabelIds.has(b.id) && b.id !== selectedId && b.id !== hoverId) continue;
    const estW = Math.max(38, b.label.length * 5.2);
    const estH = 11;
    const candidates: { x: number; y: number; anchor: 'start' | 'middle' | 'end' }[] = [
      { x: b.cx, y: b.cy - b.r - 6, anchor: 'middle' },
      { x: b.cx + b.r + 6, y: b.cy + 3, anchor: 'start' },
      { x: b.cx, y: b.cy + b.r + 12, anchor: 'middle' },
      { x: b.cx - b.r - 6, y: b.cy + 3, anchor: 'end' },
    ];
    const isPriority = b.id === hoverId || b.id === selectedId;

    let chosen: { x: number; y: number; anchor: 'start' | 'middle' | 'end'; box: { x1: number; y1: number; x2: number; y2: number } } | null = null;
    for (const cand of candidates) {
      const x1 =
        cand.anchor === 'start'
          ? cand.x
          : cand.anchor === 'end'
            ? cand.x - estW
            : cand.x - estW / 2;
      const x2 = x1 + estW;
      const y1 = cand.y - estH;
      const y2 = cand.y + 2;
      if (x1 < padL + 2 || x2 > W - padR - 2 || y1 < padT + 1 || y2 > padT + plotH - 1) {
        continue;
      }
      const hitsCircle = bubbles.some((other) => {
        if (other.id === b.id) return false;
        const nearX = Math.max(x1, Math.min(other.cx, x2));
        const nearY = Math.max(y1, Math.min(other.cy, y2));
        return Math.hypot(nearX - other.cx, nearY - other.cy) < other.r + 3;
      });
      const hitsLabel = placedBoxes.some(
        (p) => !(x2 + 2 < p.x1 || x1 - 2 > p.x2 || y2 + 2 < p.y1 || y1 - 2 > p.y2)
      );
      if (!hitsCircle && !hitsLabel) {
        chosen = { ...cand, box: { x1, y1, x2, y2 } };
        break;
      }
    }

    if (!chosen && isPriority) {
      const fallback = candidates[0];
      const fx = Math.min(W - padR - 10, Math.max(padL + 10, fallback.x));
      const fy = fallback.y < padT + 10 ? b.cy + b.r + 12 : fallback.y;
      chosen = { x: fx, y: fy, anchor: 'middle', box: { x1: fx - estW / 2, y1: fy - estH, x2: fx + estW / 2, y2: fy + 2 } };
    }

    if (chosen) {
      placedBoxes.push(chosen.box);
      labelPositions.set(b.id, { x: chosen.x, y: chosen.y, anchor: chosen.anchor });
    }
  }

  return (
    <div className="flex flex-col gap-1.5 min-w-0">
      {/* Compact Risk Tier Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[9.5px] text-[#526360]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#0D9488]" aria-hidden="true" />
            <span>{isEn ? '< 8% Healthy' : '< 8% Sana'}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#047857]" aria-hidden="true" />
            <span>{isEn ? '8–40% Watch' : '8–40% Control'}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#D97706]" aria-hidden="true" />
            <span>{isEn ? '≥ 40% High' : '≥ 40% Alta'}</span>
          </span>
        </div>
        <span className="text-[9px] font-medium text-[#64748B]">
          {isEn ? 'Dashed: 15% ratio' : 'Punteada: ratio 15%'}
        </span>
      </div>

      <div className="relative w-full min-w-0">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto overflow-visible block"
          onMouseLeave={() => setHoverId(null)}
        >
          <defs>
            <clipPath id={`bubClip-${uid}`}>
              <rect x={padL} y={padT} width={plotW} height={plotH} rx="3" />
            </clipPath>
          </defs>

          {/* Subtle Risk-Zone Background Shading */}
          <g clipPath={`url(#bubClip-${uid})`}>
            <polygon
              points={`${padL},${padT} ${refEndX},${refEndY} ${padL},${padT + plotH}`}
              fill="#FEF3C7"
              fillOpacity="0.32"
            />
            <polygon
              points={`${padL},${padT + plotH} ${refEndX},${refEndY} ${W - padR},${refEndY} ${W - padR},${padT + plotH}`}
              fill="#D1FAE5"
              fillOpacity="0.24"
            />
            <line
              x1={padL}
              y1={padT + plotH}
              x2={refEndX}
              y2={refEndY}
              stroke="#B45309"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </g>

          {yTicks.map((tv) => {
            const y = padT + plotH - (tv / maxY) * plotH;
            const isBase = tv === 0;
            return (
              <g key={`y-${tv}`}>
                <line
                  x1={padL}
                  x2={W - padR}
                  y1={y}
                  y2={y}
                  stroke={isBase ? TI.baseline : TI.grid}
                  strokeWidth={isBase ? 1.15 : 1}
                  strokeDasharray={isBase ? undefined : '2.5 3.5'}
                />
                <text
                  x={padL - 7}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-[#526360] text-[9.5px] font-medium tabular-nums"
                >
                  {`$${fmtNum(tv / 1_000_000, isEn, 0)}M`}
                </text>
              </g>
            );
          })}

          {xTicks.map((tv) => {
            const x = padL + (tv / maxX) * plotW;
            const isBase = tv === 0;
            return (
              <g key={`x-${tv}`}>
                <line
                  x1={x}
                  x2={x}
                  y1={padT}
                  y2={padT + plotH}
                  stroke={isBase ? TI.baseline : '#E8F0ED'}
                  strokeWidth={isBase ? 1.15 : 1}
                />
                <text
                  x={x}
                  y={padT + plotH + 15}
                  textAnchor="middle"
                  className="fill-[#526360] text-[9.5px] font-medium tabular-nums"
                >
                  {`$${fmtNum(tv / 1_000_000, isEn, 0)}M`}
                </text>
              </g>
            );
          })}

          <text
            x={padL + plotW / 2}
            y={H - 4}
            textAnchor="middle"
            className="fill-[#334155] text-[9.5px] font-semibold"
          >
            {isEn ? 'Total Sales (ARS Millions)' : 'Total Ventas (ARS Millones)'}
          </text>
          <text
            x={11}
            y={padT + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 11 ${padT + plotH / 2})`}
            className="fill-[#334155] text-[9.5px] font-semibold"
          >
            {isEn ? 'Pending Debt' : 'Saldo Pendiente'}
          </text>

          {/* Interactive Crosshair Lines on Hover */}
          {hovered && (
            (() => {
              const hx = padL + (hovered.x / maxX) * plotW;
              const hy = padT + plotH - (hovered.y / maxY) * plotH;
              return (
                <g className="pointer-events-none">
                  <line
                    x1={hx}
                    x2={hx}
                    y1={hy}
                    y2={padT + plotH}
                    stroke={TI.header}
                    strokeOpacity="0.45"
                    strokeWidth="1"
                    strokeDasharray="3 2.5"
                  />
                  <line
                    x1={padL}
                    x2={hx}
                    y1={hy}
                    y2={hy}
                    stroke={TI.header}
                    strokeOpacity="0.45"
                    strokeWidth="1"
                    strokeDasharray="3 2.5"
                  />
                  <circle cx={hx} cy={padT + plotH} r="2.5" fill={TI.header} />
                  <circle cx={padL} cy={hy} r="2.5" fill={TI.header} />
                </g>
              );
            })()
          )}

          {bubbles.map((d) => {
            const isSel = selectedId === d.id;
            const isHov = hoverId === d.id;
            const isDim = Boolean(selectedId && !isSel);
            const fill =
              d.pct >= 40 ? '#D97706' : d.pct >= 8 ? '#047857' : '#0D9488';
            const lp = labelPositions.get(d.id);
            return (
              <g
                key={d.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoverId(d.id)}
                onClick={() => onSelect?.(d.id)}
                opacity={isDim ? 0.24 : 1}
              >
                <circle
                  cx={d.cx}
                  cy={d.cy}
                  r={isHov || isSel ? d.r + 2.5 : d.r}
                  fill={fill}
                  fillOpacity={isSel || isHov ? 0.92 : 0.78}
                  stroke={isSel ? TI.header : isHov ? '#0F172A' : '#FFFFFF'}
                  strokeWidth={isSel ? 2 : 1.5}
                  className="transition-all duration-150"
                />
                {lp && (
                  <text
                    x={lp.x}
                    y={lp.y}
                    textAnchor={lp.anchor}
                    style={{ paintOrder: 'stroke' }}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    className="fill-[#0F172A] text-[9px] font-bold pointer-events-none"
                  >
                    {d.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {hovered && (
          <div className="absolute top-0 right-1 pointer-events-none rounded-lg bg-[#0F1E1C]/95 text-white px-2.5 py-2 text-[10px] shadow-xl border border-[#2F5750] tabular-nums z-10">
            <div className="font-bold text-[#A7F3D0]">{hovered.label}</div>
            <div>
              {isEn ? 'Sales' : 'Ventas'}: {fmtMoneyMillions(hovered.x, isEn)}
            </div>
            <div>
              {isEn ? 'Pending' : 'Pendiente'}: {fmtMoneyMillions(hovered.y, isEn)}
            </div>
            <div
              className={`font-semibold ${
                hovered.pct >= 40
                  ? 'text-[#FCD34D]'
                  : hovered.pct >= 8
                    ? 'text-[#6EE7B7]'
                    : 'text-[#5EEAD4]'
              }`}
            >
              {isEn ? 'Debt share' : '% Pendiente'}: {fmtPct(hovered.pct, isEn, 2)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
