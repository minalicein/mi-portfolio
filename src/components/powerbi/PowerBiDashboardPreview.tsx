import { useEffect, useId, useMemo, useState, type ReactNode } from 'react';
import { BarChart3, FilterX, Maximize2, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  MULTAS_CHOFER,
  MULTAS_HORA,
  MULTAS_MES,
  MULTAS_OPERACION,
  MULTAS_RESOLUCION,
  MULTAS_TIPO,
  SINIESTROS_CHOFER,
  SINIESTROS_HORA,
  SINIESTROS_MES,
  SINIESTROS_OPERADORES,
  SINIESTROS_SITUACION,
  SINIESTROS_TIPO,
  type BarDatum,
  type PowerBiViewId,
} from '../../data/powerBiData';
import { InteractiveEnLocalizer } from '../../i18n/InteractiveEnLocalizer';
import { useLanguage } from '../../i18n/LanguageContext';

const PBI = {
  peakDark: '#312474',
  peakMid: '#4E419C',
  peakLight: '#7365CE',
  selectedDark: '#0F233D',
  selectedLight: '#1E4370',
  baseDark: '#8D9AC7',
  baseMid: '#AAB5D9',
  baseLight: '#D4DCF0',
  navy: '#0F233D',
  grid: '#DCE4EE',
  muted: '#526071',
  text: '#0F172A',
} as const;

type SiniestroFilterKey = 'mes' | 'hora' | 'tipo' | 'situacion' | 'operador' | 'chofer' | 'sif';
type MultaFilterKey = 'mes' | 'hora' | 'tipo' | 'operacion' | 'chofer' | 'resolucion';

type FilterState = Partial<Record<SiniestroFilterKey | MultaFilterKey, string>>;

// Deterministic share-preserving scaler so cross-filtered numbers remain coherent and sum cleanly.
function scaleSeries(
  rows: BarDatum[],
  ratio: number,
  selectedLabel?: string,
  exactPeak?: number
): BarDatum[] {
  if (ratio >= 0.999 && !selectedLabel) return rows;
  const maxVal = Math.max(...rows.map((r) => r.value), 1);
  return rows.map((r, idx) => {
    const jitter = 0.88 + ((idx * 37 + r.label.length * 13) % 25) / 100;
    const raw = r.value * ratio * jitter;
    const scaled =
      ratio < 0.999
        ? Math.max(r.value > 0 && ratio > 0.08 ? 1 : 0, Math.round(raw))
        : r.value;
    const finalVal = exactPeak !== undefined && selectedLabel === r.label ? exactPeak : scaled;
    return {
      ...r,
      value: finalVal,
      highlight: selectedLabel ? r.label === selectedLabel : finalVal > 0 && r.value === maxVal,
    };
  });
}

function ratioFromLabel(rows: BarDatum[], selected?: string): number {
  if (!selected) return 1;
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const match = rows.find((r) => r.label === selected);
  return match ? Math.max(0.08, match.value / total) : 1;
}

