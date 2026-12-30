import { useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplets,
  FileCheck2,
  Fuel,
  Plus,
  Truck,
} from 'lucide-react';
import {
  APP_COLORS,
  COMBUSTIBLE_MENSUAL,
  COMBUSTIBLE_PLANTA,
  formatARS,
  INITIAL_CITACIONES_ROWS,
  INITIAL_COMBUSTIBLE_ROWS,
  type CitacionEstado,
  type CitacionRow,
  type CombustibleDominioRow,
} from '../../data/saboresAppData';
import { AppCard, AppDonut, AppKpi, AppToggleGroup } from './AppPrimitives';

/* ── PAGE 6: COMBUSTIBLE ── */
export function CombustibleView() {
  const [mode, setMode] = useState<'vis' | 'carga'>('vis');
  const [rows, setRows] = useState<CombustibleDominioRow[]>(INITIAL_COMBUSTIBLE_ROWS);
  const [plantaFilter, setPlantaFilter] = useState('Todas');
  const [dominio, setDominio] = useState('AG525FX');
  const [litros, setLitros] = useState('');
  const [precio, setPrecio] = useState('1210');

  const filtered = useMemo(
    () => (plantaFilter === 'Todas' ? rows : rows.filter((r) => r.planta === plantaFilter)),
    [plantaFilter, rows]
  );

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const l = parseFloat(litros);
    const p = parseFloat(precio);
    if (!Number.isFinite(l) || l <= 0 || !Number.isFinite(p) || p <= 0) return;
    setRows((prev) =>
      prev.map((r) =>
        r.dominio === dominio
          ? {
              ...r,
              litros: r.litros + l,
              importe: r.importe + l * p,
              precio: (r.importe + l * p) / (r.litros + l),
            }
          : r
      )
    );
    setLitros('');
    setMode('vis');
  };

  const totalLitros = filtered.reduce((acc, r) => acc + r.litros, 0);
  const totalImporte = filtered.reduce((acc, r) => acc + r.importe, 0);

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-headline font-bold text-xl text-[#1E252B] leading-tight">Combustible</h3>
          <p className="text-[11.5px] text-[#5F6A72] mt-0.5">
            Consumo, costos y carga operativa por unidad
          </p>
        </div>
        <AppToggleGroup
          value={mode}
          onChange={setMode}
          options={[
            { id: 'vis', label: 'Visualización' },
            { id: 'carga', label: 'Carga' },
          ]}
        />
      </div>

      {mode === 'carga' ? (
        <AppCard title="Registrar nueva carga de combustible" subtitle="Actualiza el consolidado por dominio en vivo">
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[9.5px] uppercase text-[#5F6A72]">Dominio</span>
              <select
                value={dominio}
                onChange={(e) => setDominio(e.target.value)}
                className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-2 text-[12px]"
              >
                {rows.map((r) => (
                  <option key={r.dominio} value={r.dominio}>
                    {r.dominio} · {r.planta}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-[9.5px] uppercase text-[#5F6A72]">Litros</span>
              <input
                type="number"
                step="0.01"
                min="1"
                required
                value={litros}
                onChange={(e) => setLitros(e.target.value)}
                placeholder="Ej: 185"
                className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-2 text-[12px] tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-[9.5px] uppercase text-[#5F6A72]">Precio / L ($)</span>
              <input
                type="number"
                step="0.01"
                min="1"
                required
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-2 text-[12px] tabular-nums"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 bg-[#212A31] text-white rounded-md px-4 py-2 text-[12px] font-semibold hover:bg-[#313D47] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Registrar carga
            </button>
          </form>
        </AppCard>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            <AppKpi label="Gasto Total" value="$ 113,04 M" sub="dic vs nov 2026" delta="-45,6%" deltaTone="good" icon={<Fuel className="w-3.5 h-3.5" />} />
            <AppKpi label="Volumen (L)" value="93,8 mil" sub="dic vs nov 2026" delta="-47,1%" deltaTone="good" icon={<Droplets className="w-3.5 h-3.5" />} />
            <AppKpi label="Precio / Litro" value="$ 1.205,28" sub="dic vs nov 2026" delta="+3,0%" deltaTone="bad" icon={<Fuel className="w-3.5 h-3.5" />} />
            <AppKpi label="Tickets Recibidos" value="89,4 %" sub="dic vs nov 2026" delta="-1,4%" deltaTone="bad" icon={<FileCheck2 className="w-3.5 h-3.5" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-3">
            <AppCard title="Litros vs. Importe" subtitle="Evolución mensual (ago – dic 2026)">
              <div className="flex items-center gap-3 mb-2 text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-[#3C464E]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#53737E]" /> Litros (mil)
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#3C464E]">
                  <span className="w-2.5 h-[3px] rounded-full bg-[#CE9F45]" /> Importe (M)
                </span>
              </div>
              <div className="flex flex-col w-full min-w-0">
                <div className="relative h-[142px] border-b border-[#1E252B]/15 pt-6">
                  <div className="pointer-events-none absolute inset-x-0 top-6 bottom-0">
                    {[0.25, 0.5, 0.75, 1].map((f) => (
                      <div
                        key={f}
                        className="absolute inset-x-0 border-t border-dashed border-[#1E252B]/[0.07]"
                        style={{ bottom: `${f * 100}%` }}
                      />
                    ))}
                  </div>
                  <div className="relative z-10 h-full flex items-end justify-around gap-3 px-2">
                    {COMBUSTIBLE_MENSUAL.map((m) => {
                      const pct = Math.min(100, Math.max(4, (m.importe / 32) * 100));
                      return (
                        <div key={m.label} className="relative flex-1 flex flex-col items-center justify-end h-full min-w-0">
                          <span
                            className="pointer-events-none absolute font-label text-[8.5px] font-semibold text-[#1E252B] tabular-nums whitespace-nowrap leading-none pb-2.5"
                            style={{ bottom: `${pct}%` }}
                          >
                            ${m.importe.toFixed(1).replace('.', ',')}M
                          </span>
                          <div
                            className="w-full max-w-[38px] rounded-t-sm relative"
                            style={{
                              height: `${pct}%`,
                              backgroundColor: '#53737E',
                            }}
                          >
                            <div
                              className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#CE9F45] border-2 border-white shadow-sm"
                              title={`${m.label}: ${m.litros} mil L · $${m.importe} M`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-start justify-around gap-3 px-2 pt-1.5">
                  {COMBUSTIBLE_MENSUAL.map((m) => (
                    <span key={m.label} className="flex-1 text-center font-label text-[9px] text-[#5F6A72] truncate">
                      {m.label}
                    </span>
                  ))}
                </div>
              </div>
            </AppCard>
            <AppCard title="Consumo por Planta" subtitle="Distribución en litros">
              <AppDonut
                items={COMBUSTIBLE_PLANTA}
                centerTop="Total Litros"
                centerValue="93,8 mil L"
                onSelect={(i) => {
                  const chosen = COMBUSTIBLE_PLANTA[i].label;
                  setPlantaFilter((prev) => (prev === chosen ? 'Todas' : chosen));
                }}
                activeIndex={
                  plantaFilter === 'Todas'
                    ? null
                    : COMBUSTIBLE_PLANTA.findIndex((p) => p.label === plantaFilter)
                }
              />
            </AppCard>
          </div>

          <AppCard
            title="Detalle por Dominio"
            subtitle={`Resumen consolidado · Planta: ${plantaFilter}`}
            action={
              <select
                value={plantaFilter}
                onChange={(e) => setPlantaFilter(e.target.value)}
                className="text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2 py-1"
              >
                <option value="Todas">Todas las plantas</option>
                <option value="Planta Norte">Planta Norte</option>
                <option value="Planta Oeste">Planta Oeste</option>
                <option value="Planta Sur">Planta Sur</option>
              </select>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="border-b border-[#1E252B]/10 font-label text-[9.5px] uppercase text-[#6B767E]">
                    <th className="py-1.5 pr-2">Dominio</th>
                    <th className="py-1.5 pr-2 text-right">Litros</th>
                    <th className="py-1.5 pr-2 text-right">Importe</th>
                    <th className="py-1.5 pr-2 text-right">Precio / L</th>
                    <th className="py-1.5 text-right">Km recorridos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E252B]/[0.06]">
                  {filtered.map((r) => (
                    <tr key={r.dominio} className="hover:bg-[#1E252B]/[0.025]">
                      <td className="py-1.5 pr-2 font-label font-semibold text-[#1E252B]">{r.dominio}</td>
                      <td className="py-1.5 pr-2 text-right font-label tabular-nums">{r.litros.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td className="py-1.5 pr-2 text-right font-label tabular-nums">{formatARS(r.importe)}</td>
                      <td className="py-1.5 pr-2 text-right font-label tabular-nums">{formatARS(r.precio)}</td>
                      <td className="py-1.5 text-right font-label tabular-nums text-[#5F6A72]">
                        {r.km.toLocaleString('es-AR', { minimumFractionDigits: 1 })}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#EFE7D4]/70 font-semibold border-t border-[#CE9F45]/40">
                    <td className="py-2 pr-2">Total ({filtered.length})</td>
                    <td className="py-2 pr-2 text-right font-label tabular-nums">
                      {totalLitros.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="py-2 pr-2 text-right font-label tabular-nums">{formatARS(totalImporte)}</td>
                    <td className="py-2 pr-2 text-right font-label tabular-nums">
                      {formatARS(totalLitros > 0 ? totalImporte / totalLitros : 0)}
                    </td>
                    <td className="py-2 text-right font-label tabular-nums">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </AppCard>
        </>
      )}
    </div>
  );
}

/* ── PAGE 7: CITACIONES ── */
const ESTADO_STYLE: Record<CitacionEstado, string> = {
  PENDIENTE: 'bg-[#F8ECD0] text-[#8E661A]',
  'EN TRÁNSITO': 'bg-[#F5E0B5] text-[#8B5D10]',
  FINALIZADO: 'bg-[#DDF0E8] text-[#167C5B]',
  VENCIDO: 'bg-[#FBE2DF] text-[#BE3F32]',
};

export function CitacionesView() {
  const [mode, setMode] = useState<'vis' | 'carga'>('vis');
  const [rows, setRows] = useState<CitacionRow[]>(INITIAL_CITACIONES_ROWS);
  const [estadoFilter, setEstadoFilter] = useState<'Todos' | CitacionEstado>('Todos');
  const [newPlanta, setNewPlanta] = useState('PLANTA OESTE');
  const [newUnidad, setNewUnidad] = useState('AS533UL');
  const [newHora, setNewHora] = useState('08:30');
  const [newChofer, setNewChofer] = useState('');

  const counts = {
    PENDIENTE: rows.filter((r) => r.estado === 'PENDIENTE').length,
    'EN TRÁNSITO': rows.filter((r) => r.estado === 'EN TRÁNSITO').length,
    FINALIZADO: rows.filter((r) => r.estado === 'FINALIZADO').length,
    VENCIDO: rows.filter((r) => r.estado === 'VENCIDO').length,
  };

  const filtered = estadoFilter === 'Todos' ? rows : rows.filter((r) => r.estado === estadoFilter);

  const handleStatusChange = (id: string, estado: CitacionEstado) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, estado } : r)));
  };

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newChofer.trim()) return;
    setRows((prev) => [
      {
        id: `c-${Date.now()}`,
        planta: newPlanta,
        unidad: newUnidad,
        estado: 'PENDIENTE',
        citacion: newHora,
        carga: '-',
        salida: '-',
        finRuta: '-',
        duracion: '-',
        chofer: newChofer.trim().toUpperCase(),
        ayudantes: 'A ASIGNAR',
        obs: 'CARGA MANUAL',
      },
      ...prev,
    ]);
    setNewChofer('');
    setMode('vis');
  };

  const donutItems = [
    { label: 'PENDIENTE', value: counts.PENDIENTE, color: APP_COLORS.slate },
    { label: 'EN TRÁNSITO', value: counts['EN TRÁNSITO'], color: APP_COLORS.gold },
    { label: 'FINALIZADO', value: counts.FINALIZADO, color: APP_COLORS.emerald },
    { label: 'VENCIDO', value: counts.VENCIDO, color: APP_COLORS.terracotta },
  ];

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-headline font-bold text-xl text-[#1E252B] leading-tight">Citaciones</h3>
          <p className="text-[11.5px] text-[#5F6A72] mt-0.5">
            Seguimiento diario de despachos, horarios y dotación por planta
          </p>
        </div>
        <AppToggleGroup
          value={mode}
          onChange={setMode}
          options={[
            { id: 'vis', label: 'Visualización' },
            { id: 'carga', label: 'Carga' },
          ]}
        />
      </div>

      {mode === 'carga' ? (
        <AppCard title="Nueva citación de despacho" subtitle="Se incorpora en vivo al Despacho del Día">
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 items-end">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[9.5px] uppercase text-[#5F6A72]">Planta</span>
              <select value={newPlanta} onChange={(e) => setNewPlanta(e.target.value)} className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-2 text-[11.5px]">
                <option value="PLANTA OESTE">PLANTA OESTE</option>
                <option value="PNO">PNO</option>
                <option value="PSU">PSU</option>
                <option value="PLANTA FRIO">PLANTA FRIO</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-[9.5px] uppercase text-[#5F6A72]">Unidad</span>
              <input value={newUnidad} onChange={(e) => setNewUnidad(e.target.value.toUpperCase())} className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-2 text-[11.5px] font-label" required />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-[9.5px] uppercase text-[#5F6A72]">Hora citación</span>
              <input type="time" value={newHora} onChange={(e) => setNewHora(e.target.value)} className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-2 text-[11.5px] font-label" required />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-[9.5px] uppercase text-[#5F6A72]">Chofer</span>
              <input value={newChofer} onChange={(e) => setNewChofer(e.target.value)} placeholder="Ej: PEREZ" className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-2 text-[11.5px]" required />
            </label>
            <button type="submit" className="inline-flex items-center justify-center gap-1.5 bg-[#212A31] text-white rounded-md px-4 py-2 text-[12px] font-semibold cursor-pointer">
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Agregar
            </button>
          </form>
        </AppCard>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1E252B]/10 bg-white/60 px-3 py-2">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[#1E252B]">
              <span className="font-label text-[9.5px] uppercase text-[#6B767E]">Jornada visible</span>
              <span className="inline-flex items-center gap-1 bg-white border border-[#1E252B]/15 rounded-md px-2 py-0.5 font-label tabular-nums">
                <ChevronLeft className="w-3 h-3 text-[#6B767E]" aria-hidden="true" />
                20/12/2026
                <ChevronRight className="w-3 h-3 text-[#6B767E]" aria-hidden="true" />
              </span>
            </div>
            <span className="font-label text-[10px] text-[#5F6A72] tabular-nums">
              {rows.length} citaciones en vista
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            <AppKpi label="Citaciones del Día" value={`${rows.length}`} sub="20/12/2026" delta="+10,5%" deltaTone="neutral" icon={<Truck className="w-3.5 h-3.5" />} />
            <AppKpi label="Finalizadas" value={`${counts.FINALIZADO}`} sub={`${Math.round((counts.FINALIZADO / rows.length) * 100)}% del día`} deltaTone="good" icon={<CheckCircle2 className="w-3.5 h-3.5" />} />
            <AppKpi label="En Tránsito / Pend." value={`${counts['EN TRÁNSITO'] + counts.PENDIENTE}`} sub={`${counts['EN TRÁNSITO']} ruta · ${counts.PENDIENTE} pend.`} icon={<Clock className="w-3.5 h-3.5" />} />
            <AppKpi label="Vencidas" value={`${counts.VENCIDO}`} sub="control horario" deltaTone="bad" icon={<AlertTriangle className="w-3.5 h-3.5" />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-3">
            <AppCard title="Citaciones por Estado" subtitle="Clic para filtrar la tabla">
              <AppDonut
                items={donutItems}
                centerTop="Total del día"
                centerValue={`${rows.length}`}
                onSelect={(i) => {
                  const chosen = donutItems[i].label as CitacionEstado;
                  setEstadoFilter((prev) => (prev === chosen ? 'Todos' : chosen));
                }}
                activeIndex={
                  estadoFilter === 'Todos' ? null : donutItems.findIndex((d) => d.label === estadoFilter)
                }
              />
            </AppCard>
            <AppCard title="Estados por Planta" subtitle="Despacho por sector del 20/12/2026">
              {(() => {
                const plantas = ['PSU', 'PNO', 'PLANTA FRIO', 'PLANTA OESTE'];
                const maxCount = Math.max(
                  6,
                  ...plantas.map((pl) => rows.filter((r) => r.planta === pl).length)
                );
                return (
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
                      <div className="relative z-10 h-full flex items-end justify-around gap-3 px-2">
                        {plantas.map((pl) => {
                          const pRows = rows.filter((r) => r.planta === pl);
                          const fin = pRows.filter((r) => r.estado === 'FINALIZADO').length;
                          const tra = pRows.filter((r) => r.estado === 'EN TRÁNSITO').length;
                          const pen = pRows.filter((r) => r.estado === 'PENDIENTE').length;
                          const ven = pRows.filter((r) => r.estado === 'VENCIDO').length;
                          const tot = pRows.length || 1;
                          const barPct = Math.min(
                            100,
                            Math.max(pRows.length > 0 ? 8 : 0, (pRows.length / maxCount) * 100)
                          );
                          return (
                            <div key={pl} className="relative flex-1 flex flex-col items-center justify-end h-full min-w-0">
                              <span
                                className="pointer-events-none absolute font-label text-[9px] font-semibold text-[#1E252B] tabular-nums leading-none pb-1"
                                style={{ bottom: `${barPct}%` }}
                              >
                                {pRows.length}
                              </span>
                              <div
                                className="w-10 max-w-full flex flex-col-reverse gap-[1px] rounded-t-sm overflow-hidden"
                                style={{ height: `${barPct}%` }}
                              >
                                {pen > 0 && <div style={{ height: `${(pen / tot) * 100}%`, backgroundColor: APP_COLORS.slate }} />}
                                {tra > 0 && <div style={{ height: `${(tra / tot) * 100}%`, backgroundColor: APP_COLORS.gold }} />}
                                {fin > 0 && <div style={{ height: `${(fin / tot) * 100}%`, backgroundColor: APP_COLORS.emerald }} />}
                                {ven > 0 && <div style={{ height: `${(ven / tot) * 100}%`, backgroundColor: APP_COLORS.terracotta }} />}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex items-start justify-around gap-3 px-2 pt-1.5">
                      {plantas.map((pl) => (
                        <span key={pl} className="flex-1 text-center font-label text-[8.5px] text-[#5F6A72] truncate" title={pl}>
                          {pl}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </AppCard>
          </div>

          <AppCard
            title="Despacho del Día · 20/12/2026"
            subtitle="Podés cambiar el estado de cualquier citación en vivo"
            action={
              <AppToggleGroup<'Todos' | CitacionEstado>
                value={estadoFilter}
                onChange={setEstadoFilter}
                options={[
                  { id: 'Todos', label: `Todos (${rows.length})` },
                  { id: 'PENDIENTE', label: `Pend. (${counts.PENDIENTE})` },
                  { id: 'EN TRÁNSITO', label: `Ruta (${counts['EN TRÁNSITO']})` },
                  { id: 'FINALIZADO', label: `Fin. (${counts.FINALIZADO})` },
                  { id: 'VENCIDO', label: `Venc. (${counts.VENCIDO})` },
                ]}
              />
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[10.5px]">
                <thead>
                  <tr className="border-b border-[#1E252B]/10 font-label text-[9px] uppercase text-[#6B767E]">
                    <th className="py-1.5 pr-2">Planta</th>
                    <th className="py-1.5 pr-2">Unidad</th>
                    <th className="py-1.5 pr-2">Estado</th>
                    <th className="py-1.5 pr-2">Citación</th>
                    <th className="py-1.5 pr-2">Salida</th>
                    <th className="py-1.5 pr-2">Chofer</th>
                    <th className="py-1.5">Observaciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E252B]/[0.06]">
                  {filtered.map((r) => (
                    <tr key={r.id} className="hover:bg-[#1E252B]/[0.025]">
                      <td className="py-1.5 pr-2 text-[#5F6A72] whitespace-nowrap">{r.planta}</td>
                      <td className="py-1.5 pr-2 font-label font-semibold text-[#1E252B] whitespace-nowrap">{r.unidad}</td>
                      <td className="py-1.5 pr-2">
                        <select
                          aria-label={`Estado de ${r.unidad}`}
                          value={r.estado}
                          onChange={(e) => handleStatusChange(r.id, e.target.value as CitacionEstado)}
                          className={`rounded px-1.5 py-0.5 font-label text-[9.5px] font-semibold cursor-pointer border-0 ${ESTADO_STYLE[r.estado]}`}
                        >
                          <option value="PENDIENTE">PENDIENTE</option>
                          <option value="EN TRÁNSITO">EN TRÁNSITO</option>
                          <option value="FINALIZADO">FINALIZADO</option>
                          <option value="VENCIDO">VENCIDO</option>
                        </select>
                      </td>
                      <td className="py-1.5 pr-2 font-label tabular-nums">{r.citacion}</td>
                      <td className="py-1.5 pr-2 font-label tabular-nums text-[#5F6A72]">{r.salida}</td>
                      <td className="py-1.5 pr-2 font-medium text-[#1E252B]">{r.chofer}</td>
                      <td className="py-1.5 text-[#5F6A72] text-[10px]">{r.obs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AppCard>
        </>
      )}
    </div>
  );
}
