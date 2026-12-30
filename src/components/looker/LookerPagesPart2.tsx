import { useState } from 'react';
import {
  P1_MODULOS_SERIES,
  P6_CONCEPTOS,
  P6_POR_AREA,
  P6_TIPO_GASTO_STACK,
  P7_ENTREGAS_HIST,
  P7_OTD_BARS,
  P7_PARADAS_10D,
  P7_SLA_DONUT,
  P8_CITACIONES_TMS,
  P8_SALIDA_PLANTA,
  P8_SALIDA_SECTOR,
  P8_SLA_OTD,
  P9_COMBO,
  P9_DOMINIOS,
  P9_PLANTA_DONUT,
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
  LookerLineChart,
} from './LookerCharts';

function locNum(raw: string, isEn: boolean): string {
  if (!isEn) return raw;
  return raw
    .replace(/^\$\s*/, '$')
    .replace(/\./g, '__TMP__')
    .replace(/,/g, '.')
    .replace(/__TMP__/g, ',')
    .replace(/\s+%$/, '%')
    .replace(/\s+M$/, 'M');
}

function parseArNum(raw: string): number {
  return Number.parseFloat(raw.replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
}

export function LookerPage6({
  selectedZona = 'Todas',
  selectedTipoGasto = 'Todos',
}: {
  selectedZona?: string;
  selectedTipoGasto?: 'Todos' | 'personal' | 'variable' | 'fijo';
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [conceptoFilter, setConceptoFilter] = useState<string | null>(null);
  const fmtM = (v: number) => (v === 0 ? '0' : isEn ? `${Math.round(v)}M` : `${Math.round(v)} M`);

  const zonaFactor: Record<string, number> = {
    Todas: 1,
    'Zona A': 0.39,
    'Zona B': 0.23,
    'Zona C': 0.21,
    'Zona D': 0.17,
  };
  const zf = zonaFactor[selectedZona] ?? 1;

  const totalBase = 15020.8;
  const personalM = (selectedTipoGasto === 'Todos' || selectedTipoGasto === 'personal' ? 7541.2 : 0) * zf;
  const fijoM = (selectedTipoGasto === 'Todos' || selectedTipoGasto === 'fijo' ? 470.0 : 0) * zf;
  const variableM = (selectedTipoGasto === 'Todos' || selectedTipoGasto === 'variable' ? 5255.1 : 0) * zf;
  const totalM =
    selectedTipoGasto === 'Todos' ? totalBase * zf : personalM + fijoM + variableM;

  const fmtKpiM = (val: number) => {
    const s = val.toLocaleString(isEn ? 'en-US' : 'es-AR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
    return isEn ? `${s}M` : `${s} M`;
  };

  const areaSeries = [
    { name: 'Zona A', values: P6_POR_AREA.zonaA, color: LOOKER_COLORS.charcoal, showDots: true },
    { name: 'Zona B', values: P6_POR_AREA.zonaB, color: LOOKER_COLORS.ochre },
    { name: 'Zona C', values: P6_POR_AREA.zonaC, color: '#2B6CB0' },
    { name: 'Zona D', values: P6_POR_AREA.zonaD, color: '#94A3B8' },
  ].filter((s) => selectedZona === 'Todas' || s.name === selectedZona);

  const stackFactor =
    selectedTipoGasto === 'personal'
      ? 0.502
      : selectedTipoGasto === 'variable'
        ? 0.35
        : selectedTipoGasto === 'fijo'
          ? 0.031
          : 1;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto w-full">
        <LookerKpiCard label="Gasto Total" value={fmtKpiM(totalM)} />
        <LookerKpiCard label="Personal" value={fmtKpiM(personalM)} />
        <LookerKpiCard label="Gasto Fijo" value={fmtKpiM(fijoM)} />
        <LookerKpiCard label="Gasto Variable" value={fmtKpiM(variableM)} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard
          title="Ranking de Gastos por Concepto"
          activeFilter={Boolean(conceptoFilter)}
          onClearFilter={() => setConceptoFilter(null)}
        >
          <LookerHBarChart
            labelWidth={146}
            barHeight={12}
            maxVal={6200 * zf}
            selectedLabel={conceptoFilter ?? undefined}
            onSelect={(lbl) => setConceptoFilter((cur) => (cur === lbl ? null : lbl))}
            rows={P6_CONCEPTOS.map((c) => {
              const v = c.value * zf;
              const str = v.toLocaleString(isEn ? 'en-US' : 'es-AR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              });
              return {
                label: c.label,
                value: v,
                display: isEn ? `$${str}M` : `$ ${str} M`,
                color: c.dark ? LOOKER_COLORS.charcoal : LOOKER_COLORS.sand,
              };
            })}
          />
        </LookerCard>

        <LookerCard title="Evolución del Gasto Total">
          <LookerLineChart
            labels={P1_MODULOS_SERIES.labels}
            yMin={0}
            yMax={Math.max(120, Math.round(1750 * zf * stackFactor))}
            yTicks={4}
            formatY={fmtM}
            viewWidth={460}
            height={212}
            series={[
              {
                name: 'MONTO',
                values: P1_MODULOS_SERIES.monto.map((v) => Math.round(v * zf * stackFactor)),
                color: LOOKER_COLORS.charcoal,
                smooth: true,
                showDots: true,
              },
              {
                name: 'Tendencia',
                values: P1_MODULOS_SERIES.tendencia.map((v) => Math.round(v * zf * stackFactor)),
                color: LOOKER_COLORS.ochre,
                dashed: true,
              },
            ]}
          />
        </LookerCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard title="Evolución Mensual: Tipo de Gasto">
          <LookerBarChart
            labels={P6_TIPO_GASTO_STACK.map((d) => d.label)}
            yMax={Math.max(120, Math.round(1980 * zf))}
            yTicks={4}
            formatY={fmtM}
            topLabels={P6_TIPO_GASTO_STACK.map((d) => {
              const s =
                (selectedTipoGasto === 'Todos' || selectedTipoGasto === 'personal' ? d.personal : 0) +
                (selectedTipoGasto === 'Todos' || selectedTipoGasto === 'variable' ? d.variable : 0) +
                (selectedTipoGasto === 'Todos' || selectedTipoGasto === 'fijo' ? d.fijo : 0) +
                (selectedTipoGasto === 'Todos' ? d.otros + d.cmv : 0);
              return isEn ? `${Math.round(s * zf)}M` : `${Math.round(s * zf)} M`;
            })}
            viewWidth={490}
            height={210}
            legend={[
              { label: 'Personal', color: LOOKER_COLORS.charcoal },
              { label: 'Variable', color: '#B0863B' },
              { label: 'Fijo', color: '#64748B' },
              { label: 'Otros', color: '#CBD5E1' },
              { label: 'CMV', color: '#2B6CB0' },
            ]}
            bars={[
              {
                name: 'Personal',
                values: P6_TIPO_GASTO_STACK.map((d) =>
                  selectedTipoGasto === 'Todos' || selectedTipoGasto === 'personal'
                    ? Math.round(d.personal * zf)
                    : 0
                ),
                color: LOOKER_COLORS.charcoal,
              },
              {
                name: 'Variable',
                values: P6_TIPO_GASTO_STACK.map((d) =>
                  selectedTipoGasto === 'Todos' || selectedTipoGasto === 'variable'
                    ? Math.round(d.variable * zf)
                    : 0
                ),
                color: '#B0863B',
              },
              {
                name: 'Fijo',
                values: P6_TIPO_GASTO_STACK.map((d) =>
                  selectedTipoGasto === 'Todos' || selectedTipoGasto === 'fijo'
                    ? Math.round(d.fijo * zf)
                    : 0
                ),
                color: '#64748B',
              },
              {
                name: 'Otros',
                values: P6_TIPO_GASTO_STACK.map((d) =>
                  selectedTipoGasto === 'Todos' ? Math.round(d.otros * zf) : 0
                ),
                color: '#CBD5E1',
              },
              {
                name: 'CMV',
                values: P6_TIPO_GASTO_STACK.map((d) =>
                  selectedTipoGasto === 'Todos' ? Math.round(d.cmv * zf) : 0
                ),
                color: '#2B6CB0',
              },
            ]}
          />
        </LookerCard>

        <LookerCard title="Evolución del Gasto Total por Área">
          <LookerLineChart
            labels={P6_POR_AREA.labels}
            yMin={0}
            yMax={180}
            yTicks={4}
            formatY={fmtM}
            viewWidth={460}
            height={208}
            series={areaSeries}
          />
        </LookerCard>
      </div>
    </div>
  );
}

export function LookerPage7() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [slaFilter, setSlaFilter] = useState<string | null>(null);
  const [otdFilter, setOtdFilter] = useState<string | null>(null);
  const [dayFilter, setDayFilter] = useState<string | null>(null);

  const fmtK = (v: number) =>
    v === 0 ? '0' : isEn ? `${Math.round(v / 1000)}k` : `${Math.round(v / 1000)} mil`;

  const slaFactor = slaFilter
    ? (P7_SLA_DONUT.find((s) => s.label === slaFilter)?.value ?? 100) / 100
    : 1;
  const otdFactor = otdFilter
    ? (P7_OTD_BARS.find((o) => o.label === otdFilter)?.value ?? 35365) /
      P7_OTD_BARS.reduce((s, o) => s + o.value, 0)
    : 1;
  const factor = slaFactor * otdFactor;

  const totalPed = Math.round(40000 * factor);
  const delivered = Math.round(25500 * factor);
  const pending = Math.round(14100 * factor);
  const failed = Math.round(460 * factor);
  const onTimePct =
    otdFilter === 'A tiempo'
      ? 100
      : otdFilter === 'Demorado'
        ? 0
        : slaFilter === 'En rango'
          ? 74.2
          : slaFilter === 'Fuera de rango'
            ? 14.8
            : 49.9;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <LookerKpiCard compact label="Pedidos Totales" value={isEn ? `${(totalPed / 1000).toFixed(1)}k` : `${(totalPed / 1000).toFixed(1).replace('.', ',')} mil`} />
        <LookerKpiCard compact label="Entregados" value={isEn ? `${(delivered / 1000).toFixed(1)}k` : `${(delivered / 1000).toFixed(1).replace('.', ',')} mil`} valueColor={LOOKER_COLORS.forest} />
        <LookerKpiCard compact label="Pendientes" value={isEn ? `${(pending / 1000).toFixed(1)}k` : `${(pending / 1000).toFixed(1).replace('.', ',')} mil`} valueColor={LOOKER_COLORS.ochre} />
        <LookerKpiCard compact label="Fallidos" value={String(failed)} valueColor={LOOKER_COLORS.terracotta} />
        <LookerKpiCard compact label="Entregas A Tiempo" value={isEn ? `${onTimePct.toFixed(1)}%` : `${onTimePct.toFixed(1).replace('.', ',')} %`} />
        <LookerKpiCard compact label="Ahorro Kms" value={isEn ? `${((2.8 * factor)).toFixed(1)}k` : `${((2.8 * factor)).toFixed(1).replace('.', ',')} mil`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard title="Entregas a Tiempo">
          <LookerLineChart
            labels={P7_ENTREGAS_HIST.labels}
            yMin={0}
            yMax={100}
            yTicks={4}
            formatY={(v) => `${Math.round(v)}%`}
            viewWidth={450}
            height={206}
            series={[
              {
                name: 'A Tiempo',
                values: P7_ENTREGAS_HIST.valores.map((v) =>
                  Math.min(99, Math.max(5, Math.round(v * (otdFilter === 'A tiempo' ? 1.25 : otdFilter === 'Demorado' ? 0.52 : 1))))
                ),
                color: LOOKER_COLORS.charcoal,
                strokeWidth: 1.6,
              },
              {
                name: 'Tendencia',
                values: P7_ENTREGAS_HIST.tendencia,
                color: LOOKER_COLORS.ochre,
                strokeWidth: 1.8,
              },
            ]}
          />
        </LookerCard>

        <LookerCard
          title="Entregas a Tiempo y Paradas Totales"
          activeFilter={Boolean(dayFilter)}
          onClearFilter={() => setDayFilter(null)}
        >
          <LookerComboChart
            barLabel="Paradas Totales"
            lineLabel="A tiempo"
            barMax={330}
            lineMax={100}
            formatBar={(v) => String(v)}
            formatLine={(v) => `${Math.round(v)}%`}
            viewWidth={460}
            height={206}
            selectedLabel={dayFilter ?? undefined}
            onSelect={(lbl) => setDayFilter((cur) => (cur === lbl ? null : lbl))}
            items={P7_PARADAS_10D.map((d) => ({
              label: d.label,
              bar: Math.round(d.paradas * (slaFilter ? Math.max(0.45, slaFactor) : 1)),
              line: d.aTiempo,
              isMax: d.isMax,
            }))}
          />
        </LookerCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard
          title="Cumplimiento de Ventana Horaria (SLA)"
          activeFilter={Boolean(slaFilter)}
          onClearFilter={() => setSlaFilter(null)}
        >
          <div className="my-auto">
            <LookerDonutChart
              slices={P7_SLA_DONUT}
              size={136}
              strokeWidth={27}
              selectedLabel={slaFilter ?? undefined}
              onSelect={(lbl) => setSlaFilter((cur) => (cur === lbl ? null : lbl))}
            />
          </div>
        </LookerCard>

        <LookerCard
          title="Puntualidad de Hoja de Ruta (OTD)"
          activeFilter={Boolean(otdFilter)}
          onClearFilter={() => setOtdFilter(null)}
        >
          <LookerBarChart
            labels={P7_OTD_BARS.map((d) => d.label)}
            yMax={18500}
            yTicks={4}
            formatY={fmtK}
            topLabels={P7_OTD_BARS.map((d) => locNum(d.display, isEn))}
            viewWidth={420}
            height={200}
            selectedLabel={otdFilter ?? undefined}
            onSelect={(lbl) => setOtdFilter((cur) => (cur === lbl ? null : lbl))}
            bars={[
              {
                name: 'Viajes',
                values: P7_OTD_BARS.map((d) => d.value),
                color: LOOKER_COLORS.forest,
                colors: P7_OTD_BARS.map((d) => d.color),
              },
            ]}
          />
        </LookerCard>
      </div>
    </div>
  );
}

export function LookerPage8({
  selectedPlanta,
  onPlantaChange,
}: {
  selectedPlanta: string;
  onPlantaChange?: (v: string) => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [sectorFilter, setSectorFilter] = useState<string | null>(null);

  const plantaRows =
    selectedPlanta === 'Todas'
      ? P8_SALIDA_PLANTA
      : P8_SALIDA_PLANTA.filter((p) => p.label === selectedPlanta);

  const plantaMatch = P8_SALIDA_PLANTA.find((p) => p.label === selectedPlanta);
  const sectorMatch = P8_SALIDA_SECTOR.find((s) => s.label === sectorFilter);

  const pf = selectedPlanta === 'Todas' ? 1 : 0.24;
  const sf = sectorFilter ? 0.26 : 1;
  const scale = pf * sf;

  const citaciones = selectedPlanta === 'Todas' && !sectorFilter ? 2109 : Math.max(24, Math.round(2109 * scale));
  const tms = selectedPlanta === 'Todas' && !sectorFilter ? 1887 : Math.max(20, Math.round(1887 * scale));
  const coincPct = plantaMatch ? Math.min(92, 54 + plantaMatch.value * 0.45) : 61.88;
  const salidaPct = plantaMatch ? plantaMatch.value : sectorMatch ? sectorMatch.value : 28.05;
  const cargaPct = plantaMatch ? Math.min(92, 41 + plantaMatch.value * 0.55) : 49.78;
  const slaPct = sectorMatch ? Math.min(98, 86 + sectorMatch.value * 0.14) : 91.65;

  const fmtPct = (v: number) =>
    isEn ? `${v.toFixed(2)}%` : `${v.toFixed(2).replace('.', ',')} %`;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <LookerKpiCard compact label="Citaciones" value={citaciones.toLocaleString(isEn ? 'en-US' : 'es-AR')} />
        <LookerKpiCard compact label="TMS" value={tms.toLocaleString(isEn ? 'en-US' : 'es-AR')} />
        <LookerKpiCard compact label="% Coincidencia" value={fmtPct(coincPct)} />
        <LookerKpiCard compact label="% Salida <= 60m" value={fmtPct(salidaPct)} />
        <LookerKpiCard compact label="% Carga Planta" value={fmtPct(cargaPct)} />
        <LookerKpiCard compact label="% SLA Ventana" value={fmtPct(slaPct)} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard title="Evolución: Citaciones vs. TMS">
          <LookerLineChart
            labels={P8_CITACIONES_TMS.labels}
            yMin={0}
            yMax={40}
            yTicks={4}
            viewWidth={450}
            height={208}
            series={[
              { name: 'Viajes Coincidentes', values: P8_CITACIONES_TMS.coincidentes, color: LOOKER_COLORS.forest, strokeWidth: 1.6 },
              { name: 'Total Citaciones', values: P8_CITACIONES_TMS.citaciones, color: LOOKER_COLORS.ochre, strokeWidth: 1.6 },
              { name: 'Total TMS', values: P8_CITACIONES_TMS.tms, color: LOOKER_COLORS.charcoal, strokeWidth: 1.6 },
            ]}
          />
        </LookerCard>

        <LookerCard title="SLA Ventana vs. OTD">
          <LookerLineChart
            labels={P8_SLA_OTD.labels}
            yMin={0}
            yMax={105}
            yTicks={4}
            formatY={(v) => `${Math.round(v)}%`}
            rightYMin={0}
            rightYMax={80}
            formatRightY={(v) => `${Math.round(v)}%`}
            viewWidth={450}
            height={208}
            series={[
              { name: '% SLA Ventana Promedio', values: P8_SLA_OTD.sla, color: LOOKER_COLORS.ochre, strokeWidth: 1.7, axis: 'left' },
              { name: '% On-Time Delivery', values: P8_SLA_OTD.otd, color: LOOKER_COLORS.charcoal, strokeWidth: 1.5, axis: 'right' },
            ]}
          />
        </LookerCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <LookerCard
          title="Salida por Planta ≤ 60 min (Sector)"
          activeFilter={Boolean(sectorFilter)}
          onClearFilter={() => setSectorFilter(null)}
        >
          <LookerHBarChart
            labelWidth={84}
            barHeight={14}
            maxVal={60}
            selectedLabel={sectorFilter ?? undefined}
            onSelect={(lbl) => setSectorFilter((cur) => (cur === lbl ? null : lbl))}
            rows={P8_SALIDA_SECTOR.map((s) => ({
              label: s.label,
              value: s.value,
              display: fmtPct(s.value),
              color:
                s.tone === 'accent'
                  ? LOOKER_COLORS.ochre
                  : s.tone === 'alert'
                    ? LOOKER_COLORS.terracotta
                    : LOOKER_COLORS.sand,
            }))}
          />
        </LookerCard>

        <LookerCard
          title="Salida por Planta ≤ 60 min (Plantas)"
          activeFilter={selectedPlanta !== 'Todas'}
          onClearFilter={() => onPlantaChange?.('Todas')}
        >
          <LookerHBarChart
            labelWidth={110}
            barHeight={14}
            maxVal={40}
            selectedLabel={selectedPlanta === 'Todas' ? undefined : selectedPlanta}
            onSelect={(lbl) => onPlantaChange?.(selectedPlanta === lbl ? 'Todas' : lbl)}
            rows={plantaRows.map((p) => ({
              label: p.label,
              value: p.value,
              display: fmtPct(p.value),
              color: p.tone === 'alert' ? LOOKER_COLORS.terracotta : LOOKER_COLORS.sand,
            }))}
          />
        </LookerCard>
      </div>
    </div>
  );
}

export function LookerPage9({
  selectedPlanta,
  onPlantaChange,
}: {
  selectedPlanta: string;
  onPlantaChange?: (v: string) => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const rows =
    selectedPlanta === 'Todas'
      ? P9_DOMINIOS
      : P9_DOMINIOS.filter((r) => r.planta === selectedPlanta);

  const sharePct =
    selectedPlanta === 'Todas'
      ? 1
      : (P9_PLANTA_DONUT.find((p) => p.label === selectedPlanta)?.value ?? 33) / 100;

  const gastoM = selectedPlanta === 'Todas' ? 221.4 : 221.4 * sharePct;
  const volK = selectedPlanta === 'Todas' ? 87.8 : 87.8 * sharePct;
  const rowLitros = rows.reduce((s, r) => s + parseArNum(r.litros), 0);
  const rowImporte = rows.reduce((s, r) => s + parseArNum(r.importe), 0);
  const rowKms = rows.reduce((s, r) => s + parseArNum(r.kms), 0);
  const avgPrice = rowLitros > 0 ? rowImporte / rowLitros : 2679.87;
  const ticketsPct =
    selectedPlanta === 'PLANTA A'
      ? 99.12
      : selectedPlanta === 'PLANTA B'
        ? 97.84
        : selectedPlanta === 'PLANTA C'
          ? 98.41
          : 98.36;

  const fmtK = (v: number) =>
    v >= 1000
      ? isEn
        ? `${(v / 1000).toFixed(1)}k`
        : `${(v / 1000).toFixed(1).replace('.', ',')} mil`
      : String(Math.round(v));

  const fmtNumDec = (v: number, d = 2) =>
    v.toLocaleString(isEn ? 'en-US' : 'es-AR', {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    });

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto w-full">
        <LookerKpiCard
          label="Gasto Total"
          value={isEn ? `${gastoM.toFixed(1)}M` : `${gastoM.toFixed(1).replace('.', ',')} M`}
        />
        <LookerKpiCard
          label="Volumen (L)"
          value={isEn ? `${volK.toFixed(1)}k` : `${volK.toFixed(1).replace('.', ',')} mil`}
        />
        <LookerKpiCard
          label="Precio Promedio / Litro"
          value={
            selectedPlanta === 'Todas'
              ? isEn
                ? '2.5k'
                : '2,5 mil'
              : isEn
                ? `${(avgPrice / 1000).toFixed(2)}k`
                : `${(avgPrice / 1000).toFixed(2).replace('.', ',')} mil`
          }
        />
        <LookerKpiCard
          label="Tickets Recibidos"
          value={isEn ? `${ticketsPct.toFixed(2)}%` : `${ticketsPct.toFixed(2).replace('.', ',')} %`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <LookerCard title="Litros vs. Importe" className="lg:col-span-7">
          <LookerComboChart
            barLabel="Litros"
            lineLabel="Importe"
            barMax={Math.max(12000, Math.round(46000 * sharePct))}
            lineMax={Math.max(30, Math.round(110 * sharePct))}
            showRightAxis
            formatBar={fmtK}
            formatLine={(v) => (v === 0 ? '0' : isEn ? `${Math.round(v)}M` : `${Math.round(v)} M`)}
            formatRightAxis={(v) => (v === 0 ? '0' : isEn ? `${Math.round(v / 1000)}k` : `${Math.round(v / 1000)} mil`)}
            viewWidth={500}
            height={212}
            items={P9_COMBO.map((d) => ({
              label: d.label,
              bar: Math.round(d.litros * sharePct),
              line: Number((d.importe * sharePct).toFixed(1)),
              isMax: d.isMax,
            }))}
          />
        </LookerCard>

        <LookerCard
          title="Consumo por Planta"
          className="lg:col-span-5"
          activeFilter={selectedPlanta !== 'Todas'}
          onClearFilter={() => onPlantaChange?.('Todas')}
        >
          <div className="my-auto">
            <LookerDonutChart
              slices={P9_PLANTA_DONUT}
              size={136}
              strokeWidth={27}
              selectedLabel={selectedPlanta === 'Todas' ? undefined : selectedPlanta}
              onSelect={(lbl) => onPlantaChange?.(selectedPlanta === lbl ? 'Todas' : lbl)}
            />
          </div>
        </LookerCard>
      </div>

      <LookerCard title="Detalle por Dominio">
        <div className="overflow-x-auto">
          <table className="w-full text-[11px] border-collapse">
            <thead className="bg-[#EEF3F8]">
              <tr className="border-b border-[#CBD5E1] text-[#334155]">
                <th className="text-left py-2 px-2.5 font-semibold">Dominio</th>
                <th className="text-right py-2 px-2.5 font-semibold">Litros</th>
                <th className="text-right py-2 px-2.5 font-semibold">Importe</th>
                <th className="text-right py-2 px-2.5 font-semibold">Precio Promedio / Litro</th>
                <th className="text-right py-2 px-2.5 font-semibold">Kilómetros recorridos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {rows.map((r) => (
                <tr key={r.dominio} className="even:bg-[#F7FAFC] hover:bg-[#EBF1F8] transition-colors">
                  <td className="py-1.5 px-2.5 font-mono font-semibold text-[#123052]">{r.dominio}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums text-[#0F172A]">{locNum(r.litros, isEn)}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums text-[#0F172A]">{locNum(r.importe, isEn)}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums text-[#475569]">{locNum(r.precio, isEn)}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums text-[#475569]">{locNum(r.kms, isEn)}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-[#64748B]">
                    Sin registros para esta planta.
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#94A3B8] font-bold text-[#0F172A] bg-[#E8EEF5]">
                <td className="py-1.5 px-2.5">Total</td>
                <td className="py-1.5 px-2.5 text-right tabular-nums">
                  {selectedPlanta === 'Todas' ? locNum('76.625,57', isEn) : fmtNumDec(rowLitros)}
                </td>
                <td className="py-1.5 px-2.5 text-right tabular-nums">
                  {selectedPlanta === 'Todas' ? locNum('205.246.509,89', isEn) : fmtNumDec(rowImporte)}
                </td>
                <td className="py-1.5 px-2.5 text-right tabular-nums">
                  {selectedPlanta === 'Todas' ? locNum('2.679,87', isEn) : fmtNumDec(avgPrice)}
                </td>
                <td className="py-1.5 px-2.5 text-right tabular-nums">
                  {selectedPlanta === 'Todas' ? locNum('4.401.684,9', isEn) : fmtNumDec(rowKms, 1)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div className="text-right text-[10px] text-[#64748B] pt-1.5 tabular-nums">
          1 – {rows.length} / {selectedPlanta === 'Todas' ? 23 : rows.length}
        </div>
      </LookerCard>
    </div>
  );
}
