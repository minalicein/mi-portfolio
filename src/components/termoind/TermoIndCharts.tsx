import { useId, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export const TI = {
  header: '#0F1E1C',
  headerSub: '#182D2A',
  canvas: '#F1F5F4',
  border: '#CBD5D1',
  borderHover: '#94ABA4',
  grid: '#DCE5E2',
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
  amberSoft: '#FEF3C7',
} as const;

export function fmtMoneyMillions(ars: number, isEn: boolean): string {
  const m = ars / 1_000_000;
  return `$${m.toLocaleString(isEn ? 'en-US' : 'es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${isEn ? 'M' : 'M'}`;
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

export function fmtPct(v: number, isEn: boolean, decimals = 2): string {
  return `${v.toLocaleString(isEn ? 'en-US' : 'es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}%`;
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
      className={`rounded-xl border bg-gradient-to-b from-white via-white to-[#F6FAF9] px-4 py-3.5 flex flex-col min-w-0 transition-all duration-150 ${
        activeFilter
          ? 'border-[#059669] ring-1 ring-[#059669]/25 shadow-[0_2px_6px_rgba(5,150,105,0.12),0_12px_26px_-14px_rgba(6,78,59,0.28)]'
          : 'border-[#CBD5D1] shadow-[0_1px_2px_rgba(15,30,28,0.04),0_8px_20px_-14px_rgba(15,30,28,0.18)] hover:border-[#94ABA4]'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#E3ECE9] min-w-0">
        <div className="flex items-baseline gap-2 min-w-0">
          <h4 className="text-[11px] sm:text-xs font-bold text-[#0F172A] tracking-[-0.01em] truncate">
            {title}
          </h4>
          {subtitle && (
            <span className="text-[9.5px] font-medium text-[#526360] whitespace-nowrap shrink-0 tabular-nums">
              {subtitle}
            </span>
          )}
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
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#CBD5D1] bg-gradient-to-b from-white to-[#F5F9F8] px-4 py-3.5 shadow-[0_1px_2px_rgba(15,30,28,0.04),0_8px_20px_-14px_rgba(15,30,28,0.16)] flex flex-col gap-1 min-w-0">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accentBar}`}
      />
      <span className="text-[10px] font-semibold text-[#526360] tracking-[0.02em] truncate">
        {label}
      </span>
      <span className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight tabular-nums leading-tight truncate">
        {value}
      </span>
      {meta && (
        <span className="text-[10px] font-medium text-[#526360] tabular-nums truncate">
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
  const [hoverId, setHoverId] = useState<string | null>(null);
  const total = slices.reduce((s, d) => s + Math.max(0, d.value), 0);
  const radius = 52;
  const strokeW = 20;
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

  const activeSeg = segments.find((s) => s.id === (hoverId ?? selectedId));

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 min-w-0">
      <div className="relative w-[142px] h-[142px] shrink-0">
        <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90" role="img" aria-label={centerLabel}>
          <circle cx="72" cy="72" r={radius} fill="none" stroke="#E8F0ED" strokeWidth={strokeW} />
          {segments.map((seg) => {
            const isSel = selectedId === seg.id;
            const isHov = hoverId === seg.id;
            const isDim = (selectedId && !isSel) || (hoverId && !isHov && !isSel);
            return (
              <circle
                key={seg.id}
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHov || isSel ? strokeW + 3 : strokeW}
                strokeDasharray={`${Math.max(1.5, seg.dash - 1.5)} ${circ}`}
                strokeDashoffset={seg.offset}
                className={`transition-all duration-150 ${onSelect ? 'cursor-pointer' : ''}`}
                opacity={isDim ? 0.35 : 1}
                onMouseEnter={() => setHoverId(seg.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => onSelect?.(seg.id)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 pointer-events-none">
          <span className="text-[9px] font-medium text-[#526360] leading-tight truncate max-w-[82px]">
            {activeSeg ? activeSeg.label : centerLabel}
          </span>
          <span className="text-[12px] font-extrabold text-[#0F172A] tabular-nums leading-tight mt-0.5">
            {activeSeg ? fmtPct(activeSeg.share * 100, isEn, 1) : centerValue}
          </span>
        </div>
      </div>

      <ul className="flex-1 w-full min-w-0 flex flex-col gap-1">
        {segments.map((seg) => {
          const isSel = selectedId === seg.id;
          const isDim = Boolean(selectedId && !isSel);
          return (
            <li key={seg.id}>
              <button
                type="button"
                onClick={() => onSelect?.(seg.id)}
                onMouseEnter={() => setHoverId(seg.id)}
                onMouseLeave={() => setHoverId(null)}
                disabled={!onSelect}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-md text-left transition-all text-[10.5px] ${
                  onSelect ? 'cursor-pointer hover:bg-[#EDF5F3]' : 'cursor-default'
                } ${isSel ? 'bg-[#E6F4F0] ring-1 ring-[#059669]/40 font-semibold' : ''} ${
                  isDim ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-[3px] shrink-0"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="truncate text-[#0F172A]">{seg.label}</span>
                </span>
                <span className="shrink-0 tabular-nums text-[#334155] font-medium whitespace-nowrap">
                  {formatVal(seg.value)}{' '}
                  <span className="text-[#64748B]">({fmtPct(seg.share * 100, isEn, 1)})</span>
                </span>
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
  height = 178,
  formatVal,
  formatAxis,
  refLine,
  refLabel,
  selectedKey,
  onSelect,
  showAllLabels = true,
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
  const padR = refLine !== undefined ? 48 : 12;
  const padT = 22;
  const padB = data.some((d) => d.sublabel) ? 38 : 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const rawMax = Math.max(...data.map((d) => d.value), refLine ?? 0, 1);
  const yMax = rawMax * 1.18;
  const yTicks = [0, 0.5, 1].map((t) => t * yMax);
  const axisFmt = formatAxis ?? ((v: number) => fmtNum(v, isEn, rawMax < 10 ? 1 : 0));

  const maxVal = Math.max(...data.map((d) => d.value));
  const slotW = plotW / data.length;
  const barW = Math.min(46, Math.max(12, slotW * 0.62));
  const hoverItem = hoverIdx !== null ? data[hoverIdx] : null;
  const showLabel = (i: number) =>
    showAllLabels || data.length <= 9 || i === 0 || i === data.length - 1 || i % 2 === 0;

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
            <stop offset="100%" stopColor={color} stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id={`tiPeak-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={peakColor} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {yTicks.map((tv) => {
          const y = padT + plotH - (tv / yMax) * plotH;
          return (
            <g key={tv}>
              <line x1={padL} x2={W - padR} y1={y} y2={y} stroke={TI.grid} strokeDasharray="2 3" />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-[#526360] text-[9.5px] tabular-nums"
              >
                {axisFmt(tv)}
              </text>
            </g>
          );
        })}

        {refLine !== undefined && refLine > 0 && (
          <g>
            <line
              x1={padL}
              x2={W - padR}
              y1={padT + plotH - (refLine / yMax) * plotH}
              y2={padT + plotH - (refLine / yMax) * plotH}
              stroke={TI.slateDark}
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            {refLabel && (
              <text
                x={W - padR + 4}
                y={padT + plotH - (refLine / yMax) * plotH + 3}
                className="fill-[#334155] text-[9px] font-semibold tabular-nums"
              >
                {refLabel}
              </text>
            )}
          </g>
        )}

        {data.map((d, i) => {
          const cx = padL + slotW * i + slotW / 2;
          const bh = Math.max(2, (d.value / yMax) * plotH);
          const y = padT + plotH - bh;
          const isSel = selectedKey === d.key;
          const isHov = hoverIdx === i;
          const isPeak = d.value === maxVal;
          const isDim = Boolean(selectedKey && !isSel);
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
              <rect
                x={cx - barW / 2}
                y={y}
                width={barW}
                height={bh}
                rx="4"
                fill={isSel || isPeak ? `url(#tiPeak-${uid})` : `url(#tiBar-${uid})`}
                opacity={isDim ? 0.35 : 1}
                stroke={isSel ? TI.emeraldDeep : 'none'}
                strokeWidth={isSel ? 1.5 : 0}
                className="transition-opacity duration-150"
              />
              {(showLabel(i) || isHov || isSel) && (
                <text
                  x={cx}
                  y={Math.max(10, y - 5)}
                  textAnchor="middle"
                  className={`text-[9px] tabular-nums ${
                    isSel || isPeak || isHov
                      ? 'fill-[#064E3B] font-bold'
                      : 'fill-[#334155] font-medium'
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
                  isSel || isHov ? 'fill-[#064E3B] font-bold' : 'fill-[#526360]'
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
        <div className="absolute top-0 right-1 pointer-events-none rounded-lg bg-[#0F1E1C]/95 text-white px-2.5 py-1.5 text-[10px] shadow-lg border border-[#2A4743] tabular-nums z-10">
          <div className="font-semibold text-[#A7F3D0]">
            {hoverItem.label}
            {hoverItem.sublabel ? ` ${hoverItem.sublabel}` : ''}
          </div>
          <div className="font-bold">{formatVal(hoverItem.value)}</div>
          {onSelect && (
            <div className="text-[9px] text-white/65 mt-0.5">
              {isEn ? 'Click to filter' : 'Clic para filtrar'}
            </div>
          )}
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
  height = 205,
  formatVal,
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
  selectedKey?: string;
  onSelect?: (key: string) => void;
  hiddenKeys?: string[];
  onToggleSeries?: (key: string) => void;
}) {
  const { isEn } = useLanguage();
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
  const padR = 12;
  const padT = 16;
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
          ) * 1.16
        : Math.max(...data.flatMap((d) => visible.map((s) => d.values[s.key] ?? 0)), 1) * 1.16;

  const yTicks = mode === 'percent' ? [0, 25, 50, 75, 100] : [0, 0.5, 1].map((t) => t * yMax);
  const slotW = plotW / data.length;
  const hoverItem = hoverIdx !== null ? data[hoverIdx] : null;
  const hoverTotal = hoverItem
    ? visible.reduce((sum, s) => sum + (hoverItem.values[s.key] ?? 0), 0)
    : 0;

  return (
    <div className="flex flex-col gap-2 min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        {series.map((s) => {
          const isHidden = hiddenKeys.includes(s.key);
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => onToggleSeries?.(s.key)}
              disabled={!onToggleSeries}
              className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded transition-opacity ${
                onToggleSeries ? 'cursor-pointer hover:bg-[#EDF5F3]' : 'cursor-default'
              } ${isHidden ? 'opacity-40 line-through' : 'opacity-100 text-[#334155]'}`}
            >
              <span className="w-2.5 h-2.5 rounded-[3px] shrink-0" style={{ backgroundColor: s.color }} />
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
          {yTicks.map((tv) => {
            const y = padT + plotH - (tv / yMax) * plotH;
            return (
              <g key={tv}>
                <line x1={padL} x2={W - padR} y1={y} y2={y} stroke={TI.grid} strokeDasharray="2 3" />
                <text
                  x={padL - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-[#526360] text-[9.5px] tabular-nums"
                >
                  {mode === 'percent' ? `${tv}%` : formatVal(Math.round(tv))}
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
            const stackedW = Math.min(44, Math.max(14, slotW * 0.58));

            return (
              <g
                key={d.key}
                className={onSelect ? 'cursor-pointer' : ''}
                onMouseEnter={() => setHoverIdx(i)}
                onClick={() => onSelect?.(d.key)}
                opacity={isDim ? 0.35 : 1}
              >
                <rect
                  x={padL + slotW * i}
                  y={padT}
                  width={slotW}
                  height={plotH}
                  fill={isHov ? 'rgba(5, 150, 105, 0.07)' : 'transparent'}
                  rx="4"
                />

                {mode === 'grouped' ? (
                  (() => {
                    const groupW = Math.min(slotW * 0.78, visible.length * 22);
                    const singleW = Math.max(6, (groupW - (visible.length - 1) * 3) / visible.length);
                    const startX = cx - groupW / 2;
                    return visible.map((s, si) => {
                      const val = d.values[s.key] ?? 0;
                      const bh = Math.max(2, (val / yMax) * plotH);
                      return (
                        <rect
                          key={s.key}
                          x={startX + si * (singleW + 3)}
                          y={padT + plotH - bh}
                          width={singleW}
                          height={bh}
                          rx="3"
                          fill={s.color}
                        />
                      );
                    });
                  })()
                ) : (
                  (() => {
                    let yCursor = padT + plotH;
                    return (
                      <>
                        {visible.map((s, si) => {
                          const rawVal = d.values[s.key] ?? 0;
                          const scaled = mode === 'percent' ? (rawVal / colTotal) * 100 : rawVal;
                          const bh = Math.max(0, (scaled / yMax) * plotH);
                          yCursor -= bh;
                          return (
                            <rect
                              key={s.key}
                              x={cx - stackedW / 2}
                              y={yCursor}
                              width={stackedW}
                              height={bh}
                              rx={si === visible.length - 1 ? 3 : 0}
                              fill={s.color}
                            />
                          );
                        })}
                        {mode === 'stacked' && (
                          <text
                            x={cx}
                            y={Math.max(10, yCursor - 4)}
                            textAnchor="middle"
                            className="fill-[#0F172A] text-[8.5px] font-bold tabular-nums"
                          >
                            {formatVal(colTotal)}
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
                    isSel || isHov ? 'fill-[#064E3B] font-bold' : 'fill-[#526360]'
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
          <div className="absolute top-0 right-1 pointer-events-none rounded-lg bg-[#0F1E1C]/95 text-white px-2.5 py-2 text-[10px] shadow-lg border border-[#2A4743] tabular-nums z-10 min-w-[140px]">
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
                    <span>{s.label}</span>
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
  const [hoverId, setHoverId] = useState<string | null>(null);

  if (data.length === 0) {
    return (
      <div className="py-10 text-center text-[11px] text-[#526360]">
        {isEn ? 'No clients match active filters' : 'Sin clientes para los filtros activos'}
      </div>
    );
  }

  const W = 540;
  const H = 225;
  const padL = 54;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxX = Math.max(...data.map((d) => d.x), 1) * 1.12;
  const maxY = Math.max(...data.map((d) => d.y), 1) * 1.18;

  const xTicks = [0, 0.33, 0.66, 1].map((t) => t * maxX);
  const yTicks = [0, 0.5, 1].map((t) => t * maxY);
  const hovered = data.find((d) => d.id === hoverId);

  return (
    <div className="relative w-full min-w-0">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto overflow-visible block"
        onMouseLeave={() => setHoverId(null)}
      >
        {yTicks.map((tv) => {
          const y = padT + plotH - (tv / maxY) * plotH;
          return (
            <g key={`y-${tv}`}>
              <line x1={padL} x2={W - padR} y1={y} y2={y} stroke={TI.grid} strokeDasharray="2 3" />
              <text
                x={padL - 7}
                y={y + 3}
                textAnchor="end"
                className="fill-[#526360] text-[9.5px] tabular-nums"
              >
                {`$${fmtNum(tv / 1_000_000, isEn, 0)}M`}
              </text>
            </g>
          );
        })}

        {xTicks.map((tv) => {
          const x = padL + (tv / maxX) * plotW;
          return (
            <g key={`x-${tv}`}>
              <line x1={x} x2={x} y1={padT} y2={padT + plotH} stroke="#EEF3F1" />
              <text
                x={x}
                y={padT + plotH + 15}
                textAnchor="middle"
                className="fill-[#526360] text-[9.5px] tabular-nums"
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

        {data.map((d) => {
          const cx = padL + (d.x / maxX) * plotW;
          const cy = padT + plotH - (d.y / maxY) * plotH;
          const r = 6 + Math.sqrt(Math.max(0, d.y) / maxY) * 14;
          const isSel = selectedId === d.id;
          const isHov = hoverId === d.id;
          const isDim = Boolean(selectedId && !isSel);
          const fill =
            d.pct >= 40 ? TI.amber : d.pct >= 8 ? TI.emeraldDark : TI.teal;
          return (
            <g
              key={d.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoverId(d.id)}
              onClick={() => onSelect?.(d.id)}
              opacity={isDim ? 0.25 : 1}
            >
              <circle
                cx={cx}
                cy={cy}
                r={isHov || isSel ? r + 2.5 : r}
                fill={fill}
                fillOpacity={isSel || isHov ? 0.92 : 0.72}
                stroke={isSel ? TI.header : '#FFFFFF'}
                strokeWidth={isSel ? 2.2 : 1.5}
                className="transition-all duration-150"
              />
              {(isSel || isHov || d.y >= maxY * 0.35 || d.x >= maxX * 0.65) && (
                <text
                  x={cx}
                  y={Math.max(12, cy - r - 5)}
                  textAnchor="middle"
                  className="fill-[#0F172A] text-[9px] font-semibold pointer-events-none"
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div className="absolute top-0 right-2 pointer-events-none rounded-lg bg-[#0F1E1C]/95 text-white px-2.5 py-2 text-[10px] shadow-lg border border-[#2A4743] tabular-nums z-10">
          <div className="font-bold text-[#A7F3D0]">{hovered.label}</div>
          <div>
            {isEn ? 'Sales' : 'Ventas'}: {fmtMoneyMillions(hovered.x, isEn)}
          </div>
          <div>
            {isEn ? 'Pending' : 'Pendiente'}: {fmtMoneyMillions(hovered.y, isEn)}
          </div>
          <div className="text-white/80">
            {isEn ? 'Debt share' : '% Pendiente'}: {fmtPct(hovered.pct, isEn, 2)}
          </div>
        </div>
      )}
    </div>
  );
}
