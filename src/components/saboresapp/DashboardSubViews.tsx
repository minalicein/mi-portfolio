import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FilterX,
  MapPin,
  Package,
  Search,
  Timer,
  Truck,
  Users,
} from 'lucide-react';
import {
  APP_COLORS,
  AUSENCIAS_DIA,
  AUSENTES_MOTIVO,
  DETENCIONES_LOCAL_TURNO,
  DETENCIONES_PATENTES,
  DETENCIONES_SERIES,
  DETENCIONES_UBICACION,
  HE_CATEGORIA,
  HE_LOGISTICA,
  HE_PERIODO,
  HE_TOP_PERSONAL,
  HE_TURNO,
  PRESENTISMO_EMPLEADOS,
  PRESENTISMO_PUNTUALIDAD,
  PRESENTISMO_TREND_12D,
  QUADMINDS_COMBO_10D,
  QUADMINDS_FALLAS,
  QUADMINDS_OTD,
  QUADMINDS_PEDIDOS,
  QUADMINDS_SLA,
  QUADMINDS_TREND,
  type DashboardSubTab,
} from '../../data/saboresAppData';
import {
  AppCard,
  AppDonut,
  AppHorizontalBars,
  AppKpi,
  AppLineChart,
  AppStackedBars,
  AppToggleGroup,
} from './AppPrimitives';

