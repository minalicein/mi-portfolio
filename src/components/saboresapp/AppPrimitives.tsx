import { useState, type ReactNode } from 'react';
import { APP_COLORS } from '../../data/saboresAppData';

/* ── Shared Warm-Glass Card ── */
export function AppCard({
  title,
  subtitle,
  action,
  children,
  className = '',
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-[#1e252b]/12 bg-gradient-to-b from-white/88 to-white/74 backdrop-blur-md shadow-[0_6px_22px_-10px_rgba(30,37,43,0.16),inset_0_1px_0_rgba(255,255,255,0.92)] p-4 min-w-0 overflow-hidden transition-all duration-200 hover:border-[#CE9F45]/35 hover:shadow-[0_10px_28px_-12px_rgba(30,37,43,0.22),inset_0_1px_0_rgba(255,255,255,1)] ${className}`}
    >
      {(title || action) && (
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div className="min-w-0">
            {title && (
              <h4 className="font-headline font-semibold text-[13.5px] text-[#1E252B] leading-tight">
                {title}
              </h4>
            )}
            {subtitle && (
              <p className="text-[10.5px] text-[#5F6A72] mt-0.5 leading-snug">{subtitle}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

/* ── KPI Tile (matches warm gold glass style in PDF) ── */
export function AppKpi({
  label,
  value,
  sub,
  delta,
  deltaTone = 'good',
  valueColor = '#1E252B',
  barColor,
  barPct,
  icon,
}: {
  label: string;
  value: string;
  sub?: string;
  delta?: string;
  deltaTone?: 'good' | 'bad' | 'neutral';
  valueColor?: string;
  barColor?: string;
  barPct?: number;
  icon?: ReactNode;
}) {
  const deltaCls =
    deltaTone === 'good'
      ? 'bg-[#DCF0E7] text-[#167C5B]'
      : deltaTone === 'bad'
        ? 'bg-[#FBE4E1] text-[#C14135]'
        : 'text-[#5F6A72]';

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#1e252b]/12 bg-gradient-to-br from-[#FBF8F1]/96 to-[#EFE9DB]/88 shadow-[0_4px_14px_-8px_rgba(30,37,43,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] p-3 flex flex-col justify-between gap-1.5 min-w-0 transition-transform duration-150 hover:-translate-y-[1px]">
      <div
        className="absolute inset-x-0 top-0 h-[2px] opacity-80"
        style={{
          background: `linear-gradient(90deg, transparent, ${barColor ?? '#CE9F45'}, transparent)`,
        }}
        aria-hidden="true"
      />
      <div className="flex items-start justify-between gap-1.5">
        <span className="font-label text-[9.5px] uppercase tracking-wide text-[#5F6A72] leading-tight">
          {label}
        </span>
        {icon && (
          <span className="w-6 h-6 rounded-md bg-[#EEDEB8]/70 border border-[#CE9F45]/30 text-[#966C1E] flex items-center justify-center shrink-0">
            {icon}
          </span>
        )}
      </div>
      <div
        className="font-headline font-bold text-[18px] sm:text-[20px] leading-none tabular-nums truncate"
        style={{ color: valueColor }}
      >
        {value}
      </div>
      {barColor && barPct !== undefined && (
        <div className="h-[3px] w-full rounded-full bg-[#1E252B]/10 overflow-hidden mt-0.5">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, barPct))}%`, backgroundColor: barColor }}
          />
        </div>
      )}
      {(sub || delta) && (
        <div className="flex items-center justify-between gap-1.5 mt-0.5 pt-1 border-t border-[#1E252B]/[0.06]">
          <span className="text-[9.5px] text-[#6B767E] truncate">{sub}</span>
          {delta && (
            <span
              className={`font-label text-[9.5px] font-semibold px-1.5 py-0.5 rounded tabular-nums shrink-0 ${deltaCls}`}
            >
              {delta}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Donut SVG with Center Readout + Legend ── */
export interface DonutItem {
  label: string;
  value: number;
  pct?: string;
  count?: string;
  color: string;
}

export function AppDonut({
  items,
  centerTop,
  centerValue,
  centerBottom,
  size = 148,
  activeIndex,
  onSelect,
}: {
  items: DonutItem[];
  centerTop: string;
  centerValue: string;
  centerBottom?: string;
  size?: number;
  activeIndex?: number | null;
  onSelect?: (index: number) => void;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const total = items.reduce((acc, i) => acc + i.value, 0) || 1;
  const r = 54;
  const cx = 75;
  const cy = 75;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 min-w-0">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(30,37,43,0.06)" strokeWidth="22" />
          {items.map((item, idx) => {
            const frac = item.value / total;
            const dash = Math.max(1, frac * circumference - 2);
            const currentOffset = offset;
            offset += frac * circumference;
            const isDim =
              (activeIndex !== null && activeIndex !== undefined && activeIndex !== idx) ||
              (hoverIdx !== null && hoverIdx !== idx);
            return (
              <circle
                key={item.label}
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={item.color}
                strokeWidth={hoverIdx === idx || activeIndex === idx ? 26 : 22}
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={-currentOffset}
                className="transition-all duration-200 cursor-pointer"
                opacity={isDim ? 0.45 : 1}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                onClick={() => onSelect?.(idx)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-2">
          <span className="font-label text-[8px] uppercase tracking-wider text-[#6B767E] truncate max-w-full">
            {hoverIdx !== null ? items[hoverIdx].label : centerTop}
          </span>
          <span className="font-headline font-bold text-[15px] text-[#1E252B] tabular-nums leading-tight mt-0.5">
            {hoverIdx !== null
              ? items[hoverIdx].pct ?? `${((items[hoverIdx].value / total) * 100).toFixed(1).replace('.', ',')}%`
              : centerValue}
          </span>
          {centerBottom && hoverIdx === null && (
            <span className="text-[9px] text-[#6B767E]">{centerBottom}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 min-w-[110px] flex-1 overflow-hidden">
        {items.map((item, idx) => {
          const pctText =
            item.pct ?? `${((item.value / total) * 100).toFixed(1).replace('.', ',')}%`;
          const isActive = activeIndex === idx || hoverIdx === idx;
          return (
            <button
              key={item.label}
              type="button"
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
              onClick={() => onSelect?.(idx)}
              className={`text-left flex items-start gap-2 rounded-md px-1.5 py-1 transition-colors cursor-pointer min-w-0 ${
                isActive ? 'bg-[#1E252B]/[0.06]' : 'hover:bg-[#1E252B]/[0.04]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold text-[#1E252B] leading-tight break-words">
                  {item.label}
                </span>
                <span className="font-label text-[10px] text-[#5F6A72] tabular-nums leading-tight">
                  {pctText}
                  {item.count ? ` · ${item.count}` : ''}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Dual / Single Line Chart with Area + Hover Tooltip ── */
export function AppLineChart({
  labels,
  series,
  maxVal = 100,
  unit = '%',
  height = 175,
}: {
  labels: string[];
  series: { name: string; color: string; data: number[]; dashed?: boolean; area?: boolean }[];
  maxVal?: number;
  unit?: string;
  height?: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const w = 460;
  const h = height;
  const padL = 46;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const safeMax = maxVal > 0 ? maxVal : 1;
  const xFor = (i: number) =>
    padL + (labels.length <= 1 ? innerW / 2 : (i / (labels.length - 1)) * innerW);
  const yFor = (v: number) => {
    const clamped = Math.max(0, Math.min(safeMax, v));
    return padT + innerH - (clamped / safeMax) * innerH;
  };
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  if (labels.length === 0) return null;

  return (
    <div className="relative w-full min-w-0">
      <div className="flex flex-wrap items-center gap-3 mb-1.5">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#3C464E]">
            <span
              className="w-2.5 h-[3px] rounded-full"
              style={{
                backgroundColor: s.color,
                borderBottom: s.dashed ? `1px dashed ${s.color}` : undefined,
              }}
            />
            {s.name}
          </span>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto block overflow-hidden"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          {series.map((s, idx) =>
            s.area ? (
              <linearGradient key={s.name} id={`app-area-${idx}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.22" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.01" />
              </linearGradient>
            ) : null
          )}
        </defs>

        {ticks.map((t) => {
          const val = Math.round(safeMax * t);
          const y = yFor(val);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                stroke={t === 0 ? 'rgba(30,37,43,0.16)' : APP_COLORS.grid}
                strokeDasharray={t === 0 ? undefined : '2 3'}
              />
              <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="8.8" fill="#6B767E" className="font-label">
                {val}
                {unit}
              </text>
            </g>
          );
        })}

        {series.map((s, idx) => {
          const path = s.data
            .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(v).toFixed(1)}`)
            .join(' ');
          const areaPath = `${path} L ${xFor(s.data.length - 1).toFixed(1)} ${yFor(0).toFixed(1)} L ${xFor(0).toFixed(1)} ${yFor(0).toFixed(1)} Z`;
          return (
            <g key={s.name}>
              {s.area && <path d={areaPath} fill={`url(#app-area-${idx})`} />}
              <path
                d={path}
                fill="none"
                stroke={s.color}
                strokeWidth={s.dashed ? 1.7 : 2.2}
                strokeDasharray={s.dashed ? '4 3' : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {!s.dashed &&
                s.data.length <= 14 &&
                s.data.map((v, i) => (
                  <circle
                    key={i}
                    cx={xFor(i)}
                    cy={yFor(v)}
                    r={hover === i ? 4.2 : 2.8}
                    fill="#fff"
                    stroke={s.color}
                    strokeWidth="2"
                  />
                ))}
            </g>
          );
        })}

        {hover !== null && (
          <line
            x1={xFor(hover)}
            y1={padT}
            x2={xFor(hover)}
            y2={h - padB}
            stroke="rgba(30,37,43,0.22)"
            strokeDasharray="3 3"
          />
        )}

        {labels.map((lbl, i) => {
          const isLast = i === labels.length - 1;
          const isEven = i % 2 === 0;
          const wouldCollideLast = labels.length > 8 && i === labels.length - 2;
          const showLbl = labels.length <= 8 || isLast || (isEven && !wouldCollideLast);
          const anchor = i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle';
          const step = labels.length <= 1 ? innerW : innerW / (labels.length - 1);
          const rawX = xFor(i) - step / 2;
          const hitX = Math.max(padL, rawX);
          const hitW = Math.max(0, Math.min(w - padR, rawX + step) - hitX);
          return (
            <g key={`${lbl}-${i}`}>
              {showLbl && (
                <text
                  x={xFor(i)}
                  y={h - 8}
                  textAnchor={anchor}
                  fontSize="8.5"
                  fill="#6B767E"
                  className="font-label"
                >
                  {lbl}
                </text>
              )}
              <rect
                x={hitX}
                y={padT}
                width={hitW}
                height={innerH}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                className="cursor-crosshair"
              />
            </g>
          );
        })}
      </svg>

      {hover !== null && (
        <div className="absolute top-6 right-2 rounded-lg bg-[#1E252B] text-white px-2.5 py-1.5 text-[10px] shadow-md pointer-events-none z-20">
          <div className="font-label text-[#E9CE8B] mb-0.5">{labels[hover]}</div>
          {series.map((s) => (
            <div key={s.name} className="flex items-center justify-between gap-3 tabular-nums">
              <span className="opacity-80">{s.name}:</span>
              <span className="font-semibold">
                {s.data[hover]}
                {unit}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Horizontal Bar List (crisp executive tracks) ── */
export function AppHorizontalBars({
  items,
  maxVal,
}: {
  items: { label: string; value: number; display: string; color: string }[];
  maxVal?: number;
}) {
  const max = maxVal ?? (Math.max(...items.map((i) => i.value)) || 1);
  return (
    <div className="flex flex-col gap-2 min-w-0">
      {items.map((item) => {
        const pct = Math.min(100, Math.max(item.value > 0 ? 3 : 0, (item.value / max) * 100));
        return (
          <div
            key={item.label}
            className="grid grid-cols-[minmax(76px,112px)_minmax(48px,1fr)_auto] items-center gap-2 min-w-0"
          >
            <span className="text-[10.5px] font-medium text-[#3C464E] leading-tight break-words" title={item.label}>
              {item.label}
            </span>
            <div className="h-3.5 rounded-sm bg-[#1E252B]/[0.06] overflow-hidden relative min-w-0">
              <div
                className="h-full rounded-r-sm transition-all duration-300"
                style={{
                  width: `${pct}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
            <span className="font-label text-[10px] font-semibold text-[#1E252B] tabular-nums text-right min-w-[48px] whitespace-nowrap">
              {item.display}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ── Stacked Vertical Bar Chart (strictly bounded plot track + separate X labels) ── */
export function AppStackedBars({
  labels,
  segments,
  maxVal,
  formatTop,
  height = 152,
  showLegend = true,
}: {
  labels: string[];
  segments: { name: string; color: string; values: number[] }[];
  maxVal?: number;
  formatTop?: (total: number) => string;
  height?: number;
  showLegend?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const totals = labels.map((_, i) => segments.reduce((acc, s) => acc + (s.values[i] ?? 0), 0));
  const rawMax = Math.max(...totals, 1);
  const max = maxVal ?? rawMax * 1.12;
  const plotHeight = Math.max(96, height - 22);

  return (
    <div className="flex flex-col w-full min-w-0">
      {showLegend && (
        <div className="flex flex-wrap items-center gap-3 mb-2">
          {segments.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#47525A]">
              <span className="w-2.5 h-2.5 rounded-[2px]" style={{ backgroundColor: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      )}

      {/* Plot container: top 20px reserved strictly for value labels, bottom edge is baseline */}
      <div className="relative w-full border-b border-[#1E252B]/15" style={{ height: plotHeight }}>
        <div className="pointer-events-none absolute inset-x-0 top-5 bottom-0">
          {[0.25, 0.5, 0.75, 1].map((frac) => (
            <div
              key={frac}
              className="absolute inset-x-0 border-t border-dashed border-[#1E252B]/[0.07]"
              style={{ bottom: `${frac * 100}%` }}
            />
          ))}
        </div>

        <div className="relative z-10 h-full flex items-end justify-between gap-1.5 px-1 pt-5">
          {labels.map((lbl, i) => {
            const total = totals[i];
            const barPct = Math.min(100, Math.max(total > 0 ? 4 : 0, (total / max) * 100));
            const isHov = hover === i;
            return (
              <div
                key={lbl}
                className="relative flex-1 h-full flex flex-col items-center justify-end min-w-0"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <span
                  className="pointer-events-none absolute font-label text-[8.5px] font-semibold text-[#1E252B] tabular-nums whitespace-nowrap leading-none pb-1"
                  style={{ bottom: `${barPct}%` }}
                >
                  {formatTop ? formatTop(total) : total.toLocaleString('es-AR')}
                </span>
                <div
                  className={`w-full max-w-[40px] flex flex-col-reverse gap-[1px] rounded-t-sm overflow-hidden transition-opacity duration-150 ${
                    hover !== null && !isHov ? 'opacity-50' : 'opacity-100'
                  }`}
                  style={{ height: `${barPct}%` }}
                >
                  {segments.map((seg) => {
                    const v = seg.values[i] ?? 0;
                    const pct = total > 0 ? (v / total) * 100 : 0;
                    if (pct <= 0) return null;
                    return (
                      <div
                        key={seg.name}
                        className="w-full"
                        style={{ height: `${pct}%`, backgroundColor: seg.color }}
                        title={`${lbl} · ${seg.name}: ${v.toLocaleString('es-AR')}`}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Separate X-axis label row strictly below the baseline */}
      <div className="flex items-start justify-between gap-1.5 px-1 pt-1.5">
        {labels.map((lbl, i) => (
          <span
            key={lbl}
            className={`flex-1 min-w-0 text-center font-label text-[8.5px] truncate ${
              hover === i ? 'text-[#1E252B] font-semibold' : 'text-[#5F6A72]'
            }`}
            title={lbl}
          >
            {lbl}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Segmented Toggle Button Bar ── */
export function AppToggleGroup<T extends string>({
  options,
  value,
  onChange,
  dark = true,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-0.5 p-0.5 rounded-lg bg-[#1E252B]/[0.06] border border-[#1E252B]/10">
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`px-2.5 py-1 rounded-md font-label text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              active
                ? dark
                  ? 'bg-[#212A31] text-white shadow-sm'
                  : 'bg-[#E9CE8B] text-[#1E252B] font-semibold shadow-sm'
                : 'text-[#4F5A62] hover:text-[#1E252B]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
