import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Lock,
  Moon,
  Plus,
  Sun,
  Truck,
  User,
  Users,
} from 'lucide-react';
import {
  INITIAL_PERSONAL_ROWS,
  INITIAL_UNIDADES_ROWS,
  type PersonalRow,
  type UnidadRow,
} from '../../data/saboresAppData';
import { DeliRutaLogo } from '../DeliRutaLogo';
import { AppCard, AppKpi, AppToggleGroup } from './AppPrimitives';

/* ── PAGE 1: LOGIN SCREEN ── */
export function LoginScreen({ onEnter }: { onEnter: () => void }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onEnter();
  };

  return (
    <div
      className="relative w-full min-h-[540px] rounded-2xl overflow-hidden flex items-center justify-center p-6"
      style={{
        background:
          'radial-gradient(ellipse at 20% 15%, rgba(83,115,126,0.55), transparent 55%), radial-gradient(ellipse at 85% 85%, rgba(30,45,52,0.9), transparent 55%), linear-gradient(155deg, #2C3A42 0%, #1C262B 45%, #30414A 75%, #192126 100%)',
      }}
    >
      {/* Subtle wave ribbons */}
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        aria-hidden="true"
      >
        <path
          d="M0,180 C300,90 550,270 900,140 C1050,90 1140,120 1200,150 L1200,0 L0,0 Z"
          fill="#7CA0AC"
        />
        <path
          d="M0,450 C320,360 620,540 940,420 C1080,370 1150,390 1200,410 L1200,600 L0,600 Z"
          fill="#0F171A"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[360px] rounded-2xl border border-white/20 bg-[#253138]/75 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] p-7 text-white">
        <div className="flex flex-col items-center text-center mb-6">
          <DeliRutaLogo className="w-16 h-16 shadow-xl mb-3 ring-2 ring-[#E9CE8B]/45 rounded-2xl" />
          <h3 className="font-headline font-bold text-2xl tracking-tight">
            DeliRuta Distribución
          </h3>
          <p className="text-xs text-white/70 mt-1">
            Gestión operativa de logística · Inicio de sesión
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-white/85">Usuario</span>
            <div className="relative">
              <User className="w-4 h-4 text-white/50 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                placeholder="Ingresá tu usuario"
                className="w-full rounded-lg border border-white/20 bg-[#1B2429]/75 pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E9CE8B] focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-white/85">Contraseña</span>
            <div className="relative">
              <Lock className="w-4 h-4 text-white/50 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type={showPass ? 'text' : 'password'}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="Ingresá tu contraseña"
                className="w-full rounded-lg border border-white/20 bg-[#1B2429]/75 pl-9 pr-10 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E9CE8B] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Ocultar contraseña' : 'Ver contraseña'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/55 hover:text-white cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E9CE8B] hover:bg-[#F0D99E] text-[#1E252B] font-semibold text-sm py-2.5 transition-colors cursor-pointer shadow-md"
          >
            <span>Ingresar al sistema</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/15 text-xs">
          <button
            type="button"
            onClick={() => {
              setUser('123');
              setPass('123');
            }}
            className="text-white/80 hover:text-[#E9CE8B] underline underline-offset-2 cursor-pointer"
          >
            Completar demo (123 / 123)
          </button>
          <span className="font-label text-[#E9CE8B]">v2.4</span>
        </div>
      </div>
    </div>
  );
}

