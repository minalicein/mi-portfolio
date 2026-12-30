import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { LOOKER_PAGES } from '../../data/lookerData';
import { DeliRutaLogo } from '../DeliRutaLogo';
import { InteractiveEnLocalizer } from '../../i18n/InteractiveEnLocalizer';
import { useLanguage } from '../../i18n/LanguageContext';
import { LookerGuidePage } from './LookerGuidePages';
import {
  LookerPage1,
  LookerPage2,
  LookerPage3,
  LookerPage4,
  LookerPage5,
} from './LookerPagesPart1';
import {
  LookerPage6,
  LookerPage7,
  LookerPage8,
  LookerPage9,
} from './LookerPagesPart2';

const PAGE_EXPLANATIONS: { page: number; label: string; why: string }[] = [
  {
    page: 1,
    label: '01. Portada · Control Integral',
    why: 'Reúne RR. HH., flota, entregas, combustible y costos en una vista ejecutiva para detectar desvíos generales de un vistazo antes de entrar al detalle.',
  },
  {
    page: 2,
    label: '02. Presentismo',
    why: 'Mide disponibilidad diaria, puntualidad de fichada (incluidos turnos nocturnos) y causas de ausencia para anticipar faltantes de dotación y rotación.',
  },
  {
    page: 3,
    label: '03. Horas Extra',
    why: 'Separa horas al 50% (hábiles) y 100% (fines de semana/feriados) y concilia trabajadas vs. pagadas para controlar el costo laboral y el banco de horas.',
  },
  {
    page: 4,
    label: '04. Detenciones',
    why: 'Distingue la inactividad general en ruta de las estadías en geocercas de planta. El selector Total vs. Promedio revela si pesa el volumen o la demora por parada.',
  },
  {
    page: 5,
    label: '05. Gastos Unidades',
    why: 'Separa repuestos de mano de obra e identifica qué patentes y proveedores concentran el mayor gasto de mantenimiento para priorizar decisiones sobre la flota.',
  },
  {
    page: 6,
    label: '06. Distribución de Módulos',
    why: 'Abre la estructura financiera por naturaleza (personal, costos variables y fijos) y por zona operativa para entender cuánto cuesta realmente cada operación.',
  },
  {
    page: 7,
    label: '07. QuadMinds (Entregas)',
    why: 'Evalúa la calidad de última milla: pedidos entregados vs. fallidos, cumplimiento de ventana horaria (SLA), puntualidad de ruta (OTD) y desvío de km.',
  },
  {
    page: 8,
    label: '08. Tablero de Control',
    why: 'Audita el cruce entre viajes planificados (Citaciones) y ejecutados en el TMS, y mide el cumplimiento de salida de planta en hasta 60 minutos (30m carga + 30m post-carga).',
  },
  {
    page: 9,
    label: '09. Combustible',
    why: 'Controla litros cargados, gasto total, precio medio por litro, porcentaje de tickets rendidos y rendimiento por unidad para detectar desvíos o faltantes.',
  },
];

const PAGE_EXPLANATIONS_EN: { page: number; label: string; why: string }[] = [
  {
    page: 1,
    label: '01. Cover · Executive Overview',
    why: 'Brings HR, fleet, deliveries, fuel, and costs together in one executive view to spot overall variances at a glance before drilling into details.',
  },
  {
    page: 2,
    label: '02. Attendance',
    why: 'Tracks daily availability, clock-in punctuality (including night shifts), and absence causes to anticipate staffing gaps and turnover.',
  },
  {
    page: 3,
    label: '03. Overtime',
    why: 'Separates 50% (weekday) and 100% (weekend/holiday) overtime and reconciles worked vs. paid hours to control labor costs and time banks.',
  },
  {
    page: 4,
    label: '04. Fleet Downtime',
    why: 'Distinguishes general on-route idle time from dwell time inside plant geofences. The Total vs. Average toggle shows whether volume or per-stop delay drives the loss.',
  },
  {
    page: 5,
    label: '05. Fleet Expenses',
    why: 'Separates spare parts from labor and highlights which plates and vendors concentrate maintenance spending to prioritize fleet decisions.',
  },
  {
    page: 6,
    label: '06. Cost Allocation',
    why: 'Breaks down financial structure by nature (labor, variable, and fixed costs) and operating zone to show the true cost of running each operation.',
  },
  {
    page: 7,
    label: '07. QuadMinds (Deliveries)',
    why: 'Evaluates last-mile quality: delivered vs. failed orders, time-window compliance (SLA), on-time delivery (OTD), and kilometer variance.',
  },
  {
    page: 8,
    label: '08. Control Board',
    why: 'Audits planned trips (Dispatch) against executed TMS trips and measures plant departure compliance within 60 minutes (30m loading + 30m post-loading).',
  },
  {
    page: 9,
    label: '09. Fuel Control',
    why: 'Monitors liters loaded, total spend, average price per liter, receipt submission rate, and fuel efficiency by unit to detect variances or missing receipts.',
  },
];

