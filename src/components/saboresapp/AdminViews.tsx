import { Fragment, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Landmark,
  Moon,
  Plus,
  Route,
  Sun,
  Trash2,
  Users,
  Wrench,
} from 'lucide-react';
import {
  APP_COLORS,
  DIST_EVOLUCION_MENSUAL,
  DIST_GASTOS_PIVOT,
  DIST_RANKING_CONCEPTOS,
  formatARS,
  GASTOS_MENSUAL_COMP,
  GASTOS_POR_UNIDAD,
  GASTOS_PROVEEDORES,
  GASTOS_SEMANAL,
  GASTOS_TIPO_TRABAJO,
  IMPUTACION_ROWS,
  INITIAL_LIQUIDACION_ROWS,
  INITIAL_VIAJE_RUTAS,
  type DistribucionSubTab,
  type LiquidacionRow,
  type ViajeRuta,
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

/* ── PAGE 8: LIQUIDACIÓN ── */
export function LiquidacionView() {
  const [rows, setRows] = useState<LiquidacionRow[]>(INITIAL_LIQUIDACION_ROWS);
  const [search, setSearch] = useState('');
  const [plantaFilter, setPlantaFilter] = useState('Todas');
  const [showLic, setShowLic] = useState(true);
  const [showAus, setShowAus] = useState(true);

  const toggleShift = (legajo: string) => {
    setRows((prev) =>
      prev.map((r) => (r.legajo === legajo ? { ...r, turno: r.turno === 'TD' ? 'TN' : 'TD' } : r))
    );
  };

  const bumpHe = (legajo: string, field: 'he50' | 'he100') => {
    setRows((prev) =>
      prev.map((r) => (r.legajo === legajo ? { ...r, [field]: r[field] + 1 } : r))
    );
  };

  const filtered = rows.filter(
    (r) =>
      (plantaFilter === 'Todas' || r.logistica === plantaFilter) &&
      (r.nombre.toLowerCase().includes(search.toLowerCase()) || r.legajo.includes(search))
  );

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-headline font-bold text-xl text-[#1E252B] leading-tight">Liquidación</h3>
          <p className="text-[11.5px] text-[#5F6A72] mt-0.5">
            Control de novedades, horas extras, licencias y turnos por período
          </p>
        </div>
        <span className="font-label text-[10px] font-semibold text-[#5F6A72] uppercase tracking-wider">
          Diciembre 2026 (2026-12)
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <AppKpi label="Personal Activo" value="140" sub="68 TN · 72 TD" icon={<Users className="w-3.5 h-3.5" />} />
        <AppKpi label="Horas Extras Totales" value="2.430" sub="2.107 al 50% · 323 al 100%" icon={<Clock className="w-3.5 h-3.5" />} />
        <AppKpi label="Días Ausencias / Lic." value="257" sub="Enf., inasist., vac., ART" icon={<Clock className="w-3.5 h-3.5" />} />
        <AppKpi label="Viajes Especiales" value="40" sub="Costa · Paraná · Rosario" icon={<Route className="w-3.5 h-3.5" />} />
      </div>

      <AppCard
        title="Planilla del Período · Diciembre 2026"
        subtitle="Hacé clic en TD/TN para cambiar turno o en una celda de H.E para sumar horas"
        action={
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={plantaFilter}
              onChange={(e) => setPlantaFilter(e.target.value)}
              className="text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2 py-1"
            >
              <option value="Todas">Todas las bases</option>
              <option value="PLANTA NORTE">Planta Norte</option>
              <option value="PLANTA OESTE">Planta Oeste</option>
              <option value="PLANTA SUR">Planta Sur</option>
            </select>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Legajo o apellido..."
              className="text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2.5 py-1 w-36"
            />
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3 mb-2.5 text-[10px]">
          <button
            type="button"
            onClick={() => setShowLic((v) => !v)}
            className={`px-2 py-0.5 rounded font-label cursor-pointer border ${
              showLic ? 'bg-[#DCF0E7] text-[#167C5B] border-[#167C5B]/25' : 'bg-white text-[#6B767E] border-[#1E252B]/15'
            }`}
          >
            Licencias / Feriados
          </button>
          <button
            type="button"
            onClick={() => setShowAus((v) => !v)}
            className={`px-2 py-0.5 rounded font-label cursor-pointer border ${
              showAus ? 'bg-[#FBE2DF] text-[#BE3F32] border-[#C84E41]/25' : 'bg-white text-[#6B767E] border-[#1E252B]/15'
            }`}
          >
            Ausencias / Viajes
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[10.5px]">
            <thead>
              <tr className="border-b border-[#1E252B]/10 font-label text-[9px] uppercase text-[#6B767E]">
                <th className="py-1.5 pr-2">Legajo</th>
                <th className="py-1.5 pr-2">Apellido y Nombre</th>
                <th className="py-1.5 pr-2">Logística</th>
                <th className="py-1.5 pr-2 text-center">Turno</th>
                <th className="py-1.5 pr-2 text-center">HE 50%</th>
                <th className="py-1.5 pr-2 text-center">HE 100%</th>
                {showLic && <th className="py-1.5 pr-2 text-center">Cumpl. / Fer.</th>}
                {showAus && <th className="py-1.5 pr-2 text-center">Aus.</th>}
                {showAus && <th className="py-1.5 text-center">Viajes</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E252B]/[0.06]">
              {filtered.map((r) => (
                <tr key={r.legajo} className="hover:bg-[#1E252B]/[0.025]">
                  <td className="py-1.5 pr-2 font-label text-[#5F6A72] tabular-nums">{r.legajo}</td>
                  <td className="py-1.5 pr-2 font-semibold text-[#1E252B] whitespace-nowrap">{r.nombre}</td>
                  <td className="py-1.5 pr-2 text-[9.5px] text-[#5F6A72] whitespace-nowrap">{r.logistica}</td>
                  <td className="py-1.5 pr-2 text-center">
                    <button
                      type="button"
                      onClick={() => toggleShift(r.legajo)}
                      title="Cambiar turno TD / TN"
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-label text-[9.5px] font-semibold cursor-pointer ${
                        r.turno === 'TD' ? 'bg-[#F5E7C3] text-[#8E661A]' : 'bg-[#212A31] text-white'
                      }`}
                    >
                      {r.turno === 'TD' ? <Sun className="w-2.5 h-2.5" /> : <Moon className="w-2.5 h-2.5" />}
                      {r.turno}
                    </button>
                  </td>
                  <td className="py-1.5 pr-2 text-center">
                    <button
                      type="button"
                      onClick={() => bumpHe(r.legajo, 'he50')}
                      title="Sumar +1h al 50%"
                      className="min-w-[26px] px-1.5 py-0.5 rounded bg-[#F5E7C3]/80 hover:bg-[#E9CE8B] text-[#7A5413] font-label font-semibold tabular-nums cursor-pointer"
                    >
                      {r.he50 || '-'}
                    </button>
                  </td>
                  <td className="py-1.5 pr-2 text-center">
                    <button
                      type="button"
                      onClick={() => bumpHe(r.legajo, 'he100')}
                      title="Sumar +1h al 100%"
                      className="min-w-[26px] px-1.5 py-0.5 rounded bg-[#FBE4D8] hover:bg-[#F3C9B4] text-[#A2402A] font-label font-semibold tabular-nums cursor-pointer"
                    >
                      {r.he100 || '-'}
                    </button>
                  </td>
                  {showLic && (
                    <td className="py-1.5 pr-2 text-center font-label tabular-nums text-[#167C5B]">
                      {r.cumple} / {r.feriado}
                    </td>
                  )}
                  {showAus && (
                    <td className="py-1.5 pr-2 text-center font-label tabular-nums text-[#C84E41]">
                      {r.ausencia || '-'}
                    </td>
                  )}
                  {showAus && (
                    <td className="py-1.5 text-center font-label tabular-nums text-[#5F6A72]">
                      {r.viaje || '-'}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  );
}

/* ── PAGE 9: GASTOS DE UNIDADES ── */
export function GastosUnidadesView() {
  const [compMode, setCompMode] = useState<'monto' | 'pct'>('monto');
  const [unitLimit, setUnitLimit] = useState<'top' | 'all'>('top');

  return (
    <div className="flex flex-col gap-3.5">
      <div>
        <h3 className="font-headline font-bold text-xl text-[#1E252B] leading-tight">
          Control de Gastos de Unidades
        </h3>
        <p className="text-[11.5px] text-[#5F6A72] mt-0.5">
          Seguimiento mensual de presupuestos, repuestos, mano de obra y costos por taller
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <AppKpi label="Gasto Total Acumulado" value="$ 153,32 M" sub="Ago – Dic 2026" delta="-22,6%" deltaTone="good" icon={<Wrench className="w-3.5 h-3.5" />} />
        <AppKpi label="Gasto en Repuestos" value="$ 72,56 M" sub="47,3% del total" delta="-20,9%" deltaTone="good" icon={<Wrench className="w-3.5 h-3.5" />} />
        <AppKpi label="Gasto en Mano de Obra" value="$ 31,96 M" sub="20,8% del total" delta="-17,5%" deltaTone="good" icon={<Users className="w-3.5 h-3.5" />} />
        <AppKpi label="Intervenciones" value="165" sub="prom. $ 929,2 mil" delta="-19,4%" deltaTone="good" icon={<Wrench className="w-3.5 h-3.5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-3">
        <AppCard title="Evolución del Gasto en el Tiempo" subtitle="Pico: 19 oct ($ 15,38 M) · Promedio: $ 8,07 M">
          <AppStackedBars
            labels={GASTOS_SEMANAL.map((s) => s.label)}
            formatTop={(v) => `$${v.toFixed(1)}M`}
            segments={[
              { name: 'Mano de Obra', color: APP_COLORS.charcoal, values: GASTOS_SEMANAL.map((s) => s.mo) },
              { name: 'Repuestos', color: APP_COLORS.gold, values: GASTOS_SEMANAL.map((s) => s.rep) },
              { name: 'Sin desglose', color: APP_COLORS.slateLight, values: GASTOS_SEMANAL.map((s) => s.sin) },
            ]}
          />
        </AppCard>
        <AppCard title="Composición del Gasto" subtitle="165 intervenciones filtradas">
          <AppDonut
            items={[
              { label: 'Mano de Obra', value: 31.96, pct: '20,8%', count: '$ 31,96 M', color: APP_COLORS.charcoal },
              { label: 'Repuestos', value: 72.56, pct: '47,3%', count: '$ 72,56 M', color: APP_COLORS.gold },
              { label: 'Sin desglose', value: 48.8, pct: '31,8%', count: '$ 48,80 M', color: APP_COLORS.slateLight },
            ]}
            centerTop="Total"
            centerValue="$ 153,32 M"
            centerBottom="165 trab."
          />
        </AppCard>
      </div>

      <AppCard
        title="Comparativa Mensual: Mano de Obra vs. Repuestos"
        subtitle="Orden cronológico (5 meses)"
        action={
          <AppToggleGroup
            value={compMode}
            onChange={setCompMode}
            options={[
              { id: 'monto', label: 'Montos ($)' },
              { id: 'pct', label: 'Composición (%)' },
            ]}
          />
        }
      >
        <AppStackedBars
          labels={GASTOS_MENSUAL_COMP.map((m) => m.label)}
          formatTop={(v) => (compMode === 'pct' ? '100%' : `$${v.toFixed(1)}M`)}
          segments={[
            {
              name: 'Mano de Obra',
              color: APP_COLORS.charcoal,
              values: GASTOS_MENSUAL_COMP.map((m) => (compMode === 'pct' ? (m.mo / m.total) * 100 : m.mo)),
            },
            {
              name: 'Repuestos',
              color: APP_COLORS.gold,
              values: GASTOS_MENSUAL_COMP.map((m) => (compMode === 'pct' ? (m.rep / m.total) * 100 : m.rep)),
            },
            {
              name: 'Sin desglose',
              color: APP_COLORS.slateLight,
              values: GASTOS_MENSUAL_COMP.map((m) => (compMode === 'pct' ? (m.sin / m.total) * 100 : m.sin)),
            },
          ]}
        />
      </AppCard>

      <AppCard
        title="Gasto Total por Unidad"
        action={
          <AppToggleGroup
            value={unitLimit}
            onChange={setUnitLimit}
            options={[
              { id: 'top', label: 'Top 6' },
              { id: 'all', label: 'Top 12' },
            ]}
          />
        }
      >
        <div className="flex flex-col gap-1.5 min-w-0">
          {GASTOS_POR_UNIDAD.slice(0, unitLimit === 'top' ? 6 : 12).map((u) => {
            const moPct = Math.min(100, (u.mo / 14.5) * 100);
            const repPct = Math.min(Math.max(0, 100 - moPct), (u.rep / 14.5) * 100);
            const sinPct = Math.min(Math.max(0, 100 - moPct - repPct), (u.sin / 14.5) * 100);
            return (
              <div key={u.label} className="grid grid-cols-[minmax(68px,84px)_minmax(48px,1fr)_auto] items-center gap-2 min-w-0">
                <span className="font-label text-[10px] font-semibold text-[#1E252B] truncate">{u.label}</span>
                <div className="h-3.5 rounded-sm bg-[#1E252B]/[0.06] overflow-hidden flex min-w-0">
                  <div style={{ width: `${moPct}%`, backgroundColor: APP_COLORS.charcoal }} />
                  <div style={{ width: `${repPct}%`, backgroundColor: APP_COLORS.gold }} />
                  <div style={{ width: `${sinPct}%`, backgroundColor: APP_COLORS.slateLight }} />
                </div>
                <span className="font-label text-[9.5px] text-[#3C464E] text-right tabular-nums whitespace-nowrap">
                  $ {u.total.toFixed(2).replace('.', ',')} M ({u.pct})
                </span>
              </div>
            );
          })}
        </div>
      </AppCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <AppCard title="Costo por Tipo de Trabajo" subtitle="Top 6 rubros de mantenimiento">
          <div className="flex flex-col gap-2.5">
            {GASTOS_TIPO_TRABAJO.map((t) => (
              <div key={t.label} className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-2 text-[10.5px]">
                  <span className="font-semibold text-[#1E252B]">{t.label}</span>
                  <span className="font-label text-[#3C464E] tabular-nums">{t.total}</span>
                </div>
                <div className="h-2 rounded-full bg-[#1E252B]/[0.08] overflow-hidden flex">
                  <div style={{ width: `${t.mo}%`, backgroundColor: APP_COLORS.charcoal }} />
                  <div style={{ width: `${t.rep}%`, backgroundColor: APP_COLORS.gold }} />
                  <div style={{ width: `${t.sin}%`, backgroundColor: APP_COLORS.slateLight }} />
                </div>
                <div className="flex justify-between font-label text-[9px] text-[#6B767E]">
                  <span>{t.share} del total · {t.trab} trab.</span>
                  <span>Prom.: {t.prom}</span>
                </div>
              </div>
            ))}
          </div>
        </AppCard>
        <AppCard title="Costo por Proveedor" subtitle="Principales talleres externos">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[10px]">
              <thead>
                <tr className="border-b border-[#1E252B]/10 font-label text-[9px] uppercase text-[#6B767E]">
                  <th className="py-1.5 pr-2">Proveedor</th>
                  <th className="py-1.5 pr-2 text-right">Trab.</th>
                  <th className="py-1.5 pr-2 text-right">Repuesto</th>
                  <th className="py-1.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E252B]/[0.06]">
                {GASTOS_PROVEEDORES.map((p) => (
                  <tr key={p.name}>
                    <td className="py-1.5 pr-2 font-medium text-[#1E252B]">{p.name}</td>
                    <td className="py-1.5 pr-2 text-right font-label tabular-nums">{p.trab}</td>
                    <td className="py-1.5 pr-2 text-right font-label tabular-nums text-[#5F6A72]">{p.rep}</td>
                    <td className="py-1.5 text-right font-label font-semibold tabular-nums text-[#1E252B]">{p.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AppCard>
      </div>
    </div>
  );
}

/* ── PAGES 10-13: DISTRIBUCIÓN DE MÓDULOS ── */
export function DistribucionView({
  subTab,
  onSubTabChange,
}: {
  subTab: DistribucionSubTab;
  onSubTabChange: (t: DistribucionSubTab) => void;
}) {
  const [evolMode, setEvolMode] = useState<'monto' | 'pct'>('monto');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    cmv: true,
    fijo: true,
    variable: true,
    otros: false,
    personal: true,
  });
  const [rutas, setRutas] = useState<ViajeRuta[]>(INITIAL_VIAJE_RUTAS);
  const [editingCell, setEditingCell] = useState<{ rutaId: string; rowId: string; field: 'viajes' | 'venta' } | null>(null);
  const [editVal, setEditVal] = useState('');
  const [impMes, setImpMes] = useState<'todos' | 'agosto' | 'octubre'>('todos');

  const toggleGroup = (id: string) =>
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));

  const expandAll = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const g of DIST_GASTOS_PIVOT) next[g.id] = open;
    setOpenGroups(next);
  };

  const commitEdit = () => {
    if (!editingCell) return;
    const num = parseFloat(editVal);
    if (Number.isFinite(num) && num >= 0) {
      setRutas((prev) =>
        prev.map((ruta) => {
          if (ruta.id !== editingCell.rutaId) return ruta;
          return {
            ...ruta,
            rows: ruta.rows.map((row) => {
              if (row.id !== editingCell.rowId) return row;
              if (editingCell.field === 'viajes') {
                const unitCost = row.viajes > 0 ? row.totalViajes / row.viajes : row.valorViaje;
                return { ...row, viajes: num, totalViajes: num * unitCost };
              }
              return { ...row, venta: num };
            }),
          };
        })
      );
    }
    setEditingCell(null);
  };

  const addLocalToRuta = (rutaId: string) => {
    setRutas((prev) =>
      prev.map((ruta) => {
        if (ruta.id !== rutaId) return ruta;
        const n = ruta.rows.length + 1;
        return {
          ...ruta,
          rows: [
            ...ruta.rows,
            {
              id: `v-${Date.now()}`,
              local: `NUEVO LOCAL ${n}`,
              fabrica: ruta.brand === 'EXTREMAS' ? 'Planta Oeste' : 'Planta Norte',
              viajes: 4,
              valorViaje: ruta.valorViaje,
              totalViajes: 4 * ruta.valorViaje,
              venta: 25000000,
            },
          ],
        };
      })
    );
  };

  const removeLocal = (rutaId: string, rowId: string) => {
    setRutas((prev) =>
      prev.map((ruta) =>
        ruta.id === rutaId ? { ...ruta, rows: ruta.rows.filter((r) => r.id !== rowId) } : ruta
      )
    );
  };

  const totalGeneralViajes = rutas.reduce(
    (sum, r) =>
      sum +
      (r.rows.length > 0
        ? r.rows.reduce((a, b) => a + b.totalViajes, 0)
        : 4 * r.valorViaje),
    0
  );
  const totalGeneralVenta = rutas.reduce(
    (sum, r) => sum + r.rows.reduce((a, b) => a + b.venta, 0),
    0
  );

  return (
    <div className="flex flex-col gap-3.5">
      {/* Dark executive module header (matches PDF pages 10-13) */}
      <div className="rounded-2xl border border-[#1E252B]/12 bg-white/70 p-3.5 flex flex-col gap-3">
        <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#212A31] to-[#2F3B44] px-3.5 py-2.5 text-white">
          <span className="w-8 h-8 rounded-lg bg-[#CE9F45]/20 border border-[#E9CE8B]/40 flex items-center justify-center text-[#E9CE8B] shrink-0">
            <Landmark className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-headline font-bold text-base leading-tight">
              Distribución de Módulos
            </h3>
            <p className="text-[10.5px] text-white/70">
              Visualización ejecutiva, Gastos, Viajes e Imputación logística por planta
            </p>
          </div>
        </div>
        <AppToggleGroup<DistribucionSubTab>
          dark={false}
          value={subTab}
          onChange={onSubTabChange}
          options={[
            { id: 'visualizacion', label: 'Visualización' },
            { id: 'gastos', label: 'Gastos' },
            { id: 'viajes', label: 'Viajes' },
            { id: 'imputacion', label: 'Imputación Logística' },
          ]}
        />
      </div>

      {/* ── P10: VISUALIZACIÓN ── */}
      {subTab === 'visualizacion' && (
        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            <AppKpi label="Gasto Total" value="$ 2.454,22 M" sub="617 registros · 11 meses" delta="-2,4%" deltaTone="good" />
            <AppKpi label="Personal" value="$ 1.126,89 M" sub="45,9% del total" delta="-8,3%" deltaTone="good" />
            <AppKpi label="Gasto Fijo" value="$ 192,55 M" sub="7,8% del total" delta="-0,0%" deltaTone="neutral" />
            <AppKpi label="Gasto Variable" value="$ 940,91 M" sub="38,3% del total" delta="+3,0%" deltaTone="bad" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-3">
            <AppCard title="Ranking de Gastos por Concepto" subtitle="Top 9 conceptos + Otros (MM ARS)">
              <AppHorizontalBars
                items={DIST_RANKING_CONCEPTOS.map((c) => ({
                  label: c.label,
                  value: c.value,
                  display: `$ ${c.value.toFixed(1).replace('.', ',')} M`,
                  color: c.color,
                }))}
              />
            </AppCard>
            <AppCard title="Evolución del Gasto Total" subtitle="Ene – Nov 2026 (MM ARS)">
              <AppLineChart
                labels={DIST_EVOLUCION_MENSUAL.map((m) => m.label.slice(0, 3))}
                maxVal={270}
                unit=" M"
                series={[
                  { name: 'Monto mensual', color: APP_COLORS.charcoal, data: DIST_EVOLUCION_MENSUAL.map((m) => m.total), area: true },
                ]}
              />
            </AppCard>
          </div>

          <AppCard
            title="Evolución Mensual: Tipo de Gasto"
            subtitle="PERSONAL · GASTO VARIABLE · GASTO FIJO · OTROS · CMV"
            action={
              <AppToggleGroup
                value={evolMode}
                onChange={setEvolMode}
                options={[
                  { id: 'monto', label: 'Montos ($)' },
                  { id: 'pct', label: 'Composición (%)' },
                ]}
              />
            }
          >
            <AppStackedBars
              labels={DIST_EVOLUCION_MENSUAL.map((m) => m.label.slice(0, 3))}
              formatTop={(v) => (evolMode === 'pct' ? '100%' : `$${Math.round(v)}M`)}
              segments={[
                {
                  name: 'Personal',
                  color: APP_COLORS.charcoal,
                  values: DIST_EVOLUCION_MENSUAL.map((m) => (evolMode === 'pct' ? (m.personal / m.total) * 100 : m.personal)),
                },
                {
                  name: 'Gasto Variable',
                  color: APP_COLORS.gold,
                  values: DIST_EVOLUCION_MENSUAL.map((m) => (evolMode === 'pct' ? (m.variable / m.total) * 100 : m.variable)),
                },
                {
                  name: 'Gasto Fijo',
                  color: APP_COLORS.slate,
                  values: DIST_EVOLUCION_MENSUAL.map((m) => (evolMode === 'pct' ? (m.fijo / m.total) * 100 : m.fijo)),
                },
                {
                  name: 'CMV',
                  color: APP_COLORS.slateMuted,
                  values: DIST_EVOLUCION_MENSUAL.map((m) => (evolMode === 'pct' ? (m.cmv / m.total) * 100 : m.cmv)),
                },
              ]}
            />
          </AppCard>
        </div>
      )}

      {/* ── P11: GASTOS (PIVOT EXPANDIBLE) ── */}
      {subTab === 'gastos' && (
        <AppCard
          title="Tabla Dinámica — Resumen de Gastos"
          subtitle="Hacé clic en un grupo para expandir o contraer · Enero – Mayo 2026"
          action={
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => expandAll(true)}
                className="px-2.5 py-1 rounded-md border border-[#1E252B]/15 bg-white text-[10px] font-medium cursor-pointer"
              >
                Expandir todo
              </button>
              <button
                type="button"
                onClick={() => expandAll(false)}
                className="px-2.5 py-1 rounded-md border border-[#1E252B]/15 bg-white text-[10px] font-medium cursor-pointer"
              >
                Contraer todo
              </button>
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[10.5px]">
              <thead>
                <tr className="bg-[#EFE7D4]/75 border-b border-[#CE9F45]/35 font-label text-[9px] uppercase text-[#4F5A62]">
                  <th className="py-2 px-2">Según / Detalle</th>
                  <th className="py-2 px-2 text-right">Ene 2026</th>
                  <th className="py-2 px-2 text-right">Feb 2026</th>
                  <th className="py-2 px-2 text-right">Mar 2026</th>
                  <th className="py-2 px-2 text-right">Abr 2026</th>
                  <th className="py-2 px-2 text-right">May 2026</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E252B]/[0.06]">
                {DIST_GASTOS_PIVOT.map((grp) => {
                  const isOpen = openGroups[grp.id];
                  return (
                    <Fragment key={grp.id}>
                      <tr
                        onClick={() => toggleGroup(grp.id)}
                        className="bg-[#F6F1E5]/70 hover:bg-[#EFE7D4]/70 cursor-pointer font-semibold"
                      >
                        <td className="py-1.5 px-2 text-[#1E252B] flex items-center gap-1 whitespace-nowrap">
                          {isOpen ? (
                            <ChevronDown className="w-3.5 h-3.5 text-[#966C1E]" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-[#966C1E]" />
                          )}
                          {grp.label}
                        </td>
                        {grp.months.map((v, i) => (
                          <td key={i} className="py-1.5 px-2 text-right font-label tabular-nums text-[#1E252B] whitespace-nowrap">
                            {formatARS(v, 0)}
                          </td>
                        ))}
                      </tr>
                      {isOpen &&
                        grp.children.map((ch) => (
                          <tr key={ch.label} className="hover:bg-[#1E252B]/[0.02]">
                            <td className="py-1 px-2 pl-7 text-[#5F6A72] text-[10px] whitespace-nowrap">
                              {ch.label}
                            </td>
                            {ch.months.map((v, i) => (
                              <td key={i} className="py-1 px-2 text-right font-label tabular-nums text-[#4F5A62] text-[10px] whitespace-nowrap">
                                {formatARS(v, 0)}
                              </td>
                            ))}
                          </tr>
                        ))}
                    </Fragment>
                  );
                })}
                <tr className="bg-[#212A31] text-white font-semibold">
                  <td className="py-2 px-2">Total general</td>
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <td key={idx} className="py-2 px-2 text-right font-label tabular-nums whitespace-nowrap">
                      {formatARS(
                        DIST_GASTOS_PIVOT.reduce((acc, g) => acc + g.months[idx], 0),
                        0
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </AppCard>
      )}

      {/* ── P12: VIAJES (INLINE EDITABLE) ── */}
      {subTab === 'viajes' && (
        <AppCard
          title="Tablas Mensuales de Viajes — OCTUBRE 2026"
          subtitle="Hacé clic en Viajes o Venta para editar en vivo; las fórmulas se recalculan automáticamente"
        >
          <div className="flex flex-col gap-3">
            {rutas.map((ruta) => {
              const subtotalViajes =
                ruta.rows.length > 0
                  ? ruta.rows.reduce((a, b) => a + b.totalViajes, 0)
                  : 4 * ruta.valorViaje;
              const subtotalVenta = ruta.rows.reduce((a, b) => a + b.venta, 0);
              const subtotalPct = subtotalVenta > 0 ? (subtotalViajes / subtotalVenta) * 100 : 0;

              return (
                <div key={ruta.id} className="border border-[#CE9F45]/35 rounded-xl overflow-hidden bg-white/80">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F6ECCF]/75 px-3 py-2 border-b border-[#CE9F45]/30">
                    <span className="font-label text-[10px] font-semibold text-[#6F4E15]">
                      {ruta.title} · VALOR POR VIAJE: {formatARS(ruta.valorViaje)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addLocalToRuta(ruta.id)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#167C5B] text-white text-[9.5px] font-semibold cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Agregar local
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-[10.5px]">
                      <thead>
                        <tr className="border-b border-[#1E252B]/10 font-label text-[9px] uppercase text-[#6B767E]">
                          <th className="py-1.5 px-2.5">Local</th>
                          <th className="py-1.5 px-2">Fábrica</th>
                          <th className="py-1.5 px-2 text-right">Viajes</th>
                          <th className="py-1.5 px-2 text-right">Total Viajes</th>
                          <th className="py-1.5 px-2 text-right">% Venta</th>
                          <th className="py-1.5 px-2 text-right">Venta</th>
                          <th className="py-1.5 px-2 text-right">% s/Venta</th>
                          <th className="py-1.5 px-2" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1E252B]/[0.06]">
                        {ruta.rows.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="py-3 px-2.5 text-center italic text-[#6B767E] text-[10.5px]">
                              Sin locales cargados aún. Usá &ldquo;Agregar local&rdquo; para sumar destinos.
                            </td>
                          </tr>
                        ) : (
                          ruta.rows.map((row) => {
                            const pctShare = subtotalVenta > 0 ? (row.venta / subtotalVenta) * 100 : 0;
                            const pctOver = row.venta > 0 ? (row.totalViajes / row.venta) * 100 : 0;
                            const isEditV =
                              editingCell?.rutaId === ruta.id &&
                              editingCell.rowId === row.id &&
                              editingCell.field === 'viajes';
                            const isEditS =
                              editingCell?.rutaId === ruta.id &&
                              editingCell.rowId === row.id &&
                              editingCell.field === 'venta';

                            return (
                              <tr key={row.id} className="hover:bg-[#1E252B]/[0.02]">
                                <td className="py-1.5 px-2.5 font-semibold text-[#1E252B]">{row.local}</td>
                                <td className="py-1.5 px-2 text-[#5F6A72]">{row.fabrica}</td>
                                <td className="py-1.5 px-2 text-right font-label tabular-nums">
                                  {isEditV ? (
                                    <input
                                      autoFocus
                                      type="number"
                                      value={editVal}
                                      onChange={(e) => setEditVal(e.target.value)}
                                      onBlur={commitEdit}
                                      onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
                                      className="w-12 text-right border border-[#CE9F45] rounded px-1"
                                    />
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingCell({ rutaId: ruta.id, rowId: row.id, field: 'viajes' });
                                        setEditVal(String(row.viajes));
                                      }}
                                      className="underline decoration-dashed decoration-[#CE9F45] cursor-pointer"
                                    >
                                      {row.viajes}
                                    </button>
                                  )}
                                </td>
                                <td className="py-1.5 px-2 text-right font-label tabular-nums text-[#167C5B] bg-[#E6F4EE]/60">
                                  {formatARS(row.totalViajes)}
                                </td>
                                <td className="py-1.5 px-2 text-right font-label tabular-nums text-[#5F6A72]">
                                  {pctShare.toFixed(2).replace('.', ',')}%
                                </td>
                                <td className="py-1.5 px-2 text-right font-label tabular-nums bg-[#FCF1DA]/70">
                                  {isEditS ? (
                                    <input
                                      autoFocus
                                      type="number"
                                      value={editVal}
                                      onChange={(e) => setEditVal(e.target.value)}
                                      onBlur={commitEdit}
                                      onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
                                      className="w-24 text-right border border-[#CE9F45] rounded px-1"
                                    />
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingCell({ rutaId: ruta.id, rowId: row.id, field: 'venta' });
                                        setEditVal(String(row.venta));
                                      }}
                                      className="underline decoration-dashed decoration-[#CE9F45] cursor-pointer"
                                    >
                                      {formatARS(row.venta)}
                                    </button>
                                  )}
                                </td>
                                <td className="py-1.5 px-2 text-right font-label tabular-nums">
                                  {pctOver.toFixed(2).replace('.', ',')}%
                                </td>
                                <td className="py-1.5 px-2 text-right">
                                  <button
                                    type="button"
                                    onClick={() => removeLocal(ruta.id, row.id)}
                                    aria-label={`Quitar ${row.local}`}
                                    className="text-[#6B767E] hover:text-[#C84E41] cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                        <tr className="bg-[#EFE7D4]/55 font-semibold text-[#1E252B]">
                          <td colSpan={3} className="py-1.5 px-2.5 text-[10px]">
                            Subtotal ruta ({ruta.brand})
                          </td>
                          <td className="py-1.5 px-2 text-right font-label tabular-nums text-[#167C5B]">
                            {formatARS(subtotalViajes)}
                          </td>
                          <td className="py-1.5 px-2 text-right font-label tabular-nums">
                            {ruta.rows.length > 0 ? '100,00%' : '0,00%'}
                          </td>
                          <td className="py-1.5 px-2 text-right font-label tabular-nums">
                            {formatARS(subtotalVenta)}
                          </td>
                          <td className="py-1.5 px-2 text-right font-label tabular-nums">
                            {subtotalPct.toFixed(2).replace('.', ',')}%
                          </td>
                          <td />
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}

            <div className="rounded-lg bg-[#212A31] text-white px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 font-label text-[11px] font-semibold">
              <span>Total general ({rutas.length} rutas)</span>
              <div className="flex flex-wrap items-center gap-4 tabular-nums">
                <span>Viajes: {formatARS(totalGeneralViajes)}</span>
                <span>Venta: {formatARS(totalGeneralVenta)}</span>
                <span className="text-[#E9CE8B]">
                  {totalGeneralVenta > 0
                    ? `${((totalGeneralViajes / totalGeneralVenta) * 100).toFixed(2).replace('.', ',')}% s/venta`
                    : '—'}
                </span>
              </div>
            </div>
          </div>
        </AppCard>
      )}

      {/* ── P13: IMPUTACIÓN LOGÍSTICA ── */}
      {subTab === 'imputacion' && (
        <AppCard
          title="Tabla Dinámica — Resumen de Imputación Logística"
          subtitle="Gastos a imputar agrupados por Planta con subtotales mensuales"
          action={
            <AppToggleGroup
              value={impMes}
              onChange={setImpMes}
              options={[
                { id: 'todos', label: 'Todos' },
                { id: 'agosto', label: 'AGOSTO' },
                { id: 'octubre', label: 'OCTUBRE' },
              ]}
            />
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#EFE7D4]/75 border-b border-[#CE9F45]/35 font-label text-[9.5px] uppercase text-[#4F5A62]">
                  <th className="py-2 px-2.5">Planta</th>
                  {impMes !== 'octubre' && <th className="py-2 px-2.5 text-right">Agosto</th>}
                  {impMes !== 'agosto' && <th className="py-2 px-2.5 text-right">Octubre</th>}
                  <th className="py-2 px-2.5 text-right">Total general</th>
                  <th className="py-2 px-2.5 text-right">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E252B]/[0.06]">
                {IMPUTACION_ROWS.map((r) => {
                  const rowTotal =
                    impMes === 'agosto'
                      ? r.agosto
                      : impMes === 'octubre'
                        ? r.octubre
                        : r.agosto + r.octubre;
                  const grand = IMPUTACION_ROWS.reduce(
                    (acc, x) =>
                      acc +
                      (impMes === 'agosto'
                        ? x.agosto
                        : impMes === 'octubre'
                          ? x.octubre
                          : x.agosto + x.octubre),
                    0
                  );
                  return (
                    <tr key={r.planta} className="hover:bg-[#1E252B]/[0.02]">
                      <td className="py-1.5 px-2.5 font-semibold text-[#1E252B]">{r.planta}</td>
                      {impMes !== 'octubre' && (
                        <td className="py-1.5 px-2.5 text-right font-label tabular-nums text-[#5F6A72]">
                          {r.agosto > 0 ? formatARS(r.agosto) : '—'}
                        </td>
                      )}
                      {impMes !== 'agosto' && (
                        <td className="py-1.5 px-2.5 text-right font-label tabular-nums text-[#5F6A72]">
                          {formatARS(r.octubre)}
                        </td>
                      )}
                      <td className="py-1.5 px-2.5 text-right font-label font-semibold tabular-nums bg-[#FCF1DA]/65 text-[#1E252B]">
                        {formatARS(rowTotal)}
                      </td>
                      <td className="py-1.5 px-2.5 text-right font-label tabular-nums text-[#5F6A72]">
                        {grand > 0 ? `${((rowTotal / grand) * 100).toFixed(2).replace('.', ',')}%` : '0,00%'}
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-[#212A31] text-white font-semibold">
                  <td className="py-2 px-2.5">Total general</td>
                  {impMes !== 'octubre' && (
                    <td className="py-2 px-2.5 text-right font-label tabular-nums">
                      {formatARS(IMPUTACION_ROWS.reduce((a, x) => a + x.agosto, 0))}
                    </td>
                  )}
                  {impMes !== 'agosto' && (
                    <td className="py-2 px-2.5 text-right font-label tabular-nums">
                      {formatARS(IMPUTACION_ROWS.reduce((a, x) => a + x.octubre, 0))}
                    </td>
                  )}
                  <td className="py-2 px-2.5 text-right font-label tabular-nums text-[#E9CE8B]">
                    {formatARS(
                      IMPUTACION_ROWS.reduce(
                        (a, x) =>
                          a +
                          (impMes === 'agosto'
                            ? x.agosto
                            : impMes === 'octubre'
                              ? x.octubre
                              : x.agosto + x.octubre),
                        0
                      )
                    )}
                  </td>
                  <td className="py-2 px-2.5 text-right font-label tabular-nums">100,00%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </AppCard>
      )}
    </div>
  );
}