export function DashboardSubViews({
  subTab,
  onSubTabChange,
}: {
  subTab: DashboardSubTab;
  onSubTabChange: (t: DashboardSubTab) => void;
}) {
  // P2 Presentismo state
  const [presTol, setPresTol] = useState<'0m' | '±5m' | '±10m'>('0m');
  const [presMeta, setPresMeta] = useState<'0,5h' | '1,0h' | '1,5h'>('1,0h');
  const [presSearch, setPresSearch] = useState('');
  const [presSede, setPresSede] = useState('Todas');

  // P3 Horas Extra state
  const [heTopLimit, setHeTopLimit] = useState<'10' | '15'>('10');
  const [heResumenMode, setHeResumenMode] = useState<'cat' | 'emp'>('cat');
  const [heSearch, setHeSearch] = useState('');

  // P4 Detenciones state
  const [detSearch, setDetSearch] = useState('');
  const [detOp, setDetOp] = useState('Todas');

  // P5 QuadMinds state
  const [qmSearch, setQmSearch] = useState('');
  const [qmSlaFilter, setQmSlaFilter] = useState<string>('Todos');

  const metaVal = presMeta === '0,5h' ? 0.5 : presMeta === '1,5h' ? 1.5 : 1.0;

  const filteredPresEmp = useMemo(
    () =>
      PRESENTISMO_EMPLEADOS.filter(
        (e) =>
          (presSede === 'Todas' || e.sede === presSede) &&
          (e.name.toLowerCase().includes(presSearch.toLowerCase()) ||
            e.sede.toLowerCase().includes(presSearch.toLowerCase()))
      ),
    [presSede, presSearch]
  );

  const filteredDetPat = useMemo(
    () =>
      DETENCIONES_PATENTES.filter(
        (p) =>
          (detOp === 'Todas' || p.op === detOp) &&
          (p.dominio.toLowerCase().includes(detSearch.toLowerCase()) ||
            p.op.toLowerCase().includes(detSearch.toLowerCase()))
      ),
    [detOp, detSearch]
  );

  const filteredQmPed = useMemo(
    () =>
      QUADMINDS_PEDIDOS.filter(
        (p) =>
          (qmSlaFilter === 'Todos' || p.sla === qmSlaFilter) &&
          p.cliente.toLowerCase().includes(qmSearch.toLowerCase())
      ),
    [qmSearch, qmSlaFilter]
  );

  const headers: Record<DashboardSubTab, { title: string; desc: string }> = {
    presentismo: {
      title: 'Dashboard · Presentismo',
      desc: 'Monitoreo de asistencia, tardanzas, ausentismo y horas extra',
    },
    'horas-extra': {
      title: 'Dashboard · Horas Extra',
      desc: 'Desglose al 50% y 100%, evolución mensual, turnos y ranking',
    },
    detenciones: {
      title: 'Dashboard · Detenciones',
      desc: 'Control de inactividad vehicular por día, ubicación, turno y patente',
    },
    quadminds: {
      title: 'Dashboard · QuadMinds',
      desc: 'Seguimiento de entregas a tiempo, cumplimiento de ventanas horarias y OTD',
    },
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* Header + Sub-tabs */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-headline font-bold text-xl text-[#1E252B] leading-tight">
            {headers[subTab].title}
          </h3>
          <p className="text-[11.5px] text-[#5F6A72] mt-0.5">{headers[subTab].desc}</p>
        </div>
        <AppToggleGroup<DashboardSubTab>
          value={subTab}
          onChange={onSubTabChange}
          options={[
            { id: 'presentismo', label: 'Presentismo' },
            { id: 'horas-extra', label: 'Horas Extra' },
            { id: 'detenciones', label: 'Detenciones' },
            { id: 'quadminds', label: 'QuadMinds' },
          ]}
        />
      </div>

      {/* ── P2: PRESENTISMO ── */}
      {subTab === 'presentismo' && (
        <div className="flex flex-col gap-3.5">
          {/* Filter bar */}
          <div className="flex flex-wrap items-end justify-between gap-2.5 rounded-xl border border-[#1E252B]/10 bg-white/60 px-3 py-2.5">
            <div className="flex flex-wrap items-end gap-2.5">
              <label className="flex flex-col gap-0.5">
                <span className="font-label text-[9px] uppercase text-[#6B767E]">Sede</span>
                <select
                  value={presSede}
                  onChange={(e) => setPresSede(e.target.value)}
                  className="bg-white/90 border border-[#1E252B]/15 rounded-md px-2.5 py-1 text-[11px] text-[#1E252B]"
                >
                  <option value="Todas">Todas las sedes</option>
                  <option value="Planta Norte">Planta Norte</option>
                  <option value="Planta Sur">Planta Sur</option>
                  <option value="Planta Oeste">Planta Oeste</option>
                </select>
              </label>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[9px] uppercase text-[#6B767E]">Tolerancia</span>
                <AppToggleGroup options={[{ id: '0m', label: '0m' }, { id: '±5m', label: '±5m' }, { id: '±10m', label: '±10m' }]} value={presTol} onChange={setPresTol} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setPresSede('Todas');
                setPresSearch('');
                setPresTol('0m');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#1E252B]/12 bg-white/70 text-[10.5px] font-medium text-[#4F5A62] hover:text-[#1E252B] cursor-pointer"
            >
              <FilterX className="w-3.5 h-3.5" aria-hidden="true" />
              Limpiar filtros
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2.5">
            <AppKpi label="Tasa Presentismo" value="91,3 %" sub="5.655 presentes" delta="+0,1%" deltaTone="good" barColor={APP_COLORS.emerald} barPct={91.3} icon={<Users className="w-3.5 h-3.5" />} />
            <AppKpi label="Tasa Tardanzas" value="54,6 %" sub={`tol. ${presTol}`} delta="+1,7%" deltaTone="bad" barColor={APP_COLORS.terracotta} barPct={54.6} icon={<Clock className="w-3.5 h-3.5" />} />
            <AppKpi label="Promedio H.E" value="0,63 h" sub="por jornada" delta="+2,2%" deltaTone="bad" barColor={APP_COLORS.gold} barPct={63} icon={<Timer className="w-3.5 h-3.5" />} />
            <AppKpi label="Total H.E" value="3.550 h" sub="538 ausencias" delta="+0,8%" deltaTone="bad" barColor={APP_COLORS.gold} barPct={72} icon={<Clock className="w-3.5 h-3.5" />} />
            <AppKpi label="Ayudantes / Chofer" value="2,06" sub="ratio dotación" delta="+1,2%" deltaTone="good" barColor={APP_COLORS.emerald} barPct={68} icon={<Truck className="w-3.5 h-3.5" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-3">
            <AppCard title="Tendencia Temporal" subtitle="Presentismo vs. Tardanzas (últimos 12 días)">
              <AppLineChart
                labels={PRESENTISMO_TREND_12D.labels}
                series={[
                  { name: 'Presentismo', color: APP_COLORS.slate, data: PRESENTISMO_TREND_12D.presentismo, area: true },
                  { name: 'Tardanzas', color: APP_COLORS.terracotta, data: PRESENTISMO_TREND_12D.tardanzas, dashed: true },
                ]}
              />
            </AppCard>
            <AppCard title="Estado de Puntualidad" subtitle={`Tolerancia seleccionada: ${presTol}`}>
              <AppDonut
                items={PRESENTISMO_PUNTUALIDAD[presTol]}
                centerTop="Registros"
                centerValue="5.655"
                centerBottom="evaluadas"
              />
            </AppCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AppCard title="Ausentes por Motivo" subtitle="538 ausencias registradas">
              <AppStackedBars
                labels={AUSENTES_MOTIVO.map((m) => m.label)}
                segments={[{ name: 'Casos', color: APP_COLORS.slate, values: AUSENTES_MOTIVO.map((m) => m.value) }]}
                showLegend={false}
                height={148}
              />
              <div className="grid grid-cols-4 gap-1 mt-2 text-center">
                {AUSENTES_MOTIVO.map((m) => (
                  <span key={m.label} className="font-label text-[9px] text-[#5F6A72] truncate">
                    <span className="inline-block w-2 h-2 rounded-sm mr-1 align-middle" style={{ backgroundColor: m.color }} />
                    {m.value}
                  </span>
                ))}
              </div>
            </AppCard>
            <AppCard title="Ausencias por Día" subtitle="Distribución semanal (pico Miércoles: 87)">
              <div className="flex flex-col w-full min-w-0">
                <div className="relative h-[132px] border-b border-[#1E252B]/15 pt-5">
                  <div className="pointer-events-none absolute inset-x-0 top-5 bottom-0">
                    {[0.25, 0.5, 0.75, 1].map((f) => (
                      <div
                        key={f}
                        className="absolute inset-x-0 border-t border-dashed border-[#1E252B]/[0.07]"
                        style={{ bottom: `${f * 100}%` }}
                      />
                    ))}
                  </div>
                  <div className="relative z-10 h-full flex items-end justify-between gap-2 px-1">
                    {AUSENCIAS_DIA.map((d) => {
                      const pct = Math.min(100, Math.max(4, (d.value / 100) * 100));
                      return (
                        <div key={d.label} className="relative flex-1 h-full flex flex-col items-center justify-end min-w-0">
                          <span
                            className="pointer-events-none absolute font-label text-[9px] font-semibold text-[#1E252B] tabular-nums leading-none pb-1"
                            style={{ bottom: `${pct}%` }}
                          >
                            {d.value}
                          </span>
                          <div
                            className="w-full max-w-[34px] rounded-t-sm transition-all duration-300"
                            style={{
                              height: `${pct}%`,
                              backgroundColor: d.highlight ? APP_COLORS.gold : APP_COLORS.slate,
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2 px-1 pt-1.5">
                  {AUSENCIAS_DIA.map((d) => (
                    <span key={d.label} className="flex-1 text-center font-label text-[9px] text-[#5F6A72] truncate">
                      {d.label}
                    </span>
                  ))}
                </div>
              </div>
            </AppCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.35fr] gap-3">
            <AppCard
              title="Promedio H.E por Turno"
              action={
                <AppToggleGroup
                  value={presMeta}
                  onChange={setPresMeta}
                  options={[
                    { id: '0,5h', label: '0,5h' },
                    { id: '1,0h', label: '1,0h' },
                    { id: '1,5h', label: '1,5h' },
                  ]}
                />
              }
            >
              <div className="flex flex-col w-full min-w-0">
                <div className="relative h-[136px] border-b border-[#1E252B]/15 pt-5">
                  <div className="pointer-events-none absolute inset-x-0 top-5 bottom-0">
                    {[0.25, 0.5, 0.75, 1].map((f) => (
                      <div
                        key={f}
                        className="absolute inset-x-0 border-t border-dashed border-[#1E252B]/[0.07]"
                        style={{ bottom: `${f * 100}%` }}
                      />
                    ))}
                    <div
                      className="absolute left-0 right-0 border-t border-dashed border-[#966C1E]/80 flex justify-end z-20"
                      style={{ bottom: `${Math.min(100, (metaVal / 1.6) * 100)}%` }}
                    >
                      <span className="font-label text-[8.5px] font-semibold bg-[#212A31] text-[#E9CE8B] px-1.5 py-0.5 rounded -translate-y-1/2">
                        Meta {presMeta}
                      </span>
                    </div>
                  </div>
                  <div className="relative z-10 h-full flex items-end justify-around gap-4 px-2">
                    {HE_TURNO.map((t) => {
                      const pct = Math.min(100, Math.max(4, (t.value / 1.6) * 100));
                      return (
                        <div key={t.label} className="relative flex flex-col items-center justify-end h-full w-12">
                          <span
                            className="pointer-events-none absolute font-label text-[9px] font-semibold text-[#1E252B] tabular-nums whitespace-nowrap leading-none pb-1"
                            style={{ bottom: `${pct}%` }}
                          >
                            {t.value.toFixed(2).replace('.', ',')} h
                          </span>
                          <div
                            className="w-8 rounded-t-sm"
                            style={{
                              height: `${pct}%`,
                              backgroundColor: t.color,
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-start justify-around gap-4 px-2 pt-1.5">
                  {HE_TURNO.map((t) => (
                    <span key={t.label} className="w-12 text-center font-label text-[9.5px] text-[#5F6A72]">
                      {t.label}
                    </span>
                  ))}
                </div>
              </div>
            </AppCard>

            <AppCard
              title="Presentismo por Empleado"
              subtitle={`${filteredPresEmp.length} en vista · 68 pers.`}
              action={
                <div className="relative">
                  <Search className="w-3 h-3 text-[#6B767E] absolute left-2 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="text"
                    value={presSearch}
                    onChange={(e) => setPresSearch(e.target.value)}
                    placeholder="Buscar empleado o sede..."
                    className="pl-6 pr-2.5 py-1 text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 text-[#1E252B] w-44"
                  />
                </div>
              }
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-[#1E252B]/10 font-label text-[9.5px] uppercase text-[#6B767E]">
                      <th className="py-1.5 pr-2">Empleado</th>
                      <th className="py-1.5 pr-2">Puesto · Sede</th>
                      <th className="py-1.5 pr-2">Presentismo</th>
                      <th className="py-1.5 text-right">Aus.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E252B]/[0.06]">
                    {filteredPresEmp.map((e) => (
                      <tr key={e.name} className="hover:bg-[#1E252B]/[0.025]">
                        <td className="py-1.5 pr-2 font-semibold text-[#1E252B] whitespace-nowrap">{e.name}</td>
                        <td className="py-1.5 pr-2 text-[10px] text-[#5F6A72] whitespace-nowrap">
                          {e.role} · {e.sede}
                        </td>
                        <td className="py-1.5 pr-2">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 rounded-full bg-[#1E252B]/10 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${e.pct}%`,
                                  backgroundColor: e.pct >= 90 ? APP_COLORS.emerald : APP_COLORS.gold,
                                }}
                              />
                            </div>
                            <span className="font-label text-[10px] tabular-nums text-[#1E252B]">
                              {e.pct.toFixed(1).replace('.', ',')}%
                            </span>
                          </div>
                        </td>
                        <td className="py-1.5 text-right font-label text-[10.5px] font-semibold text-[#1E252B] tabular-nums">
                          {e.aus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AppCard>
          </div>
        </div>
      )}

      {/* ── P3: HORAS EXTRA ── */}
      {subTab === 'horas-extra' && (
        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2.5">
            <AppKpi label="H.E Totales" value="5.754 h" sub="dic vs nov 2026" delta="-5,2%" deltaTone="good" barColor={APP_COLORS.slate} barPct={80} icon={<Clock className="w-3.5 h-3.5" />} />
            <AppKpi label="H.E al 50%" value="4.930 h" sub="del total" delta="85,7%" deltaTone="neutral" barColor={APP_COLORS.slate} barPct={85.7} icon={<Timer className="w-3.5 h-3.5" />} />
            <AppKpi label="H.E al 100%" value="824 h" sub="recargo doble" delta="14,3%" deltaTone="neutral" barColor={APP_COLORS.terracotta} barPct={24} icon={<AlertTriangle className="w-3.5 h-3.5" />} />
            <AppKpi label="Horas Pagadas" value="2.796 h" sub="cobertura liquidada" delta="49%" deltaTone="good" barColor={APP_COLORS.emerald} barPct={49} icon={<CheckCircle2 className="w-3.5 h-3.5" />} />
            <AppKpi label="Promedio / Persona" value="76,7 h" sub="75 con H.E · Bco: 2.958h" barColor={APP_COLORS.gold} barPct={76} icon={<Users className="w-3.5 h-3.5" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-3">
            <AppCard title="H.E por Período" subtitle="Desglose mensual al 50% y 100%">
              <AppStackedBars
                labels={HE_PERIODO.map((p) => p.label)}
                segments={[
                  { name: '50%', color: APP_COLORS.slate, values: HE_PERIODO.map((p) => p.s50) },
                  { name: '100%', color: APP_COLORS.terracotta, values: HE_PERIODO.map((p) => p.s100) },
                ]}
              />
            </AppCard>
            <AppCard title="Distribución por Turno" subtitle="TD vs. TN">
              <AppDonut
                items={[
                  { label: 'Turno TD', value: 3037, pct: '52,8%', count: '3.037 h', color: APP_COLORS.charcoal },
                  { label: 'Turno TN', value: 2717, pct: '47,2%', count: '2.717 h', color: APP_COLORS.gold },
                ]}
                centerTop="Total H.E"
                centerValue="5.754"
                centerBottom="horas extra"
              />
            </AppCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AppCard title="H.E por Categoría" subtitle="Carga acumulada del período">
              <AppStackedBars
                labels={HE_CATEGORIA.map((c) => c.label)}
                segments={[
                  { name: '50%', color: APP_COLORS.charcoal, values: HE_CATEGORIA.map((c) => c.s50) },
                  { name: '100%', color: APP_COLORS.terracotta, values: HE_CATEGORIA.map((c) => c.s100) },
                ]}
              />
            </AppCard>
            <AppCard title="Comparativa por Logística" subtitle="Horas al 50% y 100% por planta">
              <AppStackedBars
                labels={HE_LOGISTICA.map((l) => l.label)}
                segments={[
                  { name: 'H.E al 50%', color: APP_COLORS.gold, values: HE_LOGISTICA.map((l) => l.s50) },
                  { name: 'H.E al 100%', color: APP_COLORS.charcoal, values: HE_LOGISTICA.map((l) => l.s100) },
                ]}
              />
            </AppCard>
          </div>

          <AppCard
            title="Top Personal con Mayor Carga de H.E"
            action={
              <AppToggleGroup
                value={heTopLimit}
                onChange={setHeTopLimit}
                options={[
                  { id: '10', label: 'Top 10' },
                  { id: '15', label: 'Top 15' },
                ]}
              />
            }
          >
            <div className="flex flex-col gap-1.5">
              {HE_TOP_PERSONAL.slice(0, heTopLimit === '10' ? 10 : 15).map((p) => {
                const total = p.s50 + p.s100;
                return (
                  <div key={p.name} className="grid grid-cols-[minmax(90px,125px)_minmax(48px,1fr)_44px] items-center gap-2.5 min-w-0">
                    <span className="text-[10px] font-semibold text-[#3C464E] truncate">{p.name}</span>
                    <div className="h-3.5 rounded-sm bg-[#1E252B]/[0.06] overflow-hidden flex min-w-0">
                      <div style={{ width: `${Math.min(100, (p.s50 / 130) * 100)}%`, backgroundColor: APP_COLORS.slate }} />
                      <div style={{ width: `${Math.min(Math.max(0, 100 - (p.s50 / 130) * 100), (p.s100 / 130) * 100)}%`, backgroundColor: APP_COLORS.terracotta }} />
                    </div>
                    <span className="font-label text-[10px] font-semibold text-[#1E252B] tabular-nums text-right">
                      {total} h
                    </span>
                  </div>
                );
              })}
            </div>
          </AppCard>

          <AppCard
            title="Resumen Horas Extra"
            action={
              <div className="flex flex-wrap items-center gap-2">
                <AppToggleGroup
                  value={heResumenMode}
                  onChange={setHeResumenMode}
                  options={[
                    { id: 'cat', label: 'Por Categoría (5)' },
                    { id: 'emp', label: 'Por Empleado (15)' },
                  ]}
                />
                <input
                  type="text"
                  value={heSearch}
                  onChange={(e) => setHeSearch(e.target.value)}
                  placeholder="Buscar..."
                  className="px-2.5 py-1 text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 w-36"
                />
              </div>
            }
          >
            <div className="overflow-x-auto">
              {heResumenMode === 'cat' ? (
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-[#1E252B]/10 font-label text-[9.5px] uppercase text-[#6B767E]">
                      <th className="py-1.5 pr-2">Categoría</th>
                      <th className="py-1.5 pr-2 text-right">50%</th>
                      <th className="py-1.5 pr-2 text-right">100%</th>
                      <th className="py-1.5 pr-2 text-right">Total</th>
                      <th className="py-1.5 pr-2 text-right">Pagadas</th>
                      <th className="py-1.5 pr-2 text-right">Banco</th>
                      <th className="py-1.5 text-right">Mix 50%/100%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E252B]/[0.06]">
                    {HE_CATEGORIA.filter((c) =>
                      c.fullName.toLowerCase().includes(heSearch.toLowerCase())
                    ).map((c) => {
                      const tot = c.s50 + c.s100;
                      return (
                        <tr key={c.label}>
                          <td className="py-1.5 pr-2 font-medium text-[#1E252B]">{c.fullName}</td>
                          <td className="py-1.5 pr-2 text-right font-label tabular-nums text-[#5F6A72]">{c.s50.toLocaleString('es-AR')}</td>
                          <td className="py-1.5 pr-2 text-right font-label tabular-nums text-[#C84E41]">{c.s100}</td>
                          <td className="py-1.5 pr-2 text-right font-label font-semibold tabular-nums text-[#1E252B]">{tot.toLocaleString('es-AR')}</td>
                          <td className="py-1.5 pr-2 text-right font-label tabular-nums text-[#167C5B]">{c.pagadas.toLocaleString('es-AR')}</td>
                          <td className="py-1.5 pr-2 text-right font-label tabular-nums text-[#5F6A72]">{c.banco.toLocaleString('es-AR')}</td>
                          <td className="py-1.5">
                            <div className="ml-auto w-20 h-2 rounded-full bg-[#1E252B]/10 overflow-hidden flex">
                              <div style={{ width: `${(c.s50 / tot) * 100}%`, backgroundColor: APP_COLORS.slate }} />
                              <div style={{ width: `${(c.s100 / tot) * 100}%`, backgroundColor: APP_COLORS.terracotta }} />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-[#1E252B]/10 font-label text-[9.5px] uppercase text-[#6B767E]">
                      <th className="py-1.5 pr-2">Empleado</th>
                      <th className="py-1.5 pr-2 text-right">50%</th>
                      <th className="py-1.5 pr-2 text-right">100%</th>
                      <th className="py-1.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E252B]/[0.06]">
                    {HE_TOP_PERSONAL.filter((p) =>
                      p.name.toLowerCase().includes(heSearch.toLowerCase())
                    ).map((p) => (
                      <tr key={p.name}>
                        <td className="py-1.5 pr-2 font-medium text-[#1E252B]">{p.name}</td>
                        <td className="py-1.5 pr-2 text-right font-label tabular-nums">{p.s50}</td>
                        <td className="py-1.5 pr-2 text-right font-label tabular-nums text-[#C84E41]">{p.s100}</td>
                        <td className="py-1.5 text-right font-label font-semibold tabular-nums">{p.s50 + p.s100} h</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </AppCard>
        </div>
      )}

      {/* ── P4: DETENCIONES ── */}
      {subTab === 'detenciones' && (
        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2.5">
            <AppKpi label="Tiempo Detenido" value="7.474:59:14" sub="hh:mm:ss acumulados" icon={<Timer className="w-3.5 h-3.5" />} />
            <AppKpi label="Paradas" value="3.569" sub="eventos registrados" icon={<MapPin className="w-3.5 h-3.5" />} />
            <AppKpi label="Prom. / Parada" value="2:05:40" sub="duración media" icon={<Clock className="w-3.5 h-3.5" />} />
            <AppKpi label="Unidades" value="23" sub="dominios con paradas" icon={<Truck className="w-3.5 h-3.5" />} />
            <AppKpi label="Mayor Inactividad" value="Planta Norte" sub="del tiempo total" delta="13,2%" deltaTone="bad" icon={<AlertTriangle className="w-3.5 h-3.5" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-3">
            <AppCard title="Tiempo Detenido por Día" subtitle="01/10/26 al 20/12/26 · 3.569 eventos">
              <AppLineChart
                labels={DETENCIONES_SERIES.labels}
                maxVal={150}
                unit=" h"
                series={[
                  { name: 'Tiempo Detenido', color: APP_COLORS.charcoal, data: DETENCIONES_SERIES.hours },
                  { name: 'Tendencia', color: APP_COLORS.gold, data: DETENCIONES_SERIES.trend, dashed: true },
                ]}
              />
            </AppCard>
            <AppCard title="Por Ubicación" subtitle="Total: 7.474:59:14">
              <AppHorizontalBars
                items={DETENCIONES_UBICACION.map((u) => ({
                  label: u.label,
                  value: u.value,
                  display: u.text,
                  color: u.color,
                }))}
              />
            </AppCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-3">
            <AppCard title="Tiempo Detenido por Local y Turno" subtitle="Interplanta vs. Distribución">
              <div className="flex items-center gap-3 mb-2 text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-[#3C464E]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#212A31]" /> Interplanta
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#3C464E]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#D6AD5C]" /> Distribución
                </span>
              </div>
              <div className="flex flex-col w-full min-w-0">
                <div className="relative h-[142px] border-b border-[#1E252B]/15 pt-2">
                  <div className="pointer-events-none absolute inset-x-0 top-2 bottom-0">
                    {[0.25, 0.5, 0.75, 1].map((f) => (
                      <div
                        key={f}
                        className="absolute inset-x-0 border-t border-dashed border-[#1E252B]/[0.07]"
                        style={{ bottom: `${f * 100}%` }}
                      />
                    ))}
                  </div>
                  <div className="relative z-10 h-full flex items-end justify-between gap-1.5 px-1">
                    {DETENCIONES_LOCAL_TURNO.map((item) => {
                      const h1 = Math.min(100, Math.max(3, (item.interplanta / 620) * 100));
                      const h2 = Math.min(100, Math.max(3, (item.distribucion / 620) * 100));
                      return (
                        <div key={item.label} className="flex-1 flex items-end justify-center gap-1 h-full min-w-0">
                          <div
                            className="w-2.5 max-w-[42%] rounded-t-sm bg-[#212A31]"
                            style={{ height: `${h1}%` }}
                            title={`${item.label} Interplanta: ${item.interplanta}h`}
                          />
                          <div
                            className="w-2.5 max-w-[42%] rounded-t-sm bg-[#D6AD5C]"
                            style={{ height: `${h2}%` }}
                            title={`${item.label} Distribución: ${item.distribucion}h`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-1.5 px-1 pt-1.5">
                  {DETENCIONES_LOCAL_TURNO.map((item) => (
                    <span
                      key={item.label}
                      className="flex-1 min-w-0 text-center font-label text-[8px] text-[#5F6A72] truncate"
                      title={item.label}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </AppCard>

            <AppCard
              title="Por Patente"
              subtitle={`${filteredDetPat.length} en vista`}
              action={
                <div className="flex items-center gap-1.5">
                  <select
                    value={detOp}
                    onChange={(e) => setDetOp(e.target.value)}
                    className="text-[10px] rounded-md border border-[#1E252B]/15 bg-white/85 px-1.5 py-1"
                  >
                    <option value="Todas">Todas</option>
                    <option value="Planta Norte">P. Norte</option>
                    <option value="Planta Oeste">P. Oeste</option>
                    <option value="Planta Sur">P. Sur</option>
                  </select>
                  <input
                    type="text"
                    value={detSearch}
                    onChange={(e) => setDetSearch(e.target.value)}
                    placeholder="Buscar..."
                    className="text-[10px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2 py-1 w-24"
                  />
                </div>
              }
            >
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="border-b border-[#1E252B]/10 font-label text-[9.5px] uppercase text-[#6B767E]">
                    <th className="py-1.5 pr-2">Dominio</th>
                    <th className="py-1.5 pr-2">Operación</th>
                    <th className="py-1.5 pr-2 text-right">Paradas</th>
                    <th className="py-1.5 text-right">Tiempo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E252B]/[0.06]">
                  {filteredDetPat.map((p) => (
                    <tr key={p.dominio}>
                      <td className="py-1.5 pr-2 font-label font-semibold text-[#1E252B]">{p.dominio}</td>
                      <td className="py-1.5 pr-2 text-[#5F6A72] text-[10px]">{p.op}</td>
                      <td className="py-1.5 pr-2 text-right font-label tabular-nums">{p.paradas}</td>
                      <td className="py-1.5 text-right font-label tabular-nums text-[#1E252B]">{p.tiempo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </AppCard>
          </div>
        </div>
      )}

      {/* ── P5: QUADMINDS ── */}
      {subTab === 'quadminds' && (
        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2.5">
            <AppKpi label="Pedidos Totales" value="5,7 mil" sub="5.658 órdenes" icon={<Package className="w-3.5 h-3.5" />} />
            <AppKpi label="Entregados" value="4,5 mil" valueColor={APP_COLORS.emerald} sub="sobre total filtrado" delta="78,8%" deltaTone="good" barColor={APP_COLORS.emerald} barPct={78.8} icon={<CheckCircle2 className="w-3.5 h-3.5" />} />
            <AppKpi label="Pendientes" value="959" valueColor={APP_COLORS.amber} sub="sin cierre final" delta="16,9%" deltaTone="neutral" barColor={APP_COLORS.gold} barPct={16.9} icon={<Clock className="w-3.5 h-3.5" />} />
            <AppKpi label="Fallidos" value="239" valueColor={APP_COLORS.terracotta} sub="no concretadas" delta="4,22%" deltaTone="bad" barColor={APP_COLORS.terracotta} barPct={12} icon={<AlertTriangle className="w-3.5 h-3.5" />} />
            <AppKpi label="Entregas a Tiempo" value="67,0%" sub="SLA en rango" delta="64,7%" deltaTone="neutral" barColor={APP_COLORS.slate} barPct={67} icon={<Timer className="w-3.5 h-3.5" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-3">
            <AppCard title="Entregas a Tiempo" subtitle="01/09/26 al 20/12/26 · 5.658 pedidos">
              <AppLineChart
                labels={QUADMINDS_TREND.labels}
                maxVal={100}
                unit="%"
                series={[
                  { name: '% A tiempo', color: APP_COLORS.charcoal, data: QUADMINDS_TREND.pct },
                  { name: 'Tendencia', color: APP_COLORS.gold, data: QUADMINDS_TREND.trend, dashed: true },
                ]}
              />
            </AppCard>
            <AppCard title="Entregas y Paradas" subtitle="Últimos 10 días">
              <div className="flex flex-col w-full min-w-0">
                <div className="relative h-[142px] border-b border-[#1E252B]/15 pt-5">
                  <div className="pointer-events-none absolute inset-x-0 top-5 bottom-0">
                    {[0.25, 0.5, 0.75, 1].map((f) => (
                      <div
                        key={f}
                        className="absolute inset-x-0 border-t border-dashed border-[#1E252B]/[0.07]"
                        style={{ bottom: `${f * 100}%` }}
                      />
                    ))}
                  </div>
                  <div className="relative z-10 h-full flex items-end justify-between gap-1 px-1">
                    {QUADMINDS_COMBO_10D.map((d) => {
                      const pct = Math.min(100, Math.max(4, (d.paradas / 70) * 100));
                      return (
                        <div key={d.label} className="relative flex-1 flex flex-col items-center justify-end h-full min-w-0">
                          <span
                            className="pointer-events-none absolute font-label text-[8px] font-semibold text-[#1E252B] tabular-nums whitespace-nowrap leading-none pb-1"
                            style={{ bottom: `${pct}%` }}
                          >
                            {d.pct}%
                          </span>
                          <div
                            className="w-full max-w-[24px] rounded-t-sm bg-[#D6AD5C]/90"
                            style={{ height: `${pct}%` }}
                            title={`${d.label}: ${d.paradas} paradas · ${d.pct}% a tiempo`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-1 px-1 pt-1.5">
                  {QUADMINDS_COMBO_10D.map((d) => (
                    <span key={d.label} className="flex-1 text-center font-label text-[8px] text-[#5F6A72] truncate">
                      {d.label.slice(0, 2)}
                    </span>
                  ))}
                </div>
              </div>
            </AppCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AppCard title="Cumplimiento de Ventana Horaria (SLA)" subtitle="Clic en la leyenda para filtrar la tabla">
              <AppDonut
                items={QUADMINDS_SLA}
                centerTop="Total SLA"
                centerValue="5.658"
                centerBottom="evaluados"
                onSelect={(idx) => {
                  const chosen = QUADMINDS_SLA[idx].label;
                  setQmSlaFilter((prev) => (prev === chosen ? 'Todos' : chosen));
                }}
                activeIndex={
                  qmSlaFilter === 'Todos'
                    ? null
                    : QUADMINDS_SLA.findIndex((s) => s.label === qmSlaFilter)
                }
              />
            </AppCard>
            <AppCard title="Puntualidad de Hoja de Ruta (OTD)" subtitle="Evaluación de llegada respecto al plan">
              <div className="flex flex-col w-full min-w-0">
                <div className="relative h-[134px] border-b border-[#1E252B]/15 pt-5">
                  <div className="pointer-events-none absolute inset-x-0 top-5 bottom-0">
                    {[0.25, 0.5, 0.75, 1].map((f) => (
                      <div
                        key={f}
                        className="absolute inset-x-0 border-t border-dashed border-[#1E252B]/[0.07]"
                        style={{ bottom: `${f * 100}%` }}
                      />
                    ))}
                  </div>
                  <div className="relative z-10 h-full flex items-end justify-around gap-4 px-2">
                    {QUADMINDS_OTD.map((item) => {
                      const pct = Math.min(100, Math.max(4, (item.value / 3400) * 100));
                      return (
                        <div key={item.label} className="relative flex flex-col items-center justify-end h-full w-16">
                          <span
                            className="pointer-events-none absolute font-label text-[9.5px] font-semibold text-[#1E252B] tabular-nums whitespace-nowrap leading-none pb-1"
                            style={{ bottom: `${pct}%` }}
                          >
                            {item.value.toLocaleString('es-AR')}
                          </span>
                          <div
                            className="w-11 rounded-t-sm"
                            style={{ height: `${pct}%`, backgroundColor: item.color }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-start justify-around gap-4 px-2 pt-1.5">
                  {QUADMINDS_OTD.map((item) => (
                    <span key={item.label} className="w-16 text-center font-label text-[9px] text-[#5F6A72] truncate">
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </AppCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.3fr] gap-3">
            <AppCard title="Motivos de Falla" subtitle="239 casos no entregados">
              <AppHorizontalBars
                items={QUADMINDS_FALLAS.map((f) => ({
                  label: f.label,
                  value: f.value,
                  display: `${f.value}`,
                  color: f.color,
                }))}
              />
            </AppCard>
            <AppCard
              title="Detalle de Pedidos"
              subtitle={`SLA: ${qmSlaFilter}`}
              action={
                <input
                  type="text"
                  value={qmSearch}
                  onChange={(e) => setQmSearch(e.target.value)}
                  placeholder="Buscar local..."
                  className="px-2.5 py-1 text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 w-36"
                />
              }
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-[#1E252B]/10 font-label text-[9.5px] uppercase text-[#6B767E]">
                      <th className="py-1.5 pr-2">Fecha</th>
                      <th className="py-1.5 pr-2">Cliente / POI</th>
                      <th className="py-1.5 pr-2">Estado</th>
                      <th className="py-1.5 pr-2">OTD</th>
                      <th className="py-1.5">SLA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E252B]/[0.06]">
                    {filteredQmPed.map((p) => (
                      <tr key={p.cliente}>
                        <td className="py-1.5 pr-2 font-label text-[10px] text-[#5F6A72]">{p.fecha}</td>
                        <td className="py-1.5 pr-2 font-medium text-[#1E252B]">{p.cliente}</td>
                        <td className="py-1.5 pr-2">
                          <span
                            className={`text-[10px] font-semibold ${
                              p.estado === 'Entregado' ? 'text-[#167C5B]' : 'text-[#B47E22]'
                            }`}
                          >
                            {p.estado}
                          </span>
                        </td>
                        <td className="py-1.5 pr-2 text-[10px] text-[#5F6A72]">{p.otd}</td>
                        <td className="py-1.5 text-[10px] text-[#3C464E]">{p.sla}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AppCard>
          </div>
        </div>
      )}
    </div>
  );
}