interface LookerDashboardPreviewProps {
  initialPage?: number;
}

export function LookerDashboardPreview({ initialPage = 1 }: LookerDashboardPreviewProps) {
  const { t, isEn } = useLanguage();
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [fullscreen, setFullscreen] = useState(false);

  // Contextual interactive filters inside the report header (Pages 1–9)
  const [p1Range, setP1Range] = useState<'all' | 'early' | 'late'>('all');
  const [presTurno, setPresTurno] = useState('Todos');
  const [presSede, setPresSede] = useState('Todas');
  const [hePeriodo, setHePeriodo] = useState('Todos');
  const [heCategoria, setHeCategoria] = useState('Todas');
  const [detMode, setDetMode] = useState<'total' | 'promedio'>('total');
  const [detOperacion, setDetOperacion] = useState('Todas');
  const [gastoMes, setGastoMes] = useState('Todos');
  const [gastoTipo, setGastoTipo] = useState<'Todos' | 'repuesto' | 'mo'>('Todos');
  const [modZona, setModZona] = useState('Todas');
  const [modTipo, setModTipo] = useState<'Todos' | 'personal' | 'variable' | 'fijo'>('Todos');
  const [ctrlPlanta, setCtrlPlanta] = useState('Todas');
  const [combPlanta, setCombPlanta] = useState('Todas');

  const resetCurrentPageFilters = () => {
    setP1Range('all');
    setPresTurno('Todos');
    setPresSede('Todas');
    setHePeriodo('Todos');
    setHeCategoria('Todas');
    setDetMode('total');
    setDetOperacion('Todas');
    setGastoMes('Todos');
    setGastoTipo('Todos');
    setModZona('Todas');
    setModTipo('Todos');
    setCtrlPlanta('Todas');
    setCombPlanta('Todas');
  };

  const hasHeaderFilter =
    (currentPage === 1 && p1Range !== 'all') ||
    (currentPage === 2 && (presTurno !== 'Todos' || presSede !== 'Todas')) ||
    (currentPage === 3 && (hePeriodo !== 'Todos' || heCategoria !== 'Todas')) ||
    (currentPage === 4 && (detMode !== 'total' || detOperacion !== 'Todas')) ||
    (currentPage === 5 && (gastoMes !== 'Todos' || gastoTipo !== 'Todos')) ||
    (currentPage === 6 && (modZona !== 'Todas' || modTipo !== 'Todos')) ||
    (currentPage === 8 && ctrlPlanta !== 'Todas') ||
    (currentPage === 9 && combPlanta !== 'Todas');

  useEffect(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
      if (e.key === 'ArrowRight') setCurrentPage((p) => Math.min(12, p + 1));
      if (e.key === 'ArrowLeft') setCurrentPage((p) => Math.max(1, p - 1));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [fullscreen]);

  const meta = LOOKER_PAGES[currentPage - 1] ?? LOOKER_PAGES[0];

  const renderPageContent = () => {
    switch (currentPage) {
      case 1:
        return <LookerPage1 periodRange={p1Range} />;
      case 2:
        return (
          <LookerPage2
            selectedTurno={presTurno}
            selectedSede={presSede}
            onTurnoChange={setPresTurno}
          />
        );
      case 3:
        return (
          <LookerPage3
            selectedPeriodo={hePeriodo}
            selectedCategoria={heCategoria}
            onPeriodoChange={setHePeriodo}
            onCategoriaChange={setHeCategoria}
          />
        );
      case 4:
        return <LookerPage4 tiempoMode={detMode} selectedOperacion={detOperacion} />;
      case 5:
        return (
          <LookerPage5
            selectedMes={gastoMes}
            selectedTipo={gastoTipo}
            onMesChange={setGastoMes}
          />
        );
      case 6:
        return <LookerPage6 selectedZona={modZona} selectedTipoGasto={modTipo} />;
      case 7:
        return <LookerPage7 />;
      case 8:
        return <LookerPage8 selectedPlanta={ctrlPlanta} onPlantaChange={setCtrlPlanta} />;
      case 9:
        return <LookerPage9 selectedPlanta={combPlanta} onPlantaChange={setCombPlanta} />;
      case 10:
      case 11:
      case 12:
        return <LookerGuidePage page={currentPage} onJumpToPage={setCurrentPage} />;
      default:
        return <LookerPage1 periodRange={p1Range} />;
    }
  };

  const reportBody = (isModal: boolean) => (
    <div
      className={`rounded-xl overflow-hidden border border-[#B9C7D8] bg-[#E8EEF5] text-[#0F172A] shadow-[0_18px_44px_-18px_rgba(11,25,44,0.34)] flex flex-col ${
        isModal ? 'w-full max-w-[1400px] max-h-[94vh]' : 'w-full'
      }`}
    >
      {/* Executive Midnight Navy Header with Subtle Brass Accent */}
      <div
        className="relative text-white px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0 border-b border-[#B0863B]/45"
        style={{
          background:
            'radial-gradient(circle at 88% 15%, rgba(56,105,163,0.32), transparent 46%), radial-gradient(circle at 12% 110%, rgba(176,134,59,0.16), transparent 44%), linear-gradient(135deg, #091526 0%, #0F233D 55%, #163356 100%)',
        }}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="shrink-0 rounded-xl ring-1 ring-[#E6C78B]/40 shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
            title="DeliRuta Distribución"
          >
            <DeliRutaLogo className="w-11 h-11 sm:w-12 sm:h-12 block" />
          </div>
          <div className="min-w-0">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#E6C78B] leading-none mb-1">
              DeliRuta Distribución
            </div>
            <h3 className="font-headline font-bold text-lg sm:text-[21px] leading-tight tracking-tight truncate text-white">
              {meta.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-[#CBD5E1] leading-snug truncate max-w-xl mt-0.5">
              {meta.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Header Filters matching each page */}
        <div className="flex flex-wrap items-center gap-2">
          {currentPage === 1 && (
            <div
              className="inline-flex rounded-md border border-white/20 bg-white/10 p-0.5"
              role="group"
              aria-label={isEn ? 'Filter period range' : 'Filtrar período'}
            >
              {(
                [
                  ['all', isEn ? 'Full' : 'Todo'],
                  ['early', isEn ? 'First half' : '1.ª mitad'],
                  ['late', isEn ? 'Latest' : 'Reciente'],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setP1Range(k)}
                  className={`px-2.5 py-1 rounded text-[10.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    p1Range === k ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          {currentPage === 2 && (
            <>
              <select
                aria-label="Filtrar turno"
                value={presTurno}
                onChange={(e) => setPresTurno(e.target.value)}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todos">Turno: Todos</option>
                <option value="Mañana">Turno Mañana</option>
                <option value="Noche">Turno Noche</option>
              </select>
              <select
                aria-label="Filtrar sede"
                value={presSede}
                onChange={(e) => setPresSede(e.target.value)}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todas">SEDE: Todas</option>
                <option value="Planta Norte">Planta Norte</option>
                <option value="Planta Sur">Planta Sur</option>
                <option value="Planta Oeste">Planta Oeste</option>
                <option value="Planta Centro">Planta Centro</option>
                <option value="Depósito Alfa">Depósito Alfa</option>
              </select>
            </>
          )}

          {currentPage === 3 && (
            <>
              <select
                aria-label={isEn ? 'Filter period' : 'Filtrar período'}
                value={hePeriodo}
                onChange={(e) => setHePeriodo(e.target.value)}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todos">{isEn ? 'Period: All' : 'Período: Todos'}</option>
                <option value="oct 2026">oct 2026</option>
                <option value="nov 2026">nov 2026</option>
                <option value="dic 2026">dic 2026</option>
              </select>
              <select
                aria-label={isEn ? 'Filter role' : 'Filtrar categoría'}
                value={heCategoria}
                onChange={(e) => setHeCategoria(e.target.value)}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todas">{isEn ? 'Role: All' : 'Categoría: Todas'}</option>
                <option value="Ayudante Chofer">Ayudante Chofer</option>
                <option value="Chofer Inicial">Chofer Inicial</option>
                <option value="Auxiliar Depósito">Auxiliar Depósito</option>
                <option value="Coordinador">Coordinador</option>
                <option value="Chofer Titular">Chofer Titular</option>
                <option value="Jefe de Turno">Jefe de Turno</option>
              </select>
            </>
          )}

          {currentPage === 4 && (
            <>
              <select
                aria-label="Cambiar vista Tiempo Dinámico"
                value={detMode}
                onChange={(e) => setDetMode(e.target.value as 'total' | 'promedio')}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="total">Vista: Tiempo Total</option>
                <option value="promedio">Vista: Tiempo Promedio</option>
              </select>
              <select
                aria-label={isEn ? 'Filter operation' : 'Filtrar operación'}
                value={detOperacion}
                onChange={(e) => setDetOperacion(e.target.value)}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todas">{isEn ? 'Operation: All' : 'Operación: Todas'}</option>
                <option value="Operación Gamma">Operación Gamma</option>
                <option value="Operación Beta">Operación Beta</option>
                <option value="Operación Alfa">Operación Alfa</option>
              </select>
            </>
          )}

          {currentPage === 5 && (
            <>
              <select
                aria-label={isEn ? 'Filter month' : 'Filtrar mes'}
                value={gastoMes}
                onChange={(e) => setGastoMes(e.target.value)}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todos">{isEn ? 'Month: All' : 'Mes: Todos'}</option>
                <option value="agosto">agosto</option>
                <option value="septiembre">septiembre</option>
                <option value="octubre">octubre</option>
                <option value="noviembre">noviembre</option>
                <option value="diciembre">diciembre</option>
              </select>
              <select
                aria-label={isEn ? 'Filter expense type' : 'Filtrar tipo de gasto'}
                value={gastoTipo}
                onChange={(e) => setGastoTipo(e.target.value as 'Todos' | 'repuesto' | 'mo')}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todos">{isEn ? 'Type: All' : 'Tipo: Todos'}</option>
                <option value="repuesto">{isEn ? 'Parts only' : 'Solo Repuestos'}</option>
                <option value="mo">{isEn ? 'Labor only' : 'Solo Mano de Obra'}</option>
              </select>
            </>
          )}

          {currentPage === 6 && (
            <>
              <select
                aria-label={isEn ? 'Filter zone' : 'Filtrar zona'}
                value={modZona}
                onChange={(e) => setModZona(e.target.value)}
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todas">{isEn ? 'Zone: All' : 'Zona: Todas'}</option>
                <option value="Zona A">Zona A</option>
                <option value="Zona B">Zona B</option>
                <option value="Zona C">Zona C</option>
                <option value="Zona D">Zona D</option>
              </select>
              <select
                aria-label={isEn ? 'Filter cost category' : 'Filtrar categoría de gasto'}
                value={modTipo}
                onChange={(e) =>
                  setModTipo(e.target.value as 'Todos' | 'personal' | 'variable' | 'fijo')
                }
                className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
              >
                <option value="Todos">{isEn ? 'Category: All' : 'Gasto: Todos'}</option>
                <option value="personal">{isEn ? 'Payroll' : 'Personal'}</option>
                <option value="variable">{isEn ? 'Variable' : 'Variable'}</option>
                <option value="fijo">{isEn ? 'Fixed' : 'Fijo'}</option>
              </select>
            </>
          )}

          {currentPage === 8 && (
            <select
              aria-label="Filtrar planta en Tablero de Control"
              value={ctrlPlanta}
              onChange={(e) => setCtrlPlanta(e.target.value)}
              className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
            >
              <option value="Todas">Planta: Todas</option>
              <option value="Planta Oeste">Planta Oeste</option>
              <option value="Planta Centro">Planta Centro</option>
              <option value="Depósito Beta">Depósito Beta</option>
              <option value="Planta Norte">Planta Norte</option>
              <option value="Planta Sur">Planta Sur</option>
              <option value="Depósito Alfa">Depósito Alfa</option>
            </select>
          )}

          {currentPage === 9 && (
            <select
              aria-label="Filtrar planta en Combustible"
              value={combPlanta}
              onChange={(e) => setCombPlanta(e.target.value)}
              className="rounded-md bg-white/95 text-[#0F172A] text-[11px] font-semibold px-3 py-1.5 border border-[#CBD5E1] shadow-sm cursor-pointer focus:outline-none"
            >
              <option value="Todas">Planta: Todas</option>
              <option value="PLANTA A">Planta A</option>
              <option value="PLANTA B">Planta B</option>
              <option value="PLANTA C">Planta C</option>
            </select>
          )}

          {hasHeaderFilter && (
            <button
              type="button"
              onClick={resetCurrentPageFilters}
              className="rounded-md bg-white/15 hover:bg-white/25 border border-white/25 text-white text-[10.5px] font-semibold px-2.5 py-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              {isEn ? 'Reset' : 'Limpiar'}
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

      {currentPage <= 9 && (
        <div className="bg-[#F4F7FC] border-b border-[#D5DFEB] px-4 sm:px-5 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#526071]">
          <span>
            {hasHeaderFilter
              ? isEn
                ? 'Active filters applied — KPIs, charts, and tables update dynamically.'
                : 'Filtros activos aplicados — KPIs, gráficos y tablas se recalculan en vivo.'
              : isEn
                ? 'Tip: Click bars, donut slices, table rows, or legend items to filter and isolate series.'
                : 'Tip: Hacé clic en barras, sectores de dona, filas o leyendas para filtrar y aislar series.'}
          </span>
          {hasHeaderFilter && (
            <button
              type="button"
              onClick={resetCurrentPageFilters}
              className="font-semibold text-[#123052] hover:text-[#B42318] cursor-pointer whitespace-nowrap"
            >
              × {isEn ? 'Clear filters' : 'Quitar filtros'}
            </button>
          )}
        </div>
      )}

      {/* Dimensional Architectural Canvas Background */}
      <div
        className={`p-3.5 sm:p-4 lg:p-5 ${isModal ? 'overflow-y-auto flex-1' : ''}`}
        style={{
          backgroundColor: '#E8EEF5',
          backgroundImage:
            'radial-gradient(circle at 14% 12%, rgba(255,255,255,0.88) 0%, transparent 40%), radial-gradient(circle at 90% 8%, rgba(176,134,59,0.10) 0%, transparent 38%), radial-gradient(circle at 82% 88%, rgba(18,48,82,0.10) 0%, transparent 44%), radial-gradient(rgba(18,48,82,0.08) 1px, transparent 1px), linear-gradient(180deg, #EBF0F7 0%, #E1E8F1 100%)',
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 20px 20px, 100% 100%',
        }}
      >
        {renderPageContent()}
      </div>

      {/* Executive Report Footer */}
      <div className="bg-gradient-to-r from-[#DCE4EE] via-[#E5ECF4] to-[#DCE4EE] border-t border-[#C4D0DF] px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#334155] shrink-0">
        <p className="leading-snug max-w-3xl">
          <strong className="font-bold text-[#0F172A]">Lectura rápida: </strong>
          {meta.quickRead}
        </p>
        <span className="text-[10px] font-medium text-[#475569] whitespace-nowrap tabular-nums">
          Datos 100% anonimizados y aleatorizados · Página {currentPage} / 12
        </span>
      </div>
    </div>
  );

  const renderNavigationBar = (inModal: boolean) => (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
      <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1">
        <button
          type="button"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          aria-label={t('Página anterior', 'Previous page')}
          className={`inline-flex items-center justify-center w-7 h-7 rounded-md border disabled:opacity-35 cursor-pointer shrink-0 shadow-xs transition-colors ${
            inModal
              ? 'border-[#CBD5E1] bg-white text-[#0F233D] hover:border-[#0F233D]'
              : 'glass-inset text-on-surface dark:text-slate-100 hover:border-primary dark:hover:border-sky-300/60'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        {LOOKER_PAGES.map((p) => {
          const active = p.page === currentPage;
          return (
            <button
              key={p.page}
              type="button"
              onClick={() => setCurrentPage(p.page)}
              className={`px-2.5 py-1 rounded-md font-label text-[11px] transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#0F233D] dark:bg-sky-400 text-white dark:text-slate-950 border-[#0F233D] dark:border-sky-300 font-medium shadow-sm'
                  : inModal
                    ? p.group === 'guia'
                      ? 'bg-slate-50 text-[#00355F] border-[#CBD5E1] hover:border-[#0F233D]'
                      : 'bg-white text-slate-600 border-[#CBD5E1] hover:text-slate-900 hover:border-[#0F233D]'
                    : p.group === 'guia'
                      ? 'bg-white/80 dark:bg-sky-400/10 text-primary dark:text-sky-200 border-outline-variant/80 dark:border-sky-300/25 hover:border-[#0F233D] dark:hover:border-sky-300/60 hover:bg-white dark:hover:bg-sky-400/20'
                      : 'bg-white/75 dark:bg-white/5 text-on-surface-variant dark:text-slate-300 border-outline-variant/75 dark:border-white/12 hover:text-on-surface dark:hover:text-white hover:border-[#0F233D] dark:hover:border-white/30'
              }`}
            >
              {p.page}. {p.shortLabel}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setCurrentPage((p) => Math.min(12, p + 1))}
          disabled={currentPage === 12}
          aria-label={t('Página siguiente', 'Next page')}
          className={`inline-flex items-center justify-center w-7 h-7 rounded-md border disabled:opacity-35 cursor-pointer shrink-0 shadow-xs transition-colors ${
            inModal
              ? 'border-[#CBD5E1] bg-white text-[#0F233D] hover:border-[#0F233D]'
              : 'glass-inset text-on-surface dark:text-slate-100 hover:border-primary dark:hover:border-sky-300/60'
          }`}
        >
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setFullscreen(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F233D] dark:bg-sky-500 text-white dark:text-slate-950 hover:bg-[#163356] dark:hover:bg-sky-400 text-xs font-label font-medium transition-colors cursor-pointer whitespace-nowrap shadow-sm shrink-0"
      >
        <Maximize2 className="w-3 h-3" aria-hidden="true" />
        <span>{t('Pantalla completa', 'Fullscreen')}</span>
      </button>
    </div>
  );

  const activeExplanations = isEn ? PAGE_EXPLANATIONS_EN : PAGE_EXPLANATIONS;

  return (
    <div className="w-full">
      <InteractiveEnLocalizer>
        {renderNavigationBar(false)}
        <div className="preview-light-frame text-on-surface">{reportBody(false)}</div>
        <div className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-on-surface-variant dark:text-slate-400">
          <span>
            {t(
              'Vista vectorial interactiva de 12 páginas · hover sobre gráficos y filtros activos.',
              'Interactive 12-page vector preview · hover charts and use live filters.'
            )}
          </span>
          <span className="font-label text-primary dark:text-sky-300">
            {t('Página', 'Page')} {currentPage}: {meta.title}
          </span>
        </div>
      </InteractiveEnLocalizer>

      {/* Reader-friendly explanation of each page & indicator */}
      <div className="mt-5 border-t border-slate-900/10 dark:border-white/10 pt-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-headline font-bold text-base text-on-surface dark:text-white">
            {t(
              'Qué decisión respalda cada página del tablero',
              'What decision each dashboard page supports'
            )}
          </h4>
          <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
            {t('Guía ampliada en páginas 10 a 12', 'Extended guide on pages 10 to 12')}
          </span>
        </div>

        <p className="text-xs sm:text-[13px] text-on-surface-variant dark:text-slate-300 leading-relaxed max-w-4xl">
          {t(
            'Diseñado para separar escalas y evitar lecturas engañosas: responde dónde se frena la flota, si la dotación y las horas extra están en control, cuánto cuesta operar cada zona y cómo rinden las entregas y el consumo de combustible.',
            'Built to separate scales and avoid misleading reads: it answers where the fleet slows down, whether staffing and overtime are under control, what each zone costs to run, and how deliveries and fuel efficiency perform.'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeExplanations.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => setCurrentPage(item.page)}
                className={`text-left p-3.5 transition-all cursor-pointer flex flex-col gap-1 ${
                  active
                    ? 'rounded-xl border border-primary/50 dark:border-sky-300/45 bg-white/85 dark:bg-sky-400/15 shadow-sm'
                    : 'glass-subcard hover:border-primary/40 dark:hover:border-sky-300/35'
                }`}
              >
                <span className="font-label text-xs font-semibold text-primary dark:text-sky-300">
                  {item.label}
                </span>
                <span className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                  {item.why}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(`Vista completa: ${meta.title}`, `Fullscreen view: ${meta.title}`)}
          onClick={() => setFullscreen(false)}
          className="fixed inset-0 z-50 bg-[#07111E]/85 backdrop-blur-md p-3 sm:p-6 flex flex-col items-center justify-center gap-2.5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1400px] flex flex-col gap-2 max-h-[95vh]"
          >
            <InteractiveEnLocalizer className="flex flex-col gap-2 max-h-[95vh]">
              <div className="bg-white/95 backdrop-blur rounded-xl px-3 py-2 border border-[#CBD5E1] shadow-md text-on-surface">
                {renderNavigationBar(true)}
              </div>
              <div className="text-on-surface">{reportBody(true)}</div>
            </InteractiveEnLocalizer>
          </div>
        </div>
      )}
    </div>
  );
}