function PbiCard({
  title,
  children,
  className = '',
  subtitle,
  activeFilter,
  onClearFilter,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  subtitle?: string;
  activeFilter?: boolean;
  onClearFilter?: () => void;
}) {
  const { isEn } = useLanguage();
  return (
    <div
      className={`rounded-xl border bg-gradient-to-b from-white via-white to-[#F7F9FC] px-4 py-3.5 flex flex-col min-w-0 transition-all duration-200 ${
        activeFilter
          ? 'border-[#4E419C]/70 ring-1 ring-[#4E419C]/20 shadow-[0_2px_6px_rgba(78,65,156,0.12),0_12px_28px_-14px_rgba(78,65,156,0.32)]'
          : 'border-[#CBD6E2] shadow-[0_1px_2px_rgba(15,23,42,0.05),0_10px_24px_-14px_rgba(18,35,61,0.20),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-[#9EB0C5] hover:shadow-[0_2px_4px_rgba(15,23,42,0.06),0_14px_28px_-14px_rgba(18,35,61,0.26)]'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#E7EDF4] min-w-0">
        <div className="flex items-baseline gap-2 min-w-0">
          <h4 className="text-[11px] sm:text-xs font-bold text-[#0F172A] tracking-[-0.01em] truncate">
            {title}
          </h4>
          {subtitle && (
            <span className="text-[9.5px] font-medium text-[#64748B] whitespace-nowrap shrink-0 tabular-nums">
              {subtitle}
            </span>
          )}
        </div>
        {activeFilter && onClearFilter && (
          <button
            type="button"
            onClick={onClearFilter}
            className="inline-flex items-center gap-0.5 text-[9.5px] font-semibold text-[#4E419C] hover:text-[#312474] cursor-pointer whitespace-nowrap shrink-0"
            title={isEn ? 'Clear selection' : 'Quitar selección'}
          >
            <X className="w-3 h-3" aria-hidden="true" />
            <span>{isEn ? 'Clear' : 'Limpiar'}</span>
          </button>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col">{children}</div>
    </div>
  );
}

function PbiKpiCard({
  label,
  value,
  valueColor = PBI.peakMid,
  sub,
  delta,
}: {
  label: string;
  value: string;
  valueColor?: string;
  sub?: string;
  delta?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#CBD6E2] bg-gradient-to-b from-white via-white to-[#F3F6FB] px-3.5 py-3.5 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_20px_-12px_rgba(18,35,61,0.22),inset_0_1px_0_rgba(255,255,255,1)] flex flex-col items-center justify-center min-w-0 transition-transform duration-150 hover:-translate-y-[1px]">
      <div
        className="absolute inset-x-0 top-0 h-[2.5px] opacity-90"
        style={{
          background: `linear-gradient(90deg, transparent, ${valueColor}, transparent)`,
        }}
        aria-hidden="true"
      />
      <span
        className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight tabular-nums leading-tight transition-all duration-200"
        style={{ color: valueColor }}
      >
        {value}
      </span>
      <span className="text-[10px] sm:text-[10.5px] font-semibold text-[#475569] mt-1 leading-tight">
        {label}
      </span>
      {(sub || delta) && (
        <span className="text-[9.5px] text-[#64748B] mt-0.5 tabular-nums flex items-center gap-1">
          {sub && <span>{sub}</span>}
          {delta && <span className="font-semibold text-[#4E419C]">{delta}</span>}
        </span>
      )}
    </div>
  );
}

function PbiColumnChart({
  data,
  height = 190,
  yTicks = 4,
  xSuffix = '',
  selectedLabel,
  onSelect,
}: {
  data: BarDatum[];
  height?: number;
  yTicks?: number;
  xSuffix?: string;
  selectedLabel?: string;
  onSelect?: (label: string) => void;
}) {
  const { isEn } = useLanguage();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const gradId = useId();
  const W = 380;
  const H = height;
  const padL = 32;
  const padR = 12;
  const padT = 28;
  const padB = 30;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxV = Math.max(...data.map((d) => d.value), 1) * 1.24;
  const slotW = innerW / Math.max(data.length, 1);
  const barW = Math.min(50, Math.max(12, slotW * 0.68));
  const tiltX = data.some((d) => d.label.length > 5 && d.label.length * 5.6 > slotW - 2);
  const hasSelection = Boolean(selectedLabel);

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={`${gradId}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6ECF7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={`${gradId}-peak`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PBI.peakLight} />
            <stop offset="55%" stopColor={PBI.peakMid} />
            <stop offset="100%" stopColor={PBI.peakDark} />
          </linearGradient>
          <linearGradient id={`${gradId}-sel`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PBI.selectedLight} />
            <stop offset="100%" stopColor={PBI.selectedDark} />
          </linearGradient>
          <linearGradient id={`${gradId}-base`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PBI.baseDark} />
            <stop offset="55%" stopColor={PBI.baseMid} />
            <stop offset="100%" stopColor={PBI.baseLight} />
          </linearGradient>
          <filter id={`${gradId}-shadow`} x="-15%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="1.6" floodColor="#1E1B4B" floodOpacity="0.16" />
          </filter>
        </defs>

        <rect
          x={padL}
          y={padT}
          width={innerW}
          height={innerH}
          fill={`url(#${gradId}-bg)`}
          rx="5"
          stroke="#E7EDF4"
          strokeWidth="1"
        />

        {Array.from({ length: yTicks + 1 }).map((_, idx) => {
          const frac = idx / yTicks;
          const y = padT + innerH - frac * innerH;
          return (
            <g key={idx}>
              {idx > 0 && (
                <line
                  x1={padL}
                  x2={padL + innerW}
                  y1={y}
                  y2={y}
                  stroke={PBI.grid}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                />
              )}
              <text
                x={padL - 5}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fontWeight="500"
                fill={PBI.muted}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {Math.round(frac * maxV)}
              </text>
            </g>
          );
        })}

        {hoverIdx !== null && (
          <rect
            x={padL + hoverIdx * slotW + 2}
            y={padT}
            width={Math.max(0, slotW - 4)}
            height={innerH}
            rx="4"
            fill="#4E419C"
            fillOpacity="0.06"
          />
        )}

        {data.map((d, i) => {
          const cx = padL + i * slotW + slotW / 2;
          const rawBh = (d.value / maxV) * innerH;
          const drawBh = d.value > 0 ? Math.max(rawBh, 2.5) : 0;
          const bx = cx - barW / 2;
          const y = padT + innerH - drawBh;
          const r = Math.min(4, barW / 2, drawBh);
          const barPath =
            drawBh > 0
              ? `M ${bx} ${padT + innerH} L ${bx} ${y + r} Q ${bx} ${y} ${bx + r} ${y} L ${bx + barW - r} ${y} Q ${bx + barW} ${y} ${bx + barW} ${y + r} L ${bx + barW} ${padT + innerH} Z`
              : '';
          const active = hoverIdx === i;
          const isSelected = selectedLabel === d.label;
          const dimmed = (hasSelection && !isSelected) || (!hasSelection && hoverIdx !== null && !active);
          return (
            <g
              key={d.label}
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => onSelect?.(d.label)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`${d.label}${xSuffix}: ${d.value}`}
              aria-pressed={isSelected}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect?.(d.label);
                }
              }}
            >
              <rect x={padL + i * slotW} y={padT} width={slotW} height={innerH + 22} fill="transparent" />
              {drawBh > 0 && (
                <>
                  {/* Opaque white backing keeps dashed gridlines from bleeding through dimmed bars */}
                  <path d={barPath} fill="#FFFFFF" />
                  <path
                    d={barPath}
                    fill={
                      isSelected
                        ? `url(#${gradId}-sel)`
                        : d.highlight
                          ? `url(#${gradId}-peak)`
                          : `url(#${gradId}-base)`
                    }
                    filter={dimmed ? undefined : `url(#${gradId}-shadow)`}
                    opacity={dimmed ? 0.36 : 1}
                    stroke={isSelected ? '#0B192C' : undefined}
                    strokeWidth={isSelected ? 1.2 : undefined}
                    className="transition-all duration-200"
                  />
                  {drawBh > 6 && (
                    <line
                      x1={bx + 2.5}
                      x2={bx + barW - 2.5}
                      y1={y + 1.4}
                      y2={y + 1.4}
                      stroke="rgba(255,255,255,0.62)"
                      strokeWidth="1"
                      opacity={dimmed ? 0.25 : 1}
                    />
                  )}
                </>
              )}
              <text
                x={cx}
                y={y - 6}
                textAnchor="middle"
                fontSize={isSelected || active ? '10.6' : '10'}
                fontWeight="700"
                fill={isSelected ? PBI.selectedDark : d.highlight ? PBI.peakDark : PBI.text}
                opacity={dimmed ? 0.45 : 1}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {d.value}
              </text>
              <text
                x={tiltX ? cx + 2 : cx}
                y={tiltX ? H - 10 : H - 8}
                textAnchor={tiltX ? 'end' : 'middle'}
                fontSize={slotW < 28 ? '8.5' : '9.5'}
                fontWeight={isSelected || active ? '700' : '500'}
                fill={isSelected ? PBI.selectedDark : active ? PBI.text : PBI.muted}
                transform={tiltX ? `rotate(-24 ${cx + 2} ${H - 10})` : undefined}
              >
                {d.label}
                {xSuffix}
              </text>
            </g>
          );
        })}

        {/* Crisp baseline X-axis drawn on top so bar bottoms always terminate cleanly */}
        <line
          x1={padL}
          x2={padL + innerW}
          y1={padT + innerH}
          y2={padT + innerH}
          stroke="#CBD5E1"
          strokeWidth={1.3}
          className="pointer-events-none"
        />
      </svg>

      {hoverIdx !== null && (
        <div className="absolute top-0.5 right-2 pointer-events-none rounded-lg bg-[#0B192C]/95 backdrop-blur text-white px-2.5 py-1.5 text-[10px] shadow-lg border border-[#334E68] tabular-nums z-10">
          <div className="flex items-center gap-1.5">
            <span className="font-bold">
              {data[hoverIdx].label}
              {xSuffix}:
            </span>
            <span className="font-semibold text-[#C7D2FE]">
              {data[hoverIdx].value} {isEn ? 'records' : 'registros'}
            </span>
          </div>
          {onSelect && (
            <div className="text-[8.5px] text-slate-300 mt-0.5">
              {selectedLabel === data[hoverIdx].label
                ? isEn
                  ? 'Click to clear filter'
                  : 'Clic para quitar filtro'
                : isEn
                  ? 'Click to cross-filter'
                  : 'Clic para filtrar tablero'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PbiHorizontalBars({
  rows,
  labelWidth = 148,
  selectedLabel,
  onSelect,
}: {
  rows: BarDatum[];
  labelWidth?: number;
  selectedLabel?: string;
  onSelect?: (label: string) => void;
}) {
  const maxV = Math.max(...rows.map((r) => r.value), 1);
  const hasSelection = Boolean(selectedLabel);

  return (
    <div className="flex flex-col gap-1.5 w-full justify-center flex-1">
      {rows.map((r) => {
        const pct = Math.max(r.value > 0 ? 6 : 0, (r.value / maxV) * 100);
        const isSelected = selectedLabel === r.label;
        const dimmed = hasSelection && !isSelected;
        return (
          <button
            key={r.label}
            type="button"
            onClick={() => onSelect?.(r.label)}
            aria-pressed={isSelected}
            className={`grid items-center gap-2.5 text-[10px] sm:text-[10.5px] rounded-md px-1.5 py-1 -mx-1.5 text-left transition-all duration-150 cursor-pointer min-w-0 ${
              isSelected
                ? 'bg-[#EAE8F8] ring-1 ring-[#4E419C]/40'
                : dimmed
                  ? 'opacity-40 hover:opacity-80 hover:bg-[#F1F5F9]'
                  : 'hover:bg-[#EEF2F9]'
            }`}
            style={{ gridTemplateColumns: `minmax(84px, ${labelWidth}px) minmax(72px, 1fr)` }}
          >
            <span
              className={`text-right leading-tight break-words ${
                isSelected ? 'text-[#0F233D] font-bold' : 'text-[#334155] font-medium'
              }`}
              title={r.label}
            >
              {r.label}
            </span>
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex-1 h-[19px] bg-[#E8EDF5] rounded-full overflow-hidden shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)] flex items-center">
                <div
                  className="h-full rounded-full flex items-center justify-end pr-2 transition-all duration-200"
                  style={{
                    width: `${pct}%`,
                    background: isSelected
                      ? `linear-gradient(90deg, ${PBI.selectedDark}, ${PBI.selectedLight})`
                      : r.highlight
                        ? `linear-gradient(90deg, ${PBI.peakDark}, ${PBI.peakLight})`
                        : `linear-gradient(90deg, ${PBI.baseDark}, ${PBI.baseMid})`,
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35)',
                  }}
                >
                  {pct >= 20 && (
                    <span className="text-[9.5px] font-bold text-white tabular-nums leading-none">
                      {r.value}
                    </span>
                  )}
                </div>
              </div>
              {pct < 20 && (
                <span className="text-[9.5px] font-bold text-[#0F172A] tabular-nums w-6 text-right shrink-0">
                  {r.value}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

function PbiResolucionDonut({
  data,
  selectedLabel,
  onSelect,
}: {
  data: { label: string; value: number; pct: number; color: string }[];
  selectedLabel?: string;
  onSelect?: (label: string) => void;
}) {
  const { isEn } = useLanguage();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const gradId = useId();
  const size = 136;
  const strokeWidth = 26;
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const cx = size / 2;
  const cy = size / 2;

  const totalVal = data.reduce((s, d) => s + d.value, 0) || 1;
  let acc = 0;
  const segs = data.map((s, idx) => {
    const frac = s.value / totalVal;
    const len = frac * c;
    const offset = -acc * c;
    acc += frac;
    return { ...s, len, offset, idx, pctCalc: frac * 100 };
  });

  const active =
    hoverIdx !== null
      ? segs[hoverIdx]
      : selectedLabel
        ? segs.find((s) => s.label === selectedLabel) ?? segs[0]
        : segs[0];

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 py-1 flex-1 min-w-0">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
          <defs>
            <filter id={`${gradId}-d`} x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#1E1B4B" floodOpacity="0.18" />
            </filter>
          </defs>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E2E8F0" strokeWidth={strokeWidth} />
          <g filter={`url(#${gradId}-d)`}>
            {segs.map((seg) => {
              const isSelected = selectedLabel === seg.label;
              const dimmed = Boolean(selectedLabel) && !isSelected;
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
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-2">
          <span className="text-xs font-bold tabular-nums text-[#0F172A]">
            {isEn
              ? `${active.pctCalc.toFixed(1)}%`
              : `${active.pctCalc.toFixed(1).replace('.', ',')}%`}
          </span>
          <span className="text-[8.5px] font-medium text-[#64748B] max-w-[68px] leading-tight break-words">
            {active.value} {isEn ? 'cases' : 'casos'}
          </span>
        </div>
      </div>

      <ul className="flex flex-col gap-2 text-[11px] min-w-[146px]">
        {segs.map((s, i) => {
          const isSelected = selectedLabel === s.label;
          const dimmed = Boolean(selectedLabel) && !isSelected;
          return (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => onSelect?.(s.label)}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
                aria-pressed={isSelected}
                className={`w-full flex flex-col gap-1 rounded-md px-2 py-1.5 cursor-pointer transition-all text-left ${
                  isSelected
                    ? 'bg-[#EAE8F8] ring-1 ring-[#4E419C]/40'
                    : hoverIdx === i
                      ? 'bg-[#EEF2F9]'
                      : dimmed
                        ? 'opacity-45 hover:opacity-85'
                        : 'hover:bg-[#F1F5F9]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[#334155] font-medium leading-tight">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: s.color }}
                    />
                    {s.label}
                  </span>
                  <span className="font-bold tabular-nums text-[#0F172A]">{s.value}</span>
                </div>
                <div className="h-[3.5px] w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{ width: `${s.pctCalc}%`, backgroundColor: s.color }}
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

const FILTER_LABELS: Record<string, { es: string; en: string }> = {
  mes: { es: 'Mes', en: 'Month' },
  hora: { es: 'Hora', en: 'Hour' },
  tipo: { es: 'Tipo', en: 'Type' },
  situacion: { es: 'Maniobra', en: 'Situation' },
  operador: { es: 'Operador', en: 'Operator' },
  operacion: { es: 'Operación', en: 'Operation' },
  chofer: { es: 'Chofer', en: 'Driver' },
  resolucion: { es: 'Resolución', en: 'Resolution' },
  sif: { es: 'Con SIF', en: 'With SIF' },
};

export function PowerBiDashboardPreview({
  initialView = 'siniestros',
}: {
  initialView?: PowerBiViewId;
}) {
  const { t, isEn } = useLanguage();
  const [view, setView] = useState<PowerBiViewId>(initialView);
  const [period, setPeriod] = useState<'todos' | 'Q1' | 'Q2'>('todos');
  const [filters, setFilters] = useState<FilterState>({});
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    setView(initialView);
    setPeriod('todos');
    setFilters({});
  }, [initialView]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [fullscreen]);

  const toggleFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => {
      if (prev[key] === value) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: value };
    });
  };

  const resetAll = () => {
    setPeriod('todos');
    setFilters({});
  };

  const isSin = view === 'siniestros';
  const activeEntries = Object.entries(filters).filter(([, v]) => Boolean(v)) as [string, string][];
  const hasAnyFilter = period !== 'todos' || activeEntries.length > 0;

  // --- Computed cross-filtered Siniestros model ---
  const sinModel = useMemo(() => {
    const baseMes =
      period === 'todos' ? SINIESTROS_MES : SINIESTROS_MES.filter((d) => d.quarter === period);
    const periodRatio =
      baseMes.reduce((s, d) => s + d.value, 0) /
      SINIESTROS_MES.reduce((s, d) => s + d.value, 0);

    let crossRatio = 1;
    if (filters.hora) crossRatio *= ratioFromLabel(SINIESTROS_HORA, filters.hora);
    if (filters.tipo) crossRatio *= ratioFromLabel(SINIESTROS_TIPO, filters.tipo);
    if (filters.situacion) crossRatio *= ratioFromLabel(SINIESTROS_SITUACION, filters.situacion);
    if (filters.operador) crossRatio *= ratioFromLabel(SINIESTROS_OPERADORES, filters.operador);
    if (filters.chofer) crossRatio *= ratioFromLabel(SINIESTROS_CHOFER, filters.chofer);
    if (filters.sif === 'SI') crossRatio *= 1 / 74;
    if (filters.sif === 'NO') crossRatio *= 73 / 74;

    const totalRatio = periodRatio * crossRatio;
    const mesRatio = crossRatio; // Month chart already sliced by quarter
    const withMes = filters.mes ? totalRatio * ratioFromLabel(SINIESTROS_MES, filters.mes) : totalRatio;

    const mes = scaleSeries(baseMes, mesRatio, filters.mes);
    const hora = scaleSeries(SINIESTROS_HORA, filters.hora ? periodRatio : withMes, filters.hora);
    const tipo = scaleSeries(SINIESTROS_TIPO, filters.tipo ? periodRatio : withMes, filters.tipo);
    const situacion = scaleSeries(
      SINIESTROS_SITUACION,
      filters.situacion ? periodRatio : withMes,
      filters.situacion
    );
    const operadores = scaleSeries(
      SINIESTROS_OPERADORES,
      filters.operador ? periodRatio : withMes,
      filters.operador
    );
    const chofer = scaleSeries(
      SINIESTROS_CHOFER,
      filters.chofer ? periodRatio : withMes,
      filters.chofer
    );

    const exactTotal = !hasAnyFilter
      ? 74
      : filters.sif === 'SI'
        ? 1
        : Math.max(1, Math.round(74 * withMes));
    const sifSi = filters.sif === 'NO' ? 0 : exactTotal >= 35 || filters.sif === 'SI' ? 1 : 0;
    const sifNo = Math.max(0, exactTotal - sifSi);

    return { mes, hora, tipo, situacion, operadores, chofer, total: exactTotal, sifSi, sifNo };
  }, [period, filters, hasAnyFilter]);

  // --- Computed cross-filtered Multas model ---
  const mulModel = useMemo(() => {
    const baseMes =
      period === 'todos' ? MULTAS_MES : MULTAS_MES.filter((d) => d.quarter === period);
    const periodRatio =
      baseMes.reduce((s, d) => s + d.value, 0) / MULTAS_MES.reduce((s, d) => s + d.value, 0);

    let crossRatio = 1;
    if (filters.hora) crossRatio *= ratioFromLabel(MULTAS_HORA, filters.hora);
    if (filters.tipo) crossRatio *= ratioFromLabel(MULTAS_TIPO, filters.tipo);
    if (filters.operacion) crossRatio *= ratioFromLabel(MULTAS_OPERACION, filters.operacion);
    if (filters.chofer) crossRatio *= ratioFromLabel(MULTAS_CHOFER, filters.chofer);
    if (filters.resolucion) {
      const totalRes = MULTAS_RESOLUCION.reduce((s, r) => s + r.value, 0) || 1;
      const match = MULTAS_RESOLUCION.find((r) => r.label === filters.resolucion);
      if (match) crossRatio *= match.value / totalRes;
    }

    const totalRatio = periodRatio * crossRatio;
    const withMes = filters.mes ? totalRatio * ratioFromLabel(MULTAS_MES, filters.mes) : totalRatio;

    const mes = scaleSeries(baseMes, crossRatio, filters.mes);
    const hora = scaleSeries(MULTAS_HORA, filters.hora ? periodRatio : withMes, filters.hora);
    const tipo = scaleSeries(MULTAS_TIPO, filters.tipo ? periodRatio : withMes, filters.tipo);
    const operacion = scaleSeries(
      MULTAS_OPERACION,
      filters.operacion ? periodRatio : withMes,
      filters.operacion
    );
    const chofer = scaleSeries(
      MULTAS_CHOFER,
      filters.chofer ? periodRatio : withMes,
      filters.chofer
    );

    const exactTotal = !hasAnyFilter ? 51 : Math.max(1, Math.round(51 * withMes));
    const resScale = filters.resolucion ? periodRatio : withMes;
    const resolucion = MULTAS_RESOLUCION.map((r) => {
      const val =
        !hasAnyFilter ? r.value : Math.max(r.label === filters.resolucion ? 1 : 0, Math.round(r.value * resScale));
      return { ...r, value: val };
    });
    const resTotal = resolucion.reduce((s, r) => s + r.value, 0);

    const voluntaryM = !hasAnyFilter ? 4.98 : Math.max(0.18, Number((4.98 * withMes).toFixed(2)));
    const nominalM = !hasAnyFilter ? 10.54 : Math.max(0.38, Number((10.54 * withMes).toFixed(2)));

    return {
      mes,
      hora,
      tipo,
      operacion,
      chofer,
      resolucion,
      resTotal,
      total: exactTotal,
      voluntaryM,
      nominalM,
    };
  }, [period, filters, hasAnyFilter]);

  const fmtM = (val: number) =>
    isEn ? `$${val.toFixed(2)}M` : `$${val.toFixed(2).replace('.', ',')} mill.`;

  const reportContent = (isModal: boolean) => (
    <div
      className={`rounded-xl overflow-hidden border border-[#B9C7D8] bg-[#E8EEF5] text-[#0F172A] shadow-[0_18px_44px_-18px_rgba(11,25,44,0.34)] flex flex-col ${
        isModal ? 'w-full max-w-[1380px] max-h-[94vh]' : 'w-full'
      }`}
    >
      {/* Executive Midnight Header */}
      <div
        className="text-white px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0 border-b border-[#6B5EC2]/50"
        style={{
          background:
            'radial-gradient(circle at 86% 20%, rgba(107,94,194,0.36), transparent 46%), radial-gradient(circle at 12% 110%, rgba(56,105,163,0.24), transparent 46%), linear-gradient(135deg, #0B1424 0%, #14223B 55%, #1E2E52 100%)',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5 text-[#C7D2FE]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="font-headline font-bold text-lg sm:text-[20px] leading-tight tracking-tight truncate text-white">
              {isSin ? 'Analítica de Siniestros de Flota' : 'Analítica de Multas e Infracciones'}
            </h3>
            <p className="text-[11px] sm:text-xs text-[#CBD5E1] leading-snug truncate">
              {isSin
                ? 'Distribución mensual, franja horaria, tipo de siniestro, maniobra, operador y chofer · Power BI'
                : 'Infracciones por mes y hora, resolución operativa, pago voluntario y descuento a chofer · Power BI'}
            </p>
          </div>
        </div>

        {/* Slicers */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-md border border-white/20 bg-white/10 p-0.5"
            role="group"
            aria-label="Filtrar trimestre"
          >
            {(
              [
                ['todos', isEn ? 'Jan–Jun' : 'Ene–Jun'],
                ['Q1', 'Q1'],
                ['Q2', 'Q2'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setPeriod(k)}
                className={`px-2.5 py-1 rounded text-[10.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  period === k ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-200 hover:text-white'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <select
            aria-label={isSin ? (isEn ? 'Filter operator' : 'Filtrar operador') : (isEn ? 'Filter operation' : 'Filtrar operación')}
            value={isSin ? filters.operador ?? '' : filters.operacion ?? ''}
            onChange={(e) => {
              const val = e.target.value;
              const k = isSin ? 'operador' : 'operacion';
              setFilters((prev) => {
                const next = { ...prev };
                if (!val) delete next[k];
                else next[k] = val;
                return next;
              });
            }}
            className="rounded-md bg-white/95 text-[#0F172A] text-[10.5px] font-semibold px-2.5 py-1 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
          >
            <option value="">{isSin ? (isEn ? 'Operator: All' : 'Operador: Todos') : (isEn ? 'Operation: All' : 'Operación: Todas')}</option>
            {(isSin ? SINIESTROS_OPERADORES : MULTAS_OPERACION).map((o) => (
              <option key={o.label} value={o.label}>
                {o.label}
              </option>
            ))}
          </select>

          {!isSin && (
            <select
              aria-label={isEn ? 'Filter resolution' : 'Filtrar resolución'}
              value={filters.resolucion ?? ''}
              onChange={(e) => {
                const val = e.target.value;
                setFilters((prev) => {
                  const next = { ...prev };
                  if (!val) delete next.resolucion;
                  else next.resolucion = val;
                  return next;
                });
              }}
              className="rounded-md bg-white/95 text-[#0F172A] text-[10.5px] font-semibold px-2.5 py-1 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
            >
              <option value="">{isEn ? 'Resolution: All' : 'Resolución: Todas'}</option>
              {MULTAS_RESOLUCION.map((r) => (
                <option key={r.label} value={r.label}>
                  {r.label}
                </option>
              ))}
            </select>
          )}

          {hasAnyFilter && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 rounded-md bg-white/15 hover:bg-white/25 border border-white/25 text-white text-[10.5px] font-semibold px-2.5 py-1 cursor-pointer transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>{isEn ? 'Reset' : 'Limpiar'}</span>
            </button>
          )}

          {isModal && (
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Cerrar pantalla completa"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Live Cross-Filter Strip */}
      <div className="bg-[#F4F7FC] border-b border-[#D5DFEB] px-4 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <span className="inline-flex items-center gap-1 font-semibold text-[#334155] mr-1">
            <SlidersHorizontal className="w-3 h-3 text-[#4E419C]" aria-hidden="true" />
            {hasAnyFilter
              ? isEn
                ? 'Active filters:'
                : 'Filtros activos:'
              : isEn
                ? 'Cross-filter tip:'
                : 'Filtro cruzado:'}
          </span>
          {!hasAnyFilter && (
            <span className="text-[#526071]">
              {isEn
                ? 'Click any bar, category, driver, or donut slice to dynamically filter all visuals.'
                : 'Hacé clic en cualquier barra, categoría, chofer o sector de dona para filtrar todo el tablero.'}
            </span>
          )}
          {period !== 'todos' && (
            <button
              type="button"
              onClick={() => setPeriod('todos')}
              className="inline-flex items-center gap-1 rounded-md bg-[#EAE8F8] text-[#312474] border border-[#4E419C]/30 px-2 py-0.5 font-semibold cursor-pointer hover:bg-[#DDD9F5]"
            >
              <span>{isEn ? 'Quarter:' : 'Trimestre:'} {period}</span>
              <X className="w-2.5 h-2.5" aria-hidden="true" />
            </button>
          )}
          {activeEntries.map(([k, v]) => (
            <button
              key={k}
              type="button"
              onClick={() => toggleFilter(k as keyof FilterState, v)}
              className="inline-flex items-center gap-1 rounded-md bg-[#EAE8F8] text-[#312474] border border-[#4E419C]/30 px-2 py-0.5 font-semibold cursor-pointer hover:bg-[#DDD9F5]"
            >
              <span>
                {(FILTER_LABELS[k]?.[isEn ? 'en' : 'es'] ?? k)}: {k === 'hora' ? `${v}h` : v}
              </span>
              <X className="w-2.5 h-2.5" aria-hidden="true" />
            </button>
          ))}
        </div>
        {hasAnyFilter && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-[#4E419C] hover:text-[#312474] font-semibold cursor-pointer whitespace-nowrap"
          >
            <FilterX className="w-3 h-3" aria-hidden="true" />
            <span>{isEn ? 'Clear all' : 'Limpiar todo'}</span>
          </button>
        )}
      </div>

      {/* Dimensional Canvas */}
      <div
        className={`p-3.5 sm:p-4 lg:p-5 ${isModal ? 'overflow-y-auto flex-1' : ''}`}
        style={{
          backgroundColor: '#E8EEF5',
          backgroundImage:
            'radial-gradient(circle at 12% 10%, rgba(255,255,255,0.90) 0%, transparent 40%), radial-gradient(circle at 90% 10%, rgba(107,94,194,0.12) 0%, transparent 40%), radial-gradient(circle at 80% 90%, rgba(18,48,82,0.10) 0%, transparent 44%), radial-gradient(rgba(18,48,82,0.07) 1px, transparent 1px), linear-gradient(180deg, #EBF0F7 0%, #E1E8F1 100%)',
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 20px 20px, 100% 100%',
        }}
      >
        {isSin ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
            {/* Left Main Grid (9 cols) */}
            <div className="lg:col-span-9 flex flex-col gap-3 min-w-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <PbiCard
                  title="Siniestros por Mes"
                  subtitle={
                    hasAnyFilter
                      ? `${sinModel.total} ${isEn ? 'filtered' : 'filtrados'}`
                      : isEn
                        ? 'Peak: March (19)'
                        : 'Pico: Marzo (19)'
                  }
                  activeFilter={Boolean(filters.mes)}
                  onClearFilter={() => filters.mes && toggleFilter('mes', filters.mes)}
                >
                  <PbiColumnChart
                    data={sinModel.mes}
                    height={190}
                    yTicks={4}
                    selectedLabel={filters.mes}
                    onSelect={(lbl) => toggleFilter('mes', lbl)}
                  />
                </PbiCard>

                <PbiCard
                  title="Siniestros por Hora"
                  subtitle={isEn ? 'Peak window: 9–10 AM' : 'Franja crítica: 9–10 hs'}
                  activeFilter={Boolean(filters.hora)}
                  onClearFilter={() => filters.hora && toggleFilter('hora', filters.hora)}
                >
                  <PbiColumnChart
                    data={sinModel.hora}
                    height={190}
                    yTicks={3}
                    xSuffix="h"
                    selectedLabel={filters.hora}
                    onSelect={(lbl) => toggleFilter('hora', lbl)}
                  />
                </PbiCard>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <PbiCard
                  title="Tipo de Siniestro"
                  activeFilter={Boolean(filters.tipo)}
                  onClearFilter={() => filters.tipo && toggleFilter('tipo', filters.tipo)}
                >
                  <PbiHorizontalBars
                    rows={sinModel.tipo}
                    labelWidth={138}
                    selectedLabel={filters.tipo}
                    onSelect={(lbl) => toggleFilter('tipo', lbl)}
                  />
                </PbiCard>

                <PbiCard
                  title="Situación por Siniestro"
                  activeFilter={Boolean(filters.situacion)}
                  onClearFilter={() =>
                    filters.situacion && toggleFilter('situacion', filters.situacion)
                  }
                >
                  <PbiHorizontalBars
                    rows={sinModel.situacion}
                    labelWidth={154}
                    selectedLabel={filters.situacion}
                    onSelect={(lbl) => toggleFilter('situacion', lbl)}
                  />
                </PbiCard>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <PbiCard
                  title="Operadores por Siniestro"
                  activeFilter={Boolean(filters.operador)}
                  onClearFilter={() =>
                    filters.operador && toggleFilter('operador', filters.operador)
                  }
                >
                  <PbiHorizontalBars
                    rows={sinModel.operadores}
                    labelWidth={92}
                    selectedLabel={filters.operador}
                    onSelect={(lbl) => toggleFilter('operador', lbl)}
                  />
                </PbiCard>

                <PbiCard
                  title="Siniestros por Chofer"
                  activeFilter={Boolean(filters.chofer)}
                  onClearFilter={() => filters.chofer && toggleFilter('chofer', filters.chofer)}
                >
                  <PbiHorizontalBars
                    rows={sinModel.chofer}
                    labelWidth={112}
                    selectedLabel={filters.chofer}
                    onSelect={(lbl) => toggleFilter('chofer', lbl)}
                  />
                </PbiCard>
              </div>
            </div>

            {/* Right KPI Rail (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <PbiKpiCard
                value={String(sinModel.total)}
                label="Siniestros Totales"
                sub={hasAnyFilter ? (isEn ? 'Filtered subset' : 'Vista filtrada') : (isEn ? 'Jan–Jun total' : 'Acumulado Ene–Jun')}
                delta={hasAnyFilter ? `${Math.round((sinModel.total / 74) * 100)}%` : undefined}
              />
              <PbiKpiCard
                value={filters.operador ? filters.operador.toUpperCase() : 'PROPIO'}
                label={filters.operador ? (isEn ? 'Selected Operator' : 'Operador Filtrado') : 'Tipo de Chofer'}
                valueColor="#123052"
                sub={filters.operador ? (isEn ? 'Active slice' : 'Segmento activo') : 'Predominio en flota'}
              />
              <PbiKpiCard
                value="NSQ284"
                label="Dominio con más siniestros"
                valueColor="#B42318"
                sub="Prioridad de seguimiento"
              />
              <PbiCard
                title="Siniestros con SIF"
                className="flex-1"
                activeFilter={Boolean(filters.sif)}
                onClearFilter={() => filters.sif && toggleFilter('sif', filters.sif)}
              >
                <div className="grid grid-cols-2 gap-2 my-auto">
                  <button
                    type="button"
                    onClick={() => toggleFilter('sif', 'NO')}
                    aria-pressed={filters.sif === 'NO'}
                    className={`rounded-lg border overflow-hidden text-center cursor-pointer transition-all ${
                      filters.sif === 'NO'
                        ? 'border-[#0F233D] ring-2 ring-[#0F233D]/25'
                        : filters.sif === 'SI'
                          ? 'opacity-45 border-[#CBD6E2]'
                          : 'border-[#CBD6E2] hover:border-[#64748B]'
                    } bg-[#F1F5F9]`}
                  >
                    <div className="bg-[#DCE4EE] text-[10px] font-bold text-[#334155] py-1">NO</div>
                    <div className="text-2xl font-bold text-[#0F172A] py-3 tabular-nums">
                      {sinModel.sifNo}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFilter('sif', 'SI')}
                    aria-pressed={filters.sif === 'SI'}
                    className={`rounded-lg border overflow-hidden text-center cursor-pointer transition-all ${
                      filters.sif === 'SI'
                        ? 'border-[#991B1B] ring-2 ring-[#B42318]/30'
                        : filters.sif === 'NO'
                          ? 'opacity-45 border-[#F2C9C5]'
                          : 'border-[#F2C9C5] hover:border-[#B42318]'
                    } bg-[#FEF3F2]`}
                  >
                    <div className="bg-[#F9D7D3] text-[10px] font-bold text-[#991B1B] py-1">SI</div>
                    <div className="text-2xl font-bold text-[#B42318] py-3 tabular-nums">
                      {sinModel.sifSi}
                    </div>
                  </button>
                </div>
              </PbiCard>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {/* Top row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
              <PbiCard
                title="Multas por Mes"
                subtitle={
                  hasAnyFilter
                    ? `${mulModel.total} ${isEn ? 'filtered' : 'filtradas'}`
                    : isEn
                      ? 'Peak: April (16)'
                      : 'Pico: Abril (16)'
                }
                activeFilter={Boolean(filters.mes)}
                onClearFilter={() => filters.mes && toggleFilter('mes', filters.mes)}
                className="lg:col-span-7"
              >
                <PbiColumnChart
                  data={mulModel.mes}
                  height={208}
                  yTicks={3}
                  selectedLabel={filters.mes}
                  onSelect={(lbl) => toggleFilter('mes', lbl)}
                />
              </PbiCard>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <PbiCard
                  title="Resolución"
                  subtitle={`${isEn ? 'Classified:' : 'Clasificadas:'} ${mulModel.resTotal}`}
                  activeFilter={Boolean(filters.resolucion)}
                  onClearFilter={() =>
                    filters.resolucion && toggleFilter('resolucion', filters.resolucion)
                  }
                >
                  <PbiResolucionDonut
                    data={mulModel.resolucion}
                    selectedLabel={filters.resolucion}
                    onSelect={(lbl) => toggleFilter('resolucion', lbl)}
                  />
                </PbiCard>

                <div className="grid grid-cols-2 gap-3 flex-1">
                  <PbiKpiCard
                    value={fmtM(mulModel.voluntaryM)}
                    label="Total Pago Voluntario"
                    valueColor="#166534"
                    sub={hasAnyFilter ? (isEn ? 'Estimated share' : 'Estimado filtrado') : 'Ahorro por pronto pago'}
                  />
                  <PbiKpiCard
                    value={fmtM(mulModel.nominalM)}
                    label="Monto Total"
                    valueColor={PBI.peakDark}
                    sub={hasAnyFilter ? `${Math.round((mulModel.nominalM / 10.54) * 100)}%` : 'Nominal acumulado'}
                  />
                </div>
              </div>
            </div>

            {/* Middle row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
              <PbiCard
                title="Infracciones por Hora"
                subtitle={isEn ? 'Peak hour: 8 AM (12)' : 'Franja pico: 8 hs (12)'}
                activeFilter={Boolean(filters.hora)}
                onClearFilter={() => filters.hora && toggleFilter('hora', filters.hora)}
                className="lg:col-span-6"
              >
                <PbiColumnChart
                  data={mulModel.hora}
                  height={194}
                  yTicks={3}
                  xSuffix="h"
                  selectedLabel={filters.hora}
                  onSelect={(lbl) => toggleFilter('hora', lbl)}
                />
              </PbiCard>

              <PbiCard
                title="Tipo de Infracción"
                activeFilter={Boolean(filters.tipo)}
                onClearFilter={() => filters.tipo && toggleFilter('tipo', filters.tipo)}
                className="lg:col-span-6"
              >
                <div className="flex flex-col sm:flex-row gap-3 flex-1 items-stretch">
                  <div className="flex-1 min-w-0 flex">
                    <PbiHorizontalBars
                      rows={mulModel.tipo}
                      labelWidth={150}
                      selectedLabel={filters.tipo}
                      onSelect={(lbl) => toggleFilter('tipo', lbl)}
                    />
                  </div>
                  <div className="sm:w-28 shrink-0 flex flex-col justify-center">
                    <PbiKpiCard
                      value={String(mulModel.total)}
                      label="Multas Totales"
                      sub={hasAnyFilter ? (isEn ? 'Filtered' : 'Filtradas') : 'Ene–Jun 2026'}
                    />
                  </div>
                </div>
              </PbiCard>
            </div>

            {/* Bottom row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <PbiCard
                title="Operación por Infracción"
                activeFilter={Boolean(filters.operacion)}
                onClearFilter={() =>
                  filters.operacion && toggleFilter('operacion', filters.operacion)
                }
              >
                <PbiHorizontalBars
                  rows={mulModel.operacion}
                  labelWidth={96}
                  selectedLabel={filters.operacion}
                  onSelect={(lbl) => toggleFilter('operacion', lbl)}
                />
              </PbiCard>

              <PbiCard
                title="Multas por Chofer"
                activeFilter={Boolean(filters.chofer)}
                onClearFilter={() => filters.chofer && toggleFilter('chofer', filters.chofer)}
              >
                <PbiHorizontalBars
                  rows={mulModel.chofer}
                  labelWidth={112}
                  selectedLabel={filters.chofer}
                  onSelect={(lbl) => toggleFilter('chofer', lbl)}
                />
              </PbiCard>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-[#DCE4EE] via-[#E5ECF4] to-[#DCE4EE] border-t border-[#C4D0DF] px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#334155] shrink-0">
        <p className="leading-snug max-w-3xl">
          <strong className="font-bold text-[#0F172A]">Lectura rápida: </strong>
          {isSin
            ? 'Marzo concentra el pico mensual (19) y la franja 9–10 hs agrupa 29 siniestros; la mayoría corresponde a choques de responsabilidad propia en maniobras de estacionamiento o salida.'
            : 'Abril marca el máximo de infracciones (16) con foco a las 8 hs; el 63,83 % se gestiona con descuento a chofer y la infracción principal es invasión de carril o senda peatonal.'}
        </p>
        <span className="text-[10px] font-medium text-[#475569] whitespace-nowrap tabular-nums">
          Power BI · {isSin ? `Siniestros (${sinModel.total})` : `Multas (${mulModel.total})`} · 2026
        </span>
      </div>
    </div>
  );

  const renderNavBar = (inModal: boolean) => (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Vistas Power BI">
        <button
          type="button"
          onClick={() => {
            setView('siniestros');
            resetAll();
          }}
          className={`px-3 py-1.5 rounded-lg font-label text-xs transition-all cursor-pointer whitespace-nowrap border ${
            isSin
              ? 'bg-[#14223B] dark:bg-sky-400 text-white dark:text-slate-950 border-[#14223B] dark:border-sky-300 font-medium shadow-sm'
              : inModal
                ? 'bg-white text-slate-600 border-[#CBD5E1] hover:text-slate-900 hover:border-[#14223B]'
                : 'bg-white/75 dark:bg-white/5 text-on-surface-variant dark:text-slate-300 border-outline-variant/80 dark:border-white/12 hover:text-on-surface dark:hover:text-white hover:border-[#14223B] dark:hover:border-white/30'
          }`}
        >
          {t('1. Siniestros (74)', '1. Incidents (74)')}
        </button>
        <button
          type="button"
          onClick={() => {
            setView('multas');
            resetAll();
          }}
          className={`px-3 py-1.5 rounded-lg font-label text-xs transition-all cursor-pointer whitespace-nowrap border ${
            !isSin
              ? 'bg-[#14223B] dark:bg-sky-400 text-white dark:text-slate-950 border-[#14223B] dark:border-sky-300 font-medium shadow-sm'
              : inModal
                ? 'bg-white text-slate-600 border-[#CBD5E1] hover:text-slate-900 hover:border-[#14223B]'
                : 'bg-white/75 dark:bg-white/5 text-on-surface-variant dark:text-slate-300 border-outline-variant/80 dark:border-white/12 hover:text-on-surface dark:hover:text-white hover:border-[#14223B] dark:hover:border-white/30'
          }`}
        >
          {t('2. Multas (51)', '2. Fines (51)')}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setFullscreen(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14223B] dark:bg-sky-500 text-white dark:text-slate-950 hover:bg-[#1E2E52] dark:hover:bg-sky-400 text-xs font-label font-medium transition-colors cursor-pointer whitespace-nowrap shadow-sm shrink-0"
      >
        <Maximize2 className="w-3 h-3" aria-hidden="true" />
        <span>{t('Pantalla completa', 'Fullscreen')}</span>
      </button>
    </div>
  );

  return (
    <div className="w-full">
      {renderNavBar(false)}
      <InteractiveEnLocalizer>
        <div className="preview-light-frame text-on-surface">{reportContent(false)}</div>
      </InteractiveEnLocalizer>
      <div className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-on-surface-variant dark:text-slate-400">
        <span>
          {t(
            'Vista interactiva tipo Power BI · clic en barras, categorías o dona para aplicar filtro cruzado.',
            'Interactive Power BI-style view · click bars, categories, or donut slices to cross-filter.'
          )}
        </span>
        <span className="font-label text-primary dark:text-sky-300">
          {isSin
            ? t('Tablero: Siniestros de Flota', 'Board: Fleet Incidents')
            : t('Tablero: Multas e Infracciones', 'Board: Traffic Fines')}
        </span>
      </div>

      {/* Separate concise explanation block outside the dashboard frame */}
      <div className="mt-5 border-t border-slate-900/10 dark:border-white/10 pt-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-headline font-bold text-base text-on-surface dark:text-white">
            {t(
              'Impacto y foco analítico de cada tablero',
              'Impact and analytical focus of each dashboard'
            )}
          </h4>
          <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
            Power BI · DAX · Excel
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <article
            className={`p-4 flex flex-col justify-between gap-3 transition-colors ${
              isSin
                ? 'rounded-xl border border-primary/50 dark:border-sky-300/45 bg-white/85 dark:bg-sky-400/15 shadow-sm'
                : 'glass-subcard'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-start justify-between gap-2">
                <h5 className="font-label text-xs font-semibold text-primary dark:text-sky-300">
                  {t('Siniestralidad y Seguridad Vial', 'Incidents & Road Safety')}
                </h5>
                {!isSin && (
                  <button
                    type="button"
                    onClick={() => {
                      setView('siniestros');
                      resetAll();
                    }}
                    className="font-label text-[11px] text-primary dark:text-sky-300 hover:underline cursor-pointer shrink-0"
                  >
                    {t('Ver vista', 'Open view')}
                  </button>
                )}
              </div>
              <p className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                {t(
                  'Identifica patrones de riesgo para priorizar capacitaciones y prevención: cruza estacionalidad mensual, franjas horarias críticas, responsabilidad, tipo de maniobra, operador, unidad y conductor.',
                  'Identifies risk patterns to prioritize training and prevention: combines monthly seasonality, peak risk hours, liability, maneuver type, operator, vehicle, and driver.'
                )}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-900/10 dark:border-white/10 font-label text-[11px] text-on-surface-variant dark:text-slate-400">
              <span>{t('Prevención de riesgo', 'Risk prevention')}</span>
              <span className="tabular-nums">{t('74 siniestros', '74 incidents')}</span>
            </div>
          </article>

          <article
            className={`p-4 flex flex-col justify-between gap-3 transition-colors ${
              !isSin
                ? 'rounded-xl border border-primary/50 dark:border-sky-300/45 bg-white/85 dark:bg-sky-400/15 shadow-sm'
                : 'glass-subcard'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-start justify-between gap-2">
                <h5 className="font-label text-xs font-semibold text-primary dark:text-sky-300">
                  {t('Infracciones y Costos de Tránsito', 'Traffic Fines & Costs')}
                </h5>
                {isSin && (
                  <button
                    type="button"
                    onClick={() => {
                      setView('multas');
                      resetAll();
                    }}
                    className="font-label text-[11px] text-primary dark:text-sky-300 hover:underline cursor-pointer shrink-0"
                  >
                    {t('Ver vista', 'Open view')}
                  </button>
                )}
              </div>
              <p className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                {t(
                  'Cuantifica el impacto económico comparando el monto nominal acumulado frente al ahorro por pago voluntario, y detecta qué infracciones, horarios, operaciones y conductores concentran la mayor recurrencia.',
                  'Quantifies financial impact by comparing cumulative nominal fines against early-payment discounts, and highlights which violations, hours, operations, and drivers drive repeat offenses.'
                )}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-900/10 dark:border-white/10 font-label text-[11px] text-on-surface-variant dark:text-slate-400">
              <span>{t('Control financiero', 'Financial control')}</span>
              <span className="tabular-nums">{t('51 infracciones', '51 fines')}</span>
            </div>
          </article>
        </div>
      </div>

      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(
            `Vista completa Power BI: ${isSin ? 'Siniestros' : 'Multas'}`,
            `Power BI fullscreen: ${isSin ? 'Incidents' : 'Fines'}`
          )}
          onClick={() => setFullscreen(false)}
          className="fixed inset-0 z-50 bg-[#07111E]/85 backdrop-blur-md p-3 sm:p-6 flex flex-col items-center justify-center gap-2.5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1380px] flex flex-col gap-2 max-h-[95vh]"
          >
            <div className="bg-white/95 backdrop-blur rounded-xl px-3 py-2 border border-[#CBD5E1] shadow-md text-on-surface">
              {renderNavBar(true)}
            </div>
            <InteractiveEnLocalizer>
              <div className="text-on-surface">{reportContent(true)}</div>
            </InteractiveEnLocalizer>
          </div>
        </div>
      )}
    </div>
  );
}
