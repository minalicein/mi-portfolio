import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  P1_COMB_COMBO,
  P1_GASTOS_SERIES,
  P1_HE_SERIES,
  P1_MODULOS_SERIES,
  P1_PRES_SERIES,
  P1_QUADMINDS_COMBO,
  P1_SITRACK_SERIES,
  P2_AUSENCIAS_DIA,
  P2_AUSENTES_MOTIVO,
  P2_EMPLEADOS,
  P2_HE_TURNO,
  P2_PUNTUALIDAD_DONUT,
  P2_TENDENCIA,
  P3_HE_CATEGORIA,
  P3_HE_PERIODO,
  P3_RESUMEN_TABLA,
  P3_TOP10,
  P3_TURNO_DONUT,
  P4_DIARIO,
  P4_LOCAL_TURNOS,
  P4_PATENTES,
  P4_UBICACION,
  P5_DIARIO,
  P5_MENSUAL,
  P5_PROVEEDORES,
  P5_TRABAJOS,
  P5_UNIDADES,
} from '../../data/lookerData';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  LOOKER_COLORS,
  LookerBarChart,
  LookerCard,
  LookerComboChart,
  LookerDonutChart,
  LookerHBarChart,
  LookerKpiCard,
  LookerLegend,
  LookerLineChart,
} from './LookerCharts';

function locMoney(raw: string, isEn: boolean): string {
  if (!isEn) return raw;
  return raw
    .replace(/^\$\s*/, '$')
    .replace(/\./g, '__TMP__')
    .replace(/,/g, '.')
    .replace(/__TMP__/g, ',')
    .replace(/\s+M$/, 'M');
}

function locNum(raw: string, isEn: boolean): string {
  if (!isEn) return raw;
  const swapped = raw
    .replace(/\./g, '__TMP__')
    .replace(/,/g, '.')
    .replace(/__TMP__/g, ',');
  return swapped.replace(/\s+%$/, '%');
}

function parseMoneyM(raw: string): number {
  const clean = raw.replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.');
  return Number.parseFloat(clean) || 0;
}