/* ── PAGE 14: MAESTRO DE PERSONAL ── */
export function PersonalView() {
  const [rows, setRows] = useState<PersonalRow[]>(INITIAL_PERSONAL_ROWS);
  const [tab, setTab] = useState<'activo' | 'baja'>('activo');
  const [search, setSearch] = useState('');
  const [plantaFilter, setPlantaFilter] = useState('Todas');
  const [showAdd, setShowAdd] = useState(false);
  const [newNombre, setNewNombre] = useState('');
  const [newLegajo, setNewLegajo] = useState('');
  const [newCat, setNewCat] = useState('AYUDANTE DE CHOFER');
  const [newPlanta, setNewPlanta] = useState('PLANTA NORTE');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newNombre.trim() || !newLegajo.trim()) return;
    setRows((prev) => [
      {
        legajo: newLegajo.trim(),
        nombre: newNombre.trim().toUpperCase(),
        ingreso: '29/12/2026',
        categoria: newCat,
        planta: newPlanta,
        turno: 'TD',
        estado: 'activo',
      },
      ...prev,
    ]);
    setNewNombre('');
    setNewLegajo('');
    setShowAdd(false);
  };

  const toggleEstado = (legajo: string) => {
    setRows((prev) =>
      prev.map((r) =>
        r.legajo === legajo ? { ...r, estado: r.estado === 'activo' ? 'baja' : 'activo' } : r
      )
    );
  };

  const filtered = rows.filter(
    (r) =>
      r.estado === tab &&
      (plantaFilter === 'Todas' || r.planta === plantaFilter) &&
      (r.nombre.toLowerCase().includes(search.toLowerCase()) || r.legajo.includes(search))
  );

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-headline font-bold text-xl text-[#1E252B] leading-tight">
            Maestro de Personal
          </h3>
          <p className="text-[11.5px] text-[#5F6A72] mt-0.5">
            Nómina activa e historial completo de Altas y Bajas
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#212A31] text-white px-3 py-1.5 text-[11px] font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          Dar de alta personal
        </button>
      </div>

      {showAdd && (
        <AppCard title="Alta de nuevo legajo">
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-end">
            <input
              value={newLegajo}
              onChange={(e) => setNewLegajo(e.target.value)}
              placeholder="Legajo / DNI"
              required
              className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-1.5 text-[11px]"
            />
            <input
              value={newNombre}
              onChange={(e) => setNewNombre(e.target.value)}
              placeholder="APELLIDO, NOMBRE"
              required
              className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-1.5 text-[11px]"
            />
            <select value={newCat} onChange={(e) => setNewCat(e.target.value)} className="bg-white border border-[#1E252B]/15 rounded-md px-2 py-1.5 text-[11px]">
              <option value="AYUDANTE DE CHOFER">AYUDANTE DE CHOFER</option>
              <option value="CHOFER">CHOFER</option>
              <option value="ADMINISTRATIVO/A">ADMINISTRATIVO/A</option>
            </select>
            <select value={newPlanta} onChange={(e) => setNewPlanta(e.target.value)} className="bg-white border border-[#1E252B]/15 rounded-md px-2 py-1.5 text-[11px]">
              <option value="PLANTA NORTE">PLANTA NORTE</option>
              <option value="PLANTA OESTE">PLANTA OESTE</option>
              <option value="PLANTA SUR">PLANTA SUR</option>
            </select>
            <button type="submit" className="bg-[#167C5B] text-white rounded-md py-1.5 px-3 text-[11px] font-semibold cursor-pointer">
              Guardar alta
            </button>
          </form>
        </AppCard>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <AppKpi label="Personal Activo" value="140" sub="68 TN · 72 TD" icon={<Users className="w-3.5 h-3.5" />} />
        <AppKpi label="Choferes Activos" value="42" sub="incluye a prueba" icon={<Truck className="w-3.5 h-3.5" />} />
        <AppKpi label="Ayudantes Activos" value="80" sub="incluye a prueba" icon={<Users className="w-3.5 h-3.5" />} />
        <AppKpi label="Plantas / Bases" value="4" sub="con dotación activa" icon={<Building2 className="w-3.5 h-3.5" />} />
      </div>

      <AppCard
        title={tab === 'activo' ? 'Dotación Activa' : 'Bajas Históricas'}
        subtitle={`${filtered.length} legajos en vista`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <AppToggleGroup
              value={tab}
              onChange={setTab}
              options={[
                { id: 'activo', label: `Activos (${rows.filter((r) => r.estado === 'activo').length})` },
                { id: 'baja', label: `Bajas (${rows.filter((r) => r.estado === 'baja').length})` },
              ]}
            />
            <select
              value={plantaFilter}
              onChange={(e) => setPlantaFilter(e.target.value)}
              className="text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2 py-1"
            >
              <option value="Todas">Todas</option>
              <option value="PLANTA NORTE">Planta Norte</option>
              <option value="PLANTA OESTE">Planta Oeste</option>
              <option value="PLANTA SUR">Planta Sur</option>
              <option value="OFICINAS CENTRALES">Of. Centrales</option>
            </select>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2 py-1 w-28"
            />
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[10.5px]">
            <thead>
              <tr className="border-b border-[#1E252B]/10 font-label text-[9px] uppercase text-[#6B767E]">
                <th className="py-1.5 pr-2">Legajo</th>
                <th className="py-1.5 pr-2">Apellido y Nombre</th>
                <th className="py-1.5 pr-2">Categoría</th>
                <th className="py-1.5 pr-2">Planta</th>
                <th className="py-1.5 pr-2 text-center">Turno</th>
                <th className="py-1.5 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E252B]/[0.06]">
              {filtered.map((r) => (
                <tr key={r.legajo}>
                  <td className="py-1.5 pr-2 font-label tabular-nums text-[#5F6A72]">{r.legajo}</td>
                  <td className="py-1.5 pr-2 font-semibold text-[#1E252B]">{r.nombre}</td>
                  <td className="py-1.5 pr-2 text-[9.5px] text-[#5F6A72]">{r.categoria}</td>
                  <td className="py-1.5 pr-2 text-[9.5px] text-[#5F6A72]">{r.planta}</td>
                  <td className="py-1.5 pr-2 text-center font-label text-[9.5px]">
                    <span className="inline-flex items-center gap-0.5 text-[#5F6A72]">
                      {r.turno === 'TD' ? <Sun className="w-3 h-3 text-[#C48A28]" /> : <Moon className="w-3 h-3 text-[#212A31]" />}
                      {r.turno}
                    </span>
                  </td>
                  <td className="py-1.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleEstado(r.legajo)}
                      className="px-2 py-0.5 rounded border border-[#1E252B]/15 bg-white hover:border-[#C84E41] text-[9.5px] font-medium cursor-pointer"
                    >
                      {r.estado === 'activo' ? 'Dar de baja' : 'Reactivar'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  );
}

/* ── PAGE 15: MAESTRO DE UNIDADES ── */
export function UnidadesView() {
  const [rows, setRows] = useState<UnidadRow[]>(INITIAL_UNIDADES_ROWS);
  const [estadoTab, setEstadoTab] = useState<'ACTIVA' | 'BAJA' | 'TODAS'>('ACTIVA');
  const [plantaFilter, setPlantaFilter] = useState('Todas');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newPatente, setNewPatente] = useState('');
  const [newPlanta, setNewPlanta] = useState<'PLANTA NORTE' | 'PLANTA OESTE' | 'PLANTA SUR'>('PLANTA NORTE');
  const [newObs, setNewObs] = useState('');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const pat = newPatente.trim().toUpperCase();
    if (!pat) return;
    setRows((prev) => [{ patente: pat, planta: newPlanta, estado: 'ACTIVA', obs: newObs.trim().toUpperCase() || '-' }, ...prev]);
    setNewPatente('');
    setNewObs('');
    setShowAdd(false);
  };

  const toggleUnidad = (patente: string) => {
    setRows((prev) =>
      prev.map((u) => (u.patente === patente ? { ...u, estado: u.estado === 'ACTIVA' ? 'BAJA' : 'ACTIVA' } : u))
    );
  };

  const activas = rows.filter((u) => u.estado === 'ACTIVA');
  const filtered = rows.filter(
    (u) =>
      (estadoTab === 'TODAS' || u.estado === estadoTab) &&
      (plantaFilter === 'Todas' || u.planta === plantaFilter) &&
      u.patente.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-headline font-bold text-xl text-[#1E252B] leading-tight">
            Maestro de Unidades
          </h3>
          <p className="text-[11.5px] text-[#5F6A72] mt-0.5">
            Flota oficial vinculada a Combustible y Citaciones
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#212A31] text-white px-3 py-1.5 text-[11px] font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          Dar de alta unidad
        </button>
      </div>

      {showAdd && (
        <AppCard title="Alta de nueva unidad">
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-end">
            <input
              value={newPatente}
              onChange={(e) => setNewPatente(e.target.value)}
              placeholder="Ej: AG999ZZ"
              required
              className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-1.5 text-[11px] font-label uppercase"
            />
            <select
              value={newPlanta}
              onChange={(e) => setNewPlanta(e.target.value as 'PLANTA NORTE' | 'PLANTA OESTE' | 'PLANTA SUR')}
              className="bg-white border border-[#1E252B]/15 rounded-md px-2 py-1.5 text-[11px]"
            >
              <option value="PLANTA NORTE">PLANTA NORTE</option>
              <option value="PLANTA OESTE">PLANTA OESTE</option>
              <option value="PLANTA SUR">PLANTA SUR</option>
            </select>
            <input
              value={newObs}
              onChange={(e) => setNewObs(e.target.value)}
              placeholder="Observación (opcional)"
              className="bg-white border border-[#1E252B]/15 rounded-md px-2.5 py-1.5 text-[11px]"
            />
            <button type="submit" className="bg-[#167C5B] text-white rounded-md py-1.5 px-3 text-[11px] font-semibold cursor-pointer">
              Guardar unidad
            </button>
          </form>
        </AppCard>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <AppKpi label="Flota Activa" value={`${activas.length}`} sub="unidades operativas" icon={<Truck className="w-3.5 h-3.5" />} />
        <AppKpi label="Planta Norte" value={`${activas.filter((u) => u.planta === 'PLANTA NORTE').length}`} sub="Sede PNO" icon={<Building2 className="w-3.5 h-3.5" />} />
        <AppKpi label="Planta Sur" value={`${activas.filter((u) => u.planta === 'PLANTA SUR').length}`} sub="Sede PSU" icon={<Building2 className="w-3.5 h-3.5" />} />
        <AppKpi label="Planta Oeste" value={`${activas.filter((u) => u.planta === 'PLANTA OESTE').length}`} sub="Sede POE" icon={<Building2 className="w-3.5 h-3.5" />} />
      </div>

      <AppCard
        title="Flota Oficial de Unidades"
        subtitle={`${filtered.length} unidades en vista`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <AppToggleGroup<'ACTIVA' | 'BAJA' | 'TODAS'>
              value={estadoTab}
              onChange={setEstadoTab}
              options={[
                { id: 'ACTIVA', label: 'Activas' },
                { id: 'BAJA', label: 'Bajas' },
                { id: 'TODAS', label: 'Todas' },
              ]}
            />
            <select
              value={plantaFilter}
              onChange={(e) => setPlantaFilter(e.target.value)}
              className="text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2 py-1"
            >
              <option value="Todas">Todas</option>
              <option value="PLANTA NORTE">Planta Norte</option>
              <option value="PLANTA OESTE">Planta Oeste</option>
              <option value="PLANTA SUR">Planta Sur</option>
            </select>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ej: AQ889QD..."
              className="text-[10.5px] rounded-md border border-[#1E252B]/15 bg-white/85 px-2 py-1 w-28"
            />
          </div>
        }
      >
        <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
          <table className="w-full text-left border-collapse text-[10.5px]">
            <thead className="sticky top-0 bg-[#EFE7D4]">
              <tr className="border-b border-[#CE9F45]/35 font-label text-[9px] uppercase text-[#4F5A62]">
                <th className="py-1.5 px-2">Patente</th>
                <th className="py-1.5 px-2">Planta</th>
                <th className="py-1.5 px-2">Estado</th>
                <th className="py-1.5 px-2">Observaciones</th>
                <th className="py-1.5 px-2 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E252B]/[0.06]">
              {filtered.map((u) => (
                <tr key={u.patente} className="hover:bg-[#1E252B]/[0.02]">
                  <td className="py-1.5 px-2 font-label font-semibold text-[#1E252B]">{u.patente}</td>
                  <td className="py-1.5 px-2 text-[9.5px] text-[#5F6A72]">{u.planta}</td>
                  <td className="py-1.5 px-2">
                    <span
                      className={`font-label text-[9.5px] font-semibold ${
                        u.estado === 'ACTIVA' ? 'text-[#167C5B]' : 'text-[#C84E41]'
                      }`}
                    >
                      {u.estado}
                    </span>
                  </td>
                  <td className="py-1.5 px-2 text-[9.5px] text-[#5F6A72]">{u.obs}</td>
                  <td className="py-1.5 px-2 text-right">
                    <button
                      type="button"
                      onClick={() => toggleUnidad(u.patente)}
                      className="px-2 py-0.5 rounded border border-[#1E252B]/15 bg-white hover:border-[#C84E41] text-[9.5px] font-medium cursor-pointer"
                    >
                      {u.estado === 'ACTIVA' ? 'Dar de baja' : 'Reactivar'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  );
}