function fmtMoneyM(val: number, isEn: boolean): string {
  const formatted = val.toLocaleString(isEn ? 'en-US' : 'es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return isEn ? `$${formatted}M` : `$ ${formatted} M`;
}

function parseHoursToSec(hms: string): number {
  const [h, m, s] = hms.split(':').map((n) => Number.parseInt(n, 10) || 0);
  return h * 3600 + m * 60 + s;
}

function formatSecToHms(sec: number): string {
  const total = Math.max(0, Math.round(sec));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const P3_CAT_SHORT: Record<string, string> = {
  'Ayudante Chofer': 'Ayud. Chof.',
  'Chofer Inicial': 'Chof. Inic.',
  'Auxiliar Depósito': 'Aux. Dep.',
  Coordinador: 'Coord.',
  'Chofer Titular': 'Chof. Tit.',
  'Jefe de Turno': 'Jefe Turno',
};

const P3_SHORT_TO_CAT: Record<string, string> = Object.fromEntries(
  Object.entries(P3_CAT_SHORT).map(([full, short]) => [short, full])
);

const MONTH_SHORT: Record<string, string> = {
  octubre: 'oct',
  agosto: 'ago',
  noviembre: 'nov',
  septiembre: 'sep',
  diciembre: 'dic',
};

const SHORT_TO_MONTH: Record<string, string> = Object.fromEntries(
  Object.entries(MONTH_SHORT).map(([full, short]) => [short, full])
);

const P2_SEDE_FACTOR: Record<string, number> = {
  Todas: 1,
  'Planta Norte': 0.24,
  'Planta Sur': 0.26,
  'Planta Oeste': 0.21,
  'Planta Centro': 0.14,
  'Depósito Alfa': 0.15,
};

const P2_TURNO_FACTOR: Record<string, number> = {
  Todos: 1,
  Mañana: 0.56,
  Noche: 0.44,
};

export function LookerPage1({ periodRange = 'all' }: { periodRange?: 'all' | 'early' | 'late' }) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const fmtK = (v: number) =>
    v >= 1000
      ? isEn
        ? `${(v / 1000).toFixed(1)}k`
        : `${(v / 1000).toFixed(1).replace('.', ',')} mil`
      : String(Math.round(v));
  const fmtInt = (v: number) => v.toLocaleString(isEn ? 'en-US' : 'es-AR');

  const sliceRange = <T,>(arr: T[]): T[] => {
    if (periodRange === 'early') return arr.slice(0, Math.ceil(arr.length * 0.6));
    if (periodRange === 'late') return arr.slice(Math.floor(arr.length * 0.4));
    return arr;
  };

  const heLabels = sliceRange(P1_HE_SERIES.labels);
  const presLabels = sliceRange(P1_PRES_SERIES.labels);
  const sitLabels = sliceRange(P1_SITRACK_SERIES.labels);
  const qmItems = sliceRange(P1_QUADMINDS_COMBO);
  const combItems = sliceRange(P1_COMB_COMBO);
  const gastoLabels = sliceRange(P1_GASTOS_SERIES.labels);
  const modLabels = sliceRange(P1_MODULOS_SERIES.labels);

  return (
    <div className="flex flex-col gap-3">
      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard title="Horas extras al 50% y Horas extras al 100% por Período">
          <LookerLineChart
            labels={heLabels}
            yMin={0}
            yMax={1800}
            formatY={fmtK}
            height={176}
            series={[
              { name: 'Horas extras al 50%', values: sliceRange(P1_HE_SERIES.he50), color: LOOKER_COLORS.charcoal, showDots: true },
              { name: 'Horas extras al 100%', values: sliceRange(P1_HE_SERIES.he100), color: LOOKER_COLORS.terracotta, showDots: true },
            ]}
          />
        </LookerCard>

        <LookerCard title="Presentismo vs Tardanzas">
          <LookerLineChart
            labels={presLabels}
            yMin={0}
            yMax={100}
            formatY={(v) => `${Math.round(v)}%`}
            height={176}
            series={[
              { name: 'Tasa Presentismo', values: sliceRange(P1_PRES_SERIES.presentismo), color: LOOKER_COLORS.charcoal, showDots: true },
              { name: 'Tasa Tardanzas', values: sliceRange(P1_PRES_SERIES.tardanzas), color: LOOKER_COLORS.terracotta, dashed: true, showDots: true },
            ]}
          />
        </LookerCard>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <LookerCard title="Sitrack: Tiempo Detenido">
          <LookerLineChart
            labels={sitLabels}
            yMin={0}
            yMax={3200}
            yTicks={3}
            formatY={(v) => (v === 0 ? '00' : `${Math.round(v)}:00`)}
            viewWidth={350}
            height={210}
            series={[
              { name: 'Tiempo Detenido', values: sliceRange(P1_SITRACK_SERIES.valores), color: LOOKER_COLORS.charcoal, showDots: true },
              { name: 'Tendencia', values: sliceRange(P1_SITRACK_SERIES.tendencia), color: LOOKER_COLORS.slateBlue, dashed: true },
            ]}
          />
        </LookerCard>

        <LookerCard title="QuadMinds: Entregas a Tiempo y Paradas Totales">
          <LookerComboChart
            barLabel="Paradas Totales"
            lineLabel="A tiempo"
            barMax={11500}
            lineMax={60}
            formatBar={fmtInt}
            formatLine={(v) => `${Math.round(v)}%`}
            viewWidth={350}
            height={210}
            items={qmItems.map((d) => ({
              label: d.label,
              bar: d.paradas,
              line: d.aTiempo,
              isMax: d.isMax,
            }))}
          />
        </LookerCard>

        <LookerCard title="Litros vs. Importe">
          <LookerComboChart
            barLabel="Litros"
            lineLabel="Importe"
            barMax={52000}
            lineMax={100}
            showRightAxis
            formatBar={fmtK}
            formatLine={(v) => (v === 0 ? '0' : isEn ? `${Math.round(v)}M` : `${Math.round(v)} M`)}
            formatRightAxis={(v) => (v === 0 ? '0' : isEn ? `${Math.round(v / 1000)}k` : `${Math.round(v / 1000)} mil`)}
            viewWidth={360}
            height={210}
            items={combItems.map((d) => ({
              label: d.label,
              bar: d.litros,
              line: d.importe,
              isMax: d.isMax,
            }))}
          />
        </LookerCard>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard title="Gasto Unidades: Evolución del Gasto Total">
          <LookerLineChart
            labels={gastoLabels}
            yMin={0}
            yMax={90}
            yTicks={4}
            formatY={(v) => (v === 0 ? '0' : isEn ? `${Math.round(v)}M` : `${Math.round(v)} M`)}
            height={176}
            series={[
              { name: 'Total', values: sliceRange(P1_GASTOS_SERIES.total), color: LOOKER_COLORS.charcoal, showDots: true },
              { name: 'Tendencia', values: sliceRange(P1_GASTOS_SERIES.tendencia), color: LOOKER_COLORS.slateBlue, dashed: true },
            ]}
          />
        </LookerCard>

        <LookerCard title="Distribución de Módulos: Evolución del Gasto Total">
          <LookerLineChart
            labels={modLabels}
            yMin={1200}
            yMax={1620}
            yTicks={4}
            formatY={(v) => (isEn ? `${fmtInt(Math.round(v))}M` : `${fmtInt(Math.round(v))} M`)}
            height={176}
            series={[
              { name: 'MONTO', values: sliceRange(P1_MODULOS_SERIES.monto), color: LOOKER_COLORS.charcoal, smooth: true, showDots: true },
              { name: 'Tendencia', values: sliceRange(P1_MODULOS_SERIES.tendencia), color: LOOKER_COLORS.slateBlue, dashed: true },
            ]}
          />
        </LookerCard>
      </div>
    </div>
  );
}

export function LookerPage2({
  selectedTurno,
  selectedSede,
  onTurnoChange,
}: {
  selectedTurno: string;
  selectedSede: string;
  onTurnoChange?: (t: string) => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [empPage, setEmpPage] = useState(0);
  const [motivoFilter, setMotivoFilter] = useState<string | null>(null);
  const [diaFilter, setDiaFilter] = useState<string | null>(null);
  const [puntFilter, setPuntFilter] = useState<string | null>(null);
  const pageSize = 7;

  const fmtK = (v: number) =>
    v >= 1000
      ? isEn
        ? `${(v / 1000).toFixed(1)}k`
        : `${(v / 1000).toFixed(1).replace('.', ',')} mil`
      : String(Math.round(v));

  const sedeFactor = P2_SEDE_FACTOR[selectedSede] ?? 1;
  const turnoFactor = P2_TURNO_FACTOR[selectedTurno] ?? 1;
  const scaleFactor = sedeFactor * turnoFactor;
  const motivoFactor = motivoFilter
    ? (P2_AUSENTES_MOTIVO.find((m) => m.label === motivoFilter)?.value ?? 1) /
      P2_AUSENTES_MOTIVO.reduce((s, m) => s + m.value, 0)
    : 1;
  const diaFactor = diaFilter
    ? (P2_AUSENCIAS_DIA.find((d) => d.label === diaFilter)?.value ?? 1) /
      P2_AUSENCIAS_DIA.reduce((s, d) => s + d.value, 0)
    : 1;

  const combinedScale = scaleFactor * (motivoFilter ? 1 : 1);
  const crossAbsScale = scaleFactor * motivoFactor * diaFactor;

  const filtered = P2_EMPLEADOS.filter((row) => {
    const okTurno = selectedTurno === 'Todos' || row.turno === selectedTurno;
    const okSede = selectedSede === 'Todas' || row.sede === selectedSede;
    return okTurno && okSede;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(empPage, totalPages - 1);
  const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  // Dynamically recalculated KPIs
  const avgPresNum =
    filtered.length > 0
      ? filtered.reduce((acc, r) => acc + parseFloat(r.pres.replace(',', '.')), 0) / filtered.length
      : 0;
  const presPct = selectedTurno === 'Todos' && selectedSede === 'Todas' && !puntFilter
    ? 87.3
    : puntFilter === 'A tiempo'
      ? Math.min(99.2, avgPresNum + 8.4)
      : puntFilter === 'Tarde'
        ? Math.max(54.0, avgPresNum - 6.2)
        : avgPresNum;
  const tardPct = selectedTurno === 'Todos' && selectedSede === 'Todas' && !puntFilter
    ? 20.1
    : puntFilter === 'Tarde'
      ? 100
      : puntFilter === 'Anticipado'
        ? 4.2
        : puntFilter === 'A tiempo'
          ? 0
          : selectedTurno === 'Noche'
            ? 24.6
            : 17.4;
  const totalHE = Math.round(7455 * scaleFactor * (diaFilter ? diaFactor * 4.5 : 1));
  const avgHE = selectedTurno === 'Noche' ? 0.56 : selectedTurno === 'Mañana' ? 0.48 : 0.4;
  const ratio = selectedSede === 'Planta Sur' ? 2.9 : selectedSede === 'Depósito Alfa' ? 2.2 : 2.6;

  const motivoScaled = P2_AUSENTES_MOTIVO.map((m) => ({
    ...m,
    value: Math.max(1, Math.round(m.value * scaleFactor * (diaFilter ? diaFactor * 7 : 1))),
  }));
  const diaScaled = P2_AUSENCIAS_DIA.map((d) => ({
    ...d,
    value: Math.max(1, Math.round(d.value * scaleFactor * (motivoFilter ? motivoFactor : 1))),
  }));
  const trendAdj = P2_TENDENCIA.presentismo.map((v, i) =>
    Math.min(99, Math.max(30, v + (selectedTurno === 'Noche' ? -3.4 : selectedTurno === 'Mañana' ? 2.6 : 0) + (i % 2 === 0 && selectedSede !== 'Todas' ? 1.5 : 0)))
  );
  const tardAdj = P2_TENDENCIA.tardanzas.map((v) =>
    Math.min(80, Math.max(6, v + (selectedTurno === 'Noche' ? 4.2 : selectedTurno === 'Mañana' ? -2.8 : 0)))
  );

  const selectedTurnoBarLabel =
    selectedTurno === 'Mañana' ? 'Turno Mañana' : selectedTurno === 'Noche' ? 'Turno Noche' : undefined;

  return (
    <div className="flex flex-col gap-3">
      {/* KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        <LookerKpiCard
          label="Tasa Presentismo"
          value={isEn ? `${presPct.toFixed(1)}%` : `${presPct.toFixed(1).replace('.', ',')} %`}
          delta={isEn ? '↓ -1.6%' : '↓ -1,6%'}
          deltaTone={presPct >= 82 ? 'up-good' : 'down-bad'}
        />
        <LookerKpiCard
          label="Tasa Tardanzas"
          value={isEn ? `${tardPct.toFixed(1)}%` : `${tardPct.toFixed(1).replace('.', ',')}%`}
          delta={isEn ? '↑ 0.1%' : '↑ 0,1%'}
          deltaTone={tardPct > 20 ? 'up-bad' : 'down-good'}
        />
        <LookerKpiCard
          label="Promedio H.E"
          value={isEn ? avgHE.toFixed(1) : avgHE.toFixed(1).replace('.', ',')}
          delta={isEn ? '↑ 0.9%' : '↑ 0,9%'}
          deltaTone="up-bad"
        />
        <LookerKpiCard
          label="Total H.E"
          value={totalHE.toLocaleString(isEn ? 'en-US' : 'es-AR')}
          delta={isEn ? '↑ 3.5%' : '↑ 3,5%'}
          deltaTone="up-bad"
          subValue={crossAbsScale < 0.99 ? `${Math.round(scaleFactor * 100)}%` : undefined}
        />
        <LookerKpiCard
          label="Ayudantes por Chofer"
          value={isEn ? ratio.toFixed(1) : ratio.toFixed(1).replace('.', ',')}
          delta={isEn ? '↓ -0.6%' : '↓ -0,6%'}
          deltaTone="down-good"
        />
      </div>

      {/* Charts row 1: balanced 4 / 4 / 4 grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <LookerCard
          title="Total Ausentes por Motivo de Ausencia"
          className="lg:col-span-4"
          activeFilter={Boolean(motivoFilter)}
          onClearFilter={() => setMotivoFilter(null)}
        >
          <LookerBarChart
            labels={motivoScaled.map((d) => d.label)}
            yMax={Math.max(...motivoScaled.map((d) => d.value), 10) * 1.2}
            formatY={fmtK}
            topLabels={motivoScaled.map((d) => d.value.toLocaleString(isEn ? 'en-US' : 'es-AR'))}
            viewWidth={350}
            height={212}
            selectedLabel={motivoFilter ?? undefined}
            onSelect={(lbl) => setMotivoFilter((cur) => (cur === lbl ? null : lbl))}
            bars={[
              {
                name: 'Ausentes',
                values: motivoScaled.map((d) => d.value),
                color: LOOKER_COLORS.sand,
                colors: motivoScaled.map((d) =>
                  d.highlight === 'alert' ? LOOKER_COLORS.terracotta : LOOKER_COLORS.sand
                ),
              },
            ]}
          />
        </LookerCard>

        <LookerCard title="Tendencia: Presentismo vs Tardanzas" className="lg:col-span-4">
          <LookerLineChart
            labels={P2_TENDENCIA.labels}
            yMin={0}
            yMax={100}
            yTicks={2}
            formatY={(v) => `${Math.round(v)}%`}
            viewWidth={360}
            height={212}
            areaTint={LOOKER_COLORS.sandDark}
            series={[
              { name: 'Tasa Presentismo', values: trendAdj, color: LOOKER_COLORS.charcoal, showDots: true },
              { name: 'Tasa Tardanzas', values: tardAdj, color: LOOKER_COLORS.terracotta, dashed: true, showDots: true },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Estado de Puntualidad"
          className="lg:col-span-4"
          activeFilter={Boolean(puntFilter)}
          onClearFilter={() => setPuntFilter(null)}
        >
          <div className="my-auto">
            <LookerDonutChart
              slices={P2_PUNTUALIDAD_DONUT}
              size={130}
              strokeWidth={25}
              selectedLabel={puntFilter ?? undefined}
              onSelect={(lbl) => setPuntFilter((cur) => (cur === lbl ? null : lbl))}
            />
          </div>
        </LookerCard>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <LookerCard
          title="Total Ausencias por Día de la Semana"
          className="lg:col-span-4"
          activeFilter={Boolean(diaFilter)}
          onClearFilter={() => setDiaFilter(null)}
        >
          <LookerBarChart
            labels={diaScaled.map((d) => d.label)}
            yMax={Math.max(...diaScaled.map((d) => d.value), 10) * 1.2}
            topLabels={diaScaled.map((d) => String(d.value))}
            viewWidth={350}
            height={212}
            selectedLabel={diaFilter ?? undefined}
            onSelect={(lbl) => setDiaFilter((cur) => (cur === lbl ? null : lbl))}
            bars={[
              {
                name: 'Ausencias',
                values: diaScaled.map((d) => d.value),
                color: LOOKER_COLORS.sand,
                colors: diaScaled.map((d) => (d.isMax ? LOOKER_COLORS.ochre : LOOKER_COLORS.sand)),
              },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Promedio Horas Extra por Turno"
          className="lg:col-span-4"
          activeFilter={selectedTurno !== 'Todos'}
          onClearFilter={() => onTurnoChange?.('Todos')}
        >
          <LookerBarChart
            labels={P2_HE_TURNO.map((d) => d.label)}
            yMax={1.15}
            yTicks={3}
            refLine={0.95}
            formatY={(v) => (isEn ? v.toFixed(1) : v.toFixed(1).replace('.', ','))}
            topLabels={P2_HE_TURNO.map((d) => {
              const adj = d.value * (combinedScale < 0.99 ? 1.04 : 1);
              return isEn ? adj.toFixed(2) : adj.toFixed(2).replace('.', ',');
            })}
            viewWidth={330}
            height={208}
            selectedLabel={selectedTurnoBarLabel}
            onSelect={(lbl) => {
              if (!onTurnoChange) return;
              const target = lbl === 'Turno Mañana' ? 'Mañana' : 'Noche';
              onTurnoChange(selectedTurno === target ? 'Todos' : target);
            }}
            bars={[
              {
                name: 'Promedio H.E',
                values: P2_HE_TURNO.map((d) => d.value * (combinedScale < 0.99 ? 1.04 : 1)),
                color: LOOKER_COLORS.charcoal,
                colors: P2_HE_TURNO.map((d) => (d.dark ? LOOKER_COLORS.charcoal : LOOKER_COLORS.sand)),
              },
            ]}
          />
        </LookerCard>

        <LookerCard title="Presentismo por Empleado" className="lg:col-span-4">
          <div className="flex flex-col justify-between flex-1">
            <div className="overflow-x-auto">
              <table className="w-full text-[10.5px] border-collapse">
                <thead className="bg-[#EEF3F8]">
                  <tr className="border-b border-[#CBD5E1] text-[#334155]">
                    <th className="text-left py-1.5 px-2 font-semibold">Empleado</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Pres.</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Aus.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {visible.map((r) => (
                    <tr key={r.empleado} className="even:bg-[#F7FAFC] hover:bg-[#EBF1F8] transition-colors">
                      <td className="py-1.5 px-2 text-[#0F172A]">{r.empleado}</td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-[#0F172A] font-semibold">
                        {locNum(r.pres, isEn)}
                      </td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-[#475569]">{r.aus}</td>
                    </tr>
                  ))}
                  {visible.length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-4 text-center text-[#64748B]">
                        Sin resultados para el filtro seleccionado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2 text-[10px] text-[#64748B] tabular-nums border-t border-[#E2E8F0] mt-2">
              <span>
                {filtered.length === 0 ? 0 : safePage * pageSize + 1} –{' '}
                {Math.min((safePage + 1) * pageSize, filtered.length)} / {filtered.length}
              </span>
              <button
                type="button"
                aria-label="Página anterior de empleados"
                disabled={safePage === 0}
                onClick={() => setEmpPage((p) => Math.max(0, p - 1))}
                className="p-0.5 rounded hover:bg-[#E2E8F0] disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Página siguiente de empleados"
                disabled={safePage >= totalPages - 1}
                onClick={() => setEmpPage((p) => Math.min(totalPages - 1, p + 1))}
                className="p-0.5 rounded hover:bg-[#E2E8F0] disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </LookerCard>
      </div>
    </div>
  );
}

export function LookerPage3({
  selectedPeriodo = 'Todos',
  selectedCategoria = 'Todas',
  onPeriodoChange,
  onCategoriaChange,
}: {
  selectedPeriodo?: string;
  selectedCategoria?: string;
  onPeriodoChange?: (v: string) => void;
  onCategoriaChange?: (v: string) => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [turnoSlice, setTurnoSlice] = useState<string | null>(null);

  const periodFactor =
    selectedPeriodo === 'Todos'
      ? 1
      : (P3_HE_PERIODO.find((p) => p.label === selectedPeriodo)?.total ?? 1646) /
        P3_HE_PERIODO.reduce((s, p) => s + p.total, 0);
  const turnoFactor =
    turnoSlice === 'TD' ? 0.522 : turnoSlice === 'TN' ? 0.478 : 1;

  const filteredTable = P3_RESUMEN_TABLA.filter(
    (r) => selectedCategoria === 'Todas' || r.cat === selectedCategoria
  ).map((r) => {
    const f = periodFactor * turnoFactor;
    const he50 = Math.max(1, Math.round(r.he50 * f));
    const he100 = Math.max(0, Math.round(r.he100 * f));
    const total = he50 + he100;
    return { ...r, he50, he100, total, pagadas: total };
  });

  const sumHe50 =
    selectedPeriodo === 'Todos' && selectedCategoria === 'Todas' && !turnoSlice
      ? 1448
      : filteredTable.reduce((s, r) => s + r.he50, 0);
  const sumHe100 =
    selectedPeriodo === 'Todos' && selectedCategoria === 'Todas' && !turnoSlice
      ? 198
      : filteredTable.reduce((s, r) => s + r.he100, 0);
  const sumTotal = sumHe50 + sumHe100;
  const estCost = (sumTotal / 1646) * 39476.67;

  const catFactor =
    selectedCategoria === 'Todas'
      ? 1
      : (P3_HE_CATEGORIA.find((c) => c.label === selectedCategoria)?.total ?? 1) /
        P3_HE_CATEGORIA.reduce((s, c) => s + c.total, 0);

  const periodoData = P3_HE_PERIODO.map((d) => {
    const f = catFactor * turnoFactor;
    const he50 = Math.round(d.he50 * f);
    const he100 = Math.round(d.he100 * f);
    return { ...d, he50, he100, total: he50 + he100 };
  });

  const categoriaData = P3_HE_CATEGORIA.map((d) => {
    const f = periodFactor * turnoFactor;
    return {
      ...d,
      he50: Math.round(d.he50 * f),
      he100: Math.round(d.he100 * f),
    };
  });

  const top10Filtered = P3_TOP10.filter((r) => {
    if (selectedCategoria === 'Todas') return true;
    const catKey = selectedCategoria.split(' ')[0].toLowerCase();
    return r.label.toLowerCase().includes(catKey);
  });
  const top10Shown = top10Filtered.length > 0 ? top10Filtered : P3_TOP10.slice(0, 4);

  const fmtCost = (val: number) =>
    isEn
      ? `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : `$ ${val.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        <LookerKpiCard label="H.E Totales" value={sumTotal.toLocaleString(isEn ? 'en-US' : 'es-AR')} />
        <LookerKpiCard label="H.E al 50%" value={sumHe50.toLocaleString(isEn ? 'en-US' : 'es-AR')} />
        <LookerKpiCard label="H.E al 100%" value={sumHe100.toLocaleString(isEn ? 'en-US' : 'es-AR')} />
        <LookerKpiCard label="H.E – Costo Estimado" value={fmtCost(estCost)} />
        <LookerKpiCard label="Horas Pagadas" value={sumTotal.toLocaleString(isEn ? 'en-US' : 'es-AR')} />
      </div>

      {/* Balanced 4 / 4 / 4 row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <LookerCard
          title="Horas extras al 50% y 100% por Período"
          className="lg:col-span-4"
          activeFilter={selectedPeriodo !== 'Todos'}
          onClearFilter={() => onPeriodoChange?.('Todos')}
        >
          <LookerBarChart
            labels={periodoData.map((d) => d.label)}
            yMax={Math.max(...periodoData.map((d) => d.total), 50) * 1.24}
            yTicks={4}
            topLabels={periodoData.map((d) => String(d.total))}
            viewWidth={330}
            height={212}
            selectedLabel={selectedPeriodo === 'Todos' ? undefined : selectedPeriodo}
            onSelect={(lbl) =>
              onPeriodoChange?.(selectedPeriodo === lbl ? 'Todos' : lbl)
            }
            legend={[
              { label: 'Horas extras al 50%', color: LOOKER_COLORS.charcoal },
              { label: 'Horas extras al 100%', color: LOOKER_COLORS.terracotta },
            ]}
            bars={[
              { name: 'HE 50%', values: periodoData.map((d) => d.he50), color: LOOKER_COLORS.charcoal },
              { name: 'HE 100%', values: periodoData.map((d) => d.he100), color: LOOKER_COLORS.terracotta },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Horas extras al 50% y 100% por Categoría"
          className="lg:col-span-4"
          activeFilter={selectedCategoria !== 'Todas'}
          onClearFilter={() => onCategoriaChange?.('Todas')}
        >
          <LookerBarChart
            labels={categoriaData.map((d) => P3_CAT_SHORT[d.label] ?? d.label)}
            yMax={Math.max(...categoriaData.map((d) => d.he50 + d.he100), 40) * 1.2}
            yTicks={4}
            viewWidth={380}
            height={212}
            selectedLabel={
              selectedCategoria === 'Todas'
                ? undefined
                : P3_CAT_SHORT[selectedCategoria] ?? selectedCategoria
            }
            onSelect={(shortLbl) => {
              const full = P3_SHORT_TO_CAT[shortLbl] ?? shortLbl;
              onCategoriaChange?.(selectedCategoria === full ? 'Todas' : full);
            }}
            legend={[
              { label: 'Horas extras al 50%', color: LOOKER_COLORS.charcoal },
              { label: 'Horas extras al 100%', color: LOOKER_COLORS.terracotta },
            ]}
            bars={[
              { name: 'HE 50%', values: categoriaData.map((d) => d.he50), color: LOOKER_COLORS.charcoal },
              { name: 'HE 100%', values: categoriaData.map((d) => d.he100), color: LOOKER_COLORS.terracotta },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Distribución por Turno (TD vs TN)"
          className="lg:col-span-4"
          activeFilter={Boolean(turnoSlice)}
          onClearFilter={() => setTurnoSlice(null)}
        >
          <div className="my-auto">
            <LookerDonutChart
              slices={P3_TURNO_DONUT}
              size={130}
              strokeWidth={25}
              selectedLabel={turnoSlice ?? undefined}
              onSelect={(lbl) => setTurnoSlice((cur) => (cur === lbl ? null : lbl))}
            />
          </div>
        </LookerCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <LookerCard title="Top 10 Personal con Mayor Carga de Horas Extra" className="lg:col-span-6">
          <LookerLegend
            className="mb-2"
            items={[
              { label: 'Horas extras al 50%', color: LOOKER_COLORS.charcoal, variant: 'square' },
              { label: 'Horas extras al 100%', color: LOOKER_COLORS.terracotta, variant: 'square' },
            ]}
          />
          <LookerHBarChart
            stacked
            labelWidth={138}
            barHeight={12}
            maxVal={100}
            rows={top10Shown.map((r) => {
              const he50 = Math.round(r.he50 * periodFactor * turnoFactor);
              const he100 = Math.round(r.he100 * periodFactor * turnoFactor);
              return {
                label: r.label,
                value: he50,
                secondaryValue: he100,
                display: `${he50 + he100} h`,
                color: LOOKER_COLORS.charcoal,
                secondaryColor: LOOKER_COLORS.terracotta,
              };
            })}
          />
        </LookerCard>

        <LookerCard title="Resumen Horas Extra por Categoría (50%, 100%)" className="lg:col-span-6">
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead className="bg-[#EEF3F8]">
                <tr className="border-b border-[#CBD5E1] text-[#334155]">
                  <th className="text-left py-2 px-2 font-semibold">Categoría</th>
                  <th className="text-right py-2 px-2 font-semibold">50%</th>
                  <th className="text-right py-2 px-2 font-semibold">100%</th>
                  <th className="text-right py-2 px-2 font-semibold">Total</th>
                  <th className="text-right py-2 px-2 font-semibold">Pagadas</th>
                  <th className="text-right py-2 px-2 font-semibold">Banco</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredTable.map((r) => (
                  <tr
                    key={r.cat}
                    onClick={() =>
                      onCategoriaChange?.(selectedCategoria === r.cat ? 'Todas' : r.cat)
                    }
                    className={`cursor-pointer transition-colors ${
                      selectedCategoria === r.cat
                        ? 'bg-[#E2EBF6] font-semibold'
                        : 'even:bg-[#F7FAFC] hover:bg-[#EBF1F8]'
                    }`}
                  >
                    <td className="py-2 px-2 text-[#0F172A]">{r.cat}</td>
                    <td className="py-2 px-2 text-right tabular-nums text-[#0F172A]">{r.he50}</td>
                    <td className="py-2 px-2 text-right tabular-nums text-[#0F172A]">{r.he100}</td>
                    <td className="py-2 px-2 text-right tabular-nums font-bold text-[#0F172A]">
                      {r.total}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums text-[#0F172A]">{r.pagadas}</td>
                    <td className="py-2 px-2 text-right tabular-nums text-[#64748B]">{r.banco}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#94A3B8] font-bold text-[#0F172A] bg-[#E8EEF5]">
                  <td className="py-2 px-2">Total</td>
                  <td className="py-2 px-2 text-right tabular-nums">{sumHe50.toLocaleString(isEn ? 'en-US' : 'es-AR')}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{sumHe100.toLocaleString(isEn ? 'en-US' : 'es-AR')}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{sumTotal.toLocaleString(isEn ? 'en-US' : 'es-AR')}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{sumTotal.toLocaleString(isEn ? 'en-US' : 'es-AR')}</td>
                  <td className="py-2 px-2 text-right tabular-nums">0</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </LookerCard>
      </div>
    </div>
  );
}

export function LookerPage4({
  tiempoMode,
  selectedOperacion = 'Todas',
}: {
  tiempoMode: 'total' | 'promedio';
  selectedOperacion?: string;
}) {
  const isTotal = tiempoMode === 'total';
  const [ubicFilter, setUbicFilter] = useState<string | null>(null);
  const [localFilter, setLocalFilter] = useState<string | null>(null);

  const patRows = P4_PATENTES.filter(
    (p) => selectedOperacion === 'Todas' || p.operacion === selectedOperacion
  );

  const opFactor =
    selectedOperacion === 'Todas'
      ? 1
      : patRows.reduce((s, p) => s + parseHoursToSec(p.total), 0) /
        P4_PATENTES.reduce((s, p) => s + parseHoursToSec(p.total), 0);

  const totalSec =
    ubicFilter
      ? parseHoursToSec(P4_UBICACION.find((u) => u.label === ubicFilter)?.display ?? '0:00:00')
      : Math.round(parseHoursToSec('3645:03:01') * opFactor);
  const avgDisplay = ubicFilter
    ? P4_UBICACION.find((u) => u.label === ubicFilter)?.avgDisplay ?? '02:14:38'
    : '02:14:38';

  const shortLocal = (lbl: string) =>
    lbl
      .replace('Planta ', 'P. ')
      .replace('Depósito ', 'Dep. ')
      .replace('Centro Carga ', 'CC ')
      .replace('Módulo ', 'M. ');

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard title="Tiempo Detenido por Día">
          <LookerLineChart
            labels={P4_DIARIO.labels}
            yMin={0}
            yMax={Math.max(120, Math.round(700 * opFactor))}
            yTicks={3}
            formatY={(v) => (v === 0 ? '00' : `${Math.round(v)}:00`)}
            height={200}
            series={[
              {
                name: 'Tiempo Detenido',
                values: P4_DIARIO.horas.map((h) => Math.round(h * opFactor)),
                color: LOOKER_COLORS.charcoal,
                strokeWidth: 1.6,
              },
              {
                name: 'Tendencia',
                values: P4_DIARIO.tendencia.map((h) => Math.round(h * opFactor)),
                color: LOOKER_COLORS.ochre,
                strokeWidth: 1.8,
              },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Tiempo Detenido por Ubicación"
          activeFilter={Boolean(ubicFilter)}
          onClearFilter={() => setUbicFilter(null)}
        >
          <div className="flex flex-col gap-3 flex-1 justify-between">
            <LookerHBarChart
              labelWidth={112}
              barHeight={12}
              selectedLabel={ubicFilter ?? undefined}
              onSelect={(lbl) => setUbicFilter((cur) => (cur === lbl ? null : lbl))}
              rows={P4_UBICACION.map((u) => ({
                label: u.label,
                value: u.hours * opFactor,
                display: isTotal ? u.display : u.avgDisplay,
                color: u.alert ? LOOKER_COLORS.terracotta : LOOKER_COLORS.sand,
              }))}
            />
            <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
              <span className="text-[10px] font-medium text-[#526071]">
                {isTotal ? 'Tiempo Detenido Total' : 'Promedio por Parada'}
              </span>
              <span className="text-sm sm:text-base font-bold text-[#0F172A] tabular-nums">
                {isTotal ? formatSecToHms(totalSec) : avgDisplay}
              </span>
            </div>
          </div>
        </LookerCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard
          title="Tiempo Detenido por Local"
          activeFilter={Boolean(localFilter)}
          onClearFilter={() => setLocalFilter(null)}
        >
          <LookerBarChart
            grouped
            labels={P4_LOCAL_TURNOS.map((d) => shortLocal(d.label))}
            yMax={1600 * opFactor}
            yTicks={4}
            formatY={(v) => (v === 0 ? '00' : `${Math.round(v)}:00`)}
            viewWidth={430}
            height={212}
            selectedLabel={localFilter ?? undefined}
            onSelect={(lbl) => setLocalFilter((cur) => (cur === lbl ? null : lbl))}
            legend={[
              { label: 'Turno Diurno', color: LOOKER_COLORS.charcoal },
              { label: 'Turno Nocturno', color: '#B0863B' },
            ]}
            bars={[
              {
                name: 'Turno Diurno',
                values: P4_LOCAL_TURNOS.map((d) => Math.round(d.diurno * opFactor)),
                color: LOOKER_COLORS.charcoal,
              },
              {
                name: 'Turno Nocturno',
                values: P4_LOCAL_TURNOS.map((d) => Math.round(d.nocturno * opFactor)),
                color: '#B0863B',
              },
            ]}
          />
        </LookerCard>

        <LookerCard title="Tiempo Detenido por Patente">
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead className="bg-[#EEF3F8]">
                <tr className="border-b border-[#CBD5E1] text-[#334155]">
                  <th className="text-left py-1.5 px-2 font-semibold">Dominio</th>
                  <th className="text-left py-1.5 px-2 font-semibold">Operación</th>
                  <th className="text-right py-1.5 px-2 font-semibold">
                    {isTotal ? 'Tiempo Detenido' : 'Tiempo Promedio'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {patRows.map((p) => (
                  <tr key={p.dominio} className="even:bg-[#F7FAFC] hover:bg-[#EBF1F8] transition-colors">
                    <td className="py-1.5 px-2 font-mono font-semibold text-[#123052]">{p.dominio}</td>
                    <td className="py-1.5 px-2 text-[#475569]">{p.operacion}</td>
                    <td className="py-1.5 px-2 text-right tabular-nums text-[#0F172A] font-semibold">
                      {isTotal ? p.total : p.prom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-right text-[10px] text-[#64748B] pt-2 tabular-nums">
            1 – {patRows.length} / {selectedOperacion === 'Todas' ? 34 : patRows.length}
          </div>
        </LookerCard>
      </div>
    </div>
  );
}

export function LookerPage5({
  selectedMes = 'Todos',
  selectedTipo = 'Todos',
  onMesChange,
}: {
  selectedMes?: string;
  selectedTipo?: 'Todos' | 'repuesto' | 'mo';
  onMesChange?: (v: string) => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [unidadFilter, setUnidadFilter] = useState<string | null>(null);

  const monthData = P5_MENSUAL.find((m) => m.label === selectedMes);
  const monthFactor = monthData
    ? (monthData.mo + monthData.rep) / P5_MENSUAL.reduce((s, m) => s + m.mo + m.rep, 0)
    : 1;
  const repShare = 117.15 / 228.35;
  const moShare = 111.2 / 228.35;
  const typeFactor =
    selectedTipo === 'repuesto' ? repShare : selectedTipo === 'mo' ? moShare : 1;
  const combinedFactor = monthFactor * typeFactor;

  const totalM =
    selectedMes === 'Todos' && selectedTipo === 'Todos' ? 228.35 : 228.35 * combinedFactor;
  const repM = selectedTipo === 'mo' ? 0 : 117.15 * monthFactor;
  const moM = selectedTipo === 'repuesto' ? 0 : 111.2 * monthFactor;

  const provTotalRep = P5_PROVEEDORES.reduce((s, p) => s + parseMoneyM(p.repuesto) * monthFactor, 0);
  const provTotalMo = P5_PROVEEDORES.reduce((s, p) => s + parseMoneyM(p.mo) * monthFactor, 0);

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto w-full">
        <LookerKpiCard label="Gasto Total Acumulado" value={fmtMoneyM(totalM, isEn)} />
        <LookerKpiCard
          label="Gasto en Repuestos"
          value={fmtMoneyM(repM, isEn)}
          valueColor={selectedTipo === 'repuesto' ? '#B0863B' : undefined}
        />
        <LookerKpiCard
          label="Gasto en Mano de Obra"
          value={fmtMoneyM(moM, isEn)}
          valueColor={selectedTipo === 'mo' ? LOOKER_COLORS.charcoal : undefined}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <LookerCard title="Evolución del Gasto Total" className="lg:col-span-4">
          <LookerLineChart
            labels={P5_DIARIO.labels}
            yMin={0}
            yMax={20}
            yTicks={4}
            formatY={(v) => (v === 0 ? '0' : isEn ? `${Math.round(v)}M` : `${Math.round(v)} M`)}
            viewWidth={350}
            height={212}
            series={[
              {
                name: 'Total',
                values: P5_DIARIO.valores.map((v) => Number((v * typeFactor).toFixed(2))),
                color: LOOKER_COLORS.charcoal,
                strokeWidth: 1.6,
              },
              {
                name: 'Tendencia',
                values: P5_DIARIO.tendencia.map((v) => Number((v * typeFactor).toFixed(2))),
                color: LOOKER_COLORS.ochre,
                strokeWidth: 1.8,
              },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Evolución Mensual: Repuestos vs. Mano de Obra"
          className="lg:col-span-4"
          activeFilter={selectedMes !== 'Todos'}
          onClearFilter={() => onMesChange?.('Todos')}
        >
          <LookerBarChart
            labels={P5_MENSUAL.map((m) => MONTH_SHORT[m.label] ?? m.label)}
            yMax={95}
            yTicks={4}
            formatY={(v) => (v === 0 ? '0' : isEn ? `${Math.round(v)}M` : `${Math.round(v)} M`)}
            topLabels={P5_MENSUAL.map((m) => {
              const sum =
                (selectedTipo === 'repuesto' ? 0 : m.mo) +
                (selectedTipo === 'mo' ? 0 : m.rep);
              return isEn ? `$${sum.toFixed(1)}M` : `$ ${sum.toFixed(1).replace('.', ',')} M`;
            })}
            viewWidth={360}
            height={212}
            selectedLabel={selectedMes === 'Todos' ? undefined : MONTH_SHORT[selectedMes] ?? selectedMes}
            onSelect={(shortLbl) => {
              const full = SHORT_TO_MONTH[shortLbl] ?? shortLbl;
              onMesChange?.(selectedMes === full ? 'Todos' : full);
            }}
            legend={[
              { label: 'Mano de Obra', color: LOOKER_COLORS.charcoal },
              { label: 'Repuesto', color: '#B0863B' },
            ]}
            bars={[
              {
                name: 'Mano de Obra',
                values: P5_MENSUAL.map((m) => (selectedTipo === 'repuesto' ? 0 : m.mo)),
                color: LOOKER_COLORS.charcoal,
              },
              {
                name: 'Repuesto',
                values: P5_MENSUAL.map((m) => (selectedTipo === 'mo' ? 0 : m.rep)),
                color: '#B0863B',
              },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Gasto Total por Unidad"
          className="lg:col-span-4"
          activeFilter={Boolean(unidadFilter)}
          onClearFilter={() => setUnidadFilter(null)}
        >
          <LookerHBarChart
            labelWidth={76}
            barHeight={10}
            selectedLabel={unidadFilter ?? undefined}
            onSelect={(lbl) => setUnidadFilter((cur) => (cur === lbl ? null : lbl))}
            rows={P5_UNIDADES.slice(0, 10).map((u) => {
              const v = u.value * combinedFactor;
              return {
                label: u.label,
                value: v,
                display: isEn
                  ? `$${v.toFixed(1)}M`
                  : `$ ${v.toFixed(1).replace('.', ',')} M`,
                color: u.alert ? LOOKER_COLORS.terracotta : LOOKER_COLORS.sand,
              };
            })}
          />
        </LookerCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard title="Costo por Proveedor">
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead className="bg-[#EEF3F8]">
                <tr className="border-b border-[#CBD5E1] text-[#334155]">
                  <th className="text-left py-1.5 px-2 font-semibold">Proveedor</th>
                  <th className="text-right py-1.5 px-2 font-semibold">Repuesto</th>
                  <th className="text-right py-1.5 px-2 font-semibold">Mano de Obra</th>
                  <th className="text-right py-1.5 px-2 font-semibold">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {P5_PROVEEDORES.map((p) => {
                  const rep = selectedTipo === 'mo' ? 0 : parseMoneyM(p.repuesto) * monthFactor;
                  const mo = selectedTipo === 'repuesto' ? 0 : parseMoneyM(p.mo) * monthFactor;
                  return (
                    <tr key={p.proveedor} className="even:bg-[#F7FAFC] hover:bg-[#EBF1F8] transition-colors">
                      <td className="py-1.5 px-2 text-[#0F172A]">{p.proveedor}</td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-[#475569]">
                        {fmtMoneyM(rep, isEn)}
                      </td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-[#475569]">
                        {fmtMoneyM(mo, isEn)}
                      </td>
                      <td className="py-1.5 px-2 text-right tabular-nums font-bold text-[#0F172A]">
                        {fmtMoneyM(rep + mo, isEn)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#94A3B8] font-bold text-[#0F172A] bg-[#E8EEF5]">
                  <td className="py-1.5 px-2">Total</td>
                  <td className="py-1.5 px-2 text-right tabular-nums">
                    {fmtMoneyM(selectedTipo === 'mo' ? 0 : selectedMes === 'Todos' ? 117.15 : provTotalRep, isEn)}
                  </td>
                  <td className="py-1.5 px-2 text-right tabular-nums">
                    {fmtMoneyM(selectedTipo === 'repuesto' ? 0 : selectedMes === 'Todos' ? 111.2 : provTotalMo, isEn)}
                  </td>
                  <td className="py-1.5 px-2 text-right tabular-nums">
                    {fmtMoneyM(
                      selectedMes === 'Todos' && selectedTipo === 'Todos'
                        ? 228.35
                        : (selectedTipo === 'mo' ? 0 : provTotalRep) +
                            (selectedTipo === 'repuesto' ? 0 : provTotalMo),
                      isEn
                    )}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="text-right text-[10px] text-[#64748B] pt-1.5 tabular-nums">1 – 5 / 19</div>
        </LookerCard>

        <LookerCard title="Costo por Tipo de Trabajo">
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead className="bg-[#EEF3F8]">
                <tr className="border-b border-[#CBD5E1] text-[#334155]">
                  <th className="text-left py-1.5 px-2 font-semibold">Clasificación</th>
                  <th className="text-right py-1.5 px-2 font-semibold">Total</th>
                  <th className="text-right py-1.5 px-2 font-semibold">Intervenciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {P5_TRABAJOS.map((t) => (
                  <tr key={t.tipo} className="even:bg-[#F7FAFC] hover:bg-[#EBF1F8] transition-colors">
                    <td className="py-1.5 px-2 text-[#0F172A]">{t.tipo}</td>
                    <td className="py-1.5 px-2 text-right tabular-nums font-semibold text-[#0F172A]">
                      {fmtMoneyM(parseMoneyM(t.total) * combinedFactor, isEn)}
                    </td>
                    <td className="py-1.5 px-2 text-right tabular-nums text-[#475569]">
                      {Math.max(1, Math.round(t.intervenciones * monthFactor))}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#94A3B8] font-bold text-[#0F172A] bg-[#E8EEF5]">
                  <td className="py-1.5 px-2">Total</td>
                  <td className="py-1.5 px-2 text-right tabular-nums">
                    {fmtMoneyM(totalM, isEn)}
                  </td>
                  <td className="py-1.5 px-2 text-right tabular-nums">
                    {Math.max(1, Math.round(394 * monthFactor))}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="text-right text-[10px] text-[#64748B] pt-1.5 tabular-nums">1 – 5 / 16</div>
        </LookerCard>
      </div>
    </div>
  );
}
