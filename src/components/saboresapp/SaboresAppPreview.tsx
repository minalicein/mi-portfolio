import { useEffect, useState } from 'react';
import {
  BarChart3,
  CalendarClock,
  FileSpreadsheet,
  Fuel,
  Landmark,
  LogIn,
  LogOut,
  Maximize2,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Truck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  APP_NAV_GROUPS,
  type AppSectionId,
  type DashboardSubTab,
  type DistribucionSubTab,
} from '../../data/saboresAppData';
import { DeliRutaLogo } from '../DeliRutaLogo';
import { InteractiveEnLocalizer } from '../../i18n/InteractiveEnLocalizer';
import { useLanguage } from '../../i18n/LanguageContext';
import { GastosUnidadesView, DistribucionView, LiquidacionView } from './AdminViews';
import { DashboardSubViews } from './DashboardSubViews';
import { LoginScreen, PersonalView, UnidadesView } from './MaestrosAndLogin';
import { CitacionesView, CombustibleView } from './OperacionViews';

const SECTION_ICONS: Record<AppSectionId, typeof BarChart3> = {
  dashboard: BarChart3,
  combustible: Fuel,
  citaciones: CalendarClock,
  liquidacion: FileSpreadsheet,
  'gastos-unidades': Wrench,
  distribucion: Landmark,
  personal: Users,
  unidades: Truck,
};

function AppShellContent({
  onToggleFullscreen,
  isFullscreen,
}: {
  onToggleFullscreen?: () => void;
  isFullscreen?: boolean;
}) {
  const [showLogin, setShowLogin] = useState(false);
  const [section, setSection] = useState<AppSectionId>('dashboard');
  const [dashSub, setDashSub] = useState<DashboardSubTab>('presentismo');
  const [distSub, setDistSub] = useState<DistribucionSubTab>('visualizacion');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectSection = (id: AppSectionId) => {
    setSection(id);
    setShowLogin(false);
    setMobileMenuOpen(false);
  };

  if (showLogin) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="font-label text-[11px] text-[#5F6A72]">
            Vista previa · Pantalla de inicio de sesión (pág. 1/15)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowLogin(false)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E252B] hover:underline cursor-pointer"
            >
              Volver al panel
            </button>
            {onToggleFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Ver en pantalla completa'}
                className="p-1.5 rounded-md border border-[#1E252B]/15 bg-white text-[#1E252B] hover:bg-[#F5F2EB] cursor-pointer"
              >
                {isFullscreen ? <X className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>
        <LoginScreen onEnter={() => setShowLogin(false)} />
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-2xl border border-[#1E252B]/15 overflow-hidden shadow-[0_18px_45px_-22px_rgba(30,37,43,0.35)] flex flex-col lg:flex-row ${
        isFullscreen ? 'h-[calc(100vh-2rem)]' : 'min-h-[640px] max-h-[820px]'
      }`}
      style={{
        background:
          'radial-gradient(circle at 82% 14%, rgba(233,206,139,0.22), transparent 44%), radial-gradient(circle at 12% 88%, rgba(83,115,126,0.16), transparent 46%), linear-gradient(155deg, #ECE9E1 0%, #E5E1D6 45%, #E7E7E2 100%)',
      }}
    >
      {/* Subtle architectural curved wave background */}
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
      >
        <path
          d="M0,540 C260,440 480,640 820,490 C990,415 1110,435 1200,470 L1200,720 L0,720 Z"
          fill="rgba(255,255,255,0.45)"
        />
        <path
          d="M320,0 C520,160 820,40 1200,190 L1200,0 Z"
          fill="rgba(233,206,139,0.18)"
        />
      </svg>

      {/* Mobile Top Bar */}
      <div className="relative z-20 flex lg:hidden items-center justify-between gap-2 px-3 py-2.5 border-b border-[#1E252B]/10 bg-[#F4F1EA]/90 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Abrir menú lateral"
            className="p-1.5 rounded-md border border-[#1E252B]/15 bg-white text-[#1E252B] cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
          <DeliRutaLogo className="w-7 h-7 shrink-0" />
          <div className="leading-none">
            <div className="font-headline font-bold text-xs text-[#1E252B]">
              DeliRuta Distribución
            </div>
            <div className="text-[9.5px] text-[#5F6A72]">Gestión · Logística</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowLogin(true)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#1E252B]/15 bg-white text-[10px] font-medium text-[#1E252B] cursor-pointer"
          >
            <LogIn className="w-3 h-3" />
            Login
          </button>
          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Ver en pantalla completa'}
              className="p-1.5 rounded-md border border-[#1E252B]/15 bg-white text-[#1E252B] cursor-pointer"
            >
              {isFullscreen ? <X className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Left Sidebar (Desktop persistent, Mobile drawer) */}
      <aside
        className={`${
          mobileMenuOpen ? 'flex' : 'hidden'
        } lg:flex relative z-20 flex-col justify-between shrink-0 overflow-x-hidden border-b lg:border-b-0 lg:border-r border-[#1E252B]/10 bg-[#F4F0E7]/85 backdrop-blur-lg transition-[width,padding] duration-200 ${
          collapsed ? 'lg:w-[72px] p-3 lg:px-2 lg:py-3' : 'lg:w-[228px] p-3'
        }`}
      >
        <div className="flex flex-col gap-3 min-h-0 overflow-y-auto overflow-x-hidden">
          {/* Brand + Collapse */}
          <div
            className={`hidden lg:flex pb-2.5 border-b border-[#1E252B]/[0.08] ${
              collapsed
                ? 'flex-col items-center gap-2'
                : 'flex-row items-center justify-between gap-2'
            }`}
          >
            <div className={`flex items-center min-w-0 ${collapsed ? 'justify-center' : 'gap-2'}`}>
              <DeliRutaLogo className="w-8 h-8 shrink-0" />
              {!collapsed && (
                <div className="min-w-0 leading-tight">
                  <div className="font-headline font-bold text-[12.5px] text-[#1E252B] truncate">
                    DeliRuta Distribución
                  </div>
                  <div className="text-[9.5px] text-[#5F6A72] truncate">Gestión · Logística</div>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-label={collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
              title={collapsed ? 'Expandir menú' : 'Contraer menú'}
              className={`rounded-md text-[#6B767E] hover:text-[#1E252B] hover:bg-[#1E252B]/[0.07] cursor-pointer shrink-0 transition-colors ${
                collapsed ? 'p-1.5 w-8 h-8 flex items-center justify-center' : 'p-1.5'
              }`}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Nav Groups */}
          <nav aria-label="Módulos de la aplicación" className="flex flex-col gap-3">
            {APP_NAV_GROUPS.map((group, groupIdx) => (
              <div
                key={group.label}
                className={`flex flex-col gap-1 ${
                  collapsed && groupIdx > 0 ? 'lg:pt-2 lg:border-t lg:border-[#1E252B]/[0.08]' : ''
                }`}
              >
                {!collapsed && (
                  <span className="font-label text-[9px] uppercase tracking-wider text-[#7A848B] px-2">
                    {group.label}
                  </span>
                )}
                {group.items.map((item) => {
                  const Icon = SECTION_ICONS[item.id];
                  const active = section === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSection(item.id)}
                      title={collapsed ? item.title : undefined}
                      aria-label={item.title}
                      className={`w-full flex items-center rounded-xl transition-all cursor-pointer ${
                        collapsed ? 'justify-center px-0 py-1.5' : 'gap-2.5 px-2 py-2 text-left'
                      } ${
                        active
                          ? 'bg-gradient-to-r from-[#E9CE8B]/95 to-[#E1BE6A]/85 shadow-[0_3px_10px_-4px_rgba(150,108,30,0.45)] text-[#1E252B]'
                          : 'text-[#3C464E] hover:bg-[#1E252B]/[0.05]'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          collapsed ? '' : 'w-7 h-7'
                        } ${
                          active
                            ? 'bg-[#212A31] text-[#E9CE8B]'
                            : 'bg-white/75 border border-[#1E252B]/10 text-[#966C1E]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      {!collapsed && (
                        <span className="min-w-0 leading-tight">
                          <span className="block text-[11.5px] font-semibold truncate">
                            {item.title}
                          </span>
                          <span
                            className={`block text-[9.5px] truncate ${
                              active ? 'text-[#3C331F]' : 'text-[#6B767E]'
                            }`}
                          >
                            {item.subtitle}
                          </span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* User Footer */}
        <div
          className={`mt-3 pt-2.5 border-t border-[#1E252B]/10 flex ${
            collapsed
              ? 'flex-col items-center gap-2'
              : 'items-center justify-between gap-2'
          }`}
        >
          <div className={`flex items-center min-w-0 ${collapsed ? 'justify-center' : 'gap-2'}`}>
            <span
              title={collapsed ? 'Diego Morales · Logística' : undefined}
              className="w-7 h-7 rounded-full bg-[#212A31] text-[#E9CE8B] font-label text-[10px] font-bold flex items-center justify-center shrink-0"
            >
              DM
            </span>
            {!collapsed && (
              <div className="min-w-0 leading-tight">
                <div className="text-[11px] font-semibold text-[#1E252B] truncate">Diego Morales</div>
                <div className="text-[9.5px] text-[#6B767E]">Logística</div>
              </div>
            )}
          </div>
          {collapsed ? (
            <button
              type="button"
              onClick={() => setShowLogin(true)}
              title="Salir"
              aria-label="Salir"
              className="w-8 h-8 rounded-md border border-[#1E252B]/15 bg-white/80 hover:bg-white text-[#1E252B] flex items-center justify-center cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowLogin(true)}
              className="px-2 py-1 rounded-md border border-[#1E252B]/15 bg-white/80 hover:bg-white text-[10px] font-medium text-[#1E252B] cursor-pointer shrink-0"
            >
              Salir
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Scroll Area */}
      <div className="relative z-10 flex-1 min-w-0 overflow-y-auto p-4 sm:p-5">
        {onToggleFullscreen && (
          <div className="hidden lg:flex justify-end mb-1">
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#1E252B]/12 bg-white/65 hover:bg-white text-[10px] font-medium text-[#3C464E] cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <X className="w-3 h-3" /> Cerrar pantalla completa
                </>
              ) : (
                <>
                  <Maximize2 className="w-3 h-3" /> Pantalla completa
                </>
              )}
            </button>
          </div>
        )}

        {section === 'dashboard' && (
          <DashboardSubViews subTab={dashSub} onSubTabChange={setDashSub} />
        )}
        {section === 'combustible' && <CombustibleView />}
        {section === 'citaciones' && <CitacionesView />}
        {section === 'liquidacion' && <LiquidacionView />}
        {section === 'gastos-unidades' && <GastosUnidadesView />}
        {section === 'distribucion' && (
          <DistribucionView subTab={distSub} onSubTabChange={setDistSub} />
        )}
        {section === 'personal' && <PersonalView />}
        {section === 'unidades' && <UnidadesView />}
      </div>
    </div>
  );
}

export function SaboresAppPreview() {
  const { t } = useLanguage();
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen]);

  return (
    <div className="flex flex-col gap-5">
      <InteractiveEnLocalizer className="preview-light-frame text-on-surface">
        <AppShellContent onToggleFullscreen={() => setFullscreen(true)} />
      </InteractiveEnLocalizer>

      {/* Reader-friendly explanation of each area & module */}
      <div className="border-t border-slate-900/10 dark:border-white/10 pt-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-headline font-bold text-base text-on-surface dark:text-white">
            {t('App operativa de carga · DeliRuta Distribución', 'Operational Data-Entry App · DeliRuta Distribución')}
          </h4>
          <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
            {t('4 áreas · 8 módulos', '4 areas · 8 modules')}
          </span>
        </div>

        <p className="text-xs sm:text-[13px] text-on-surface-variant dark:text-slate-300 leading-relaxed max-w-4xl">
          {t(
            'Reemplaza planillas editables por una interfaz única con maestros compartidos y validaciones para reducir errores de carga antes de llegar a BI.',
            'Replaces editable spreadsheets with a unified interface backed by shared master data and validation rules to eliminate entry errors before data reaches BI.'
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              area: t('01. Gerencia · Dashboard', '01. Management · Dashboard'),
              text: t(
                'Centraliza presentismo, horas extra, detenciones y entregas (QuadMinds) para revisar el pulso diario sin saltar entre distintos reportes.',
                'Centralizes attendance, overtime, downtime, and deliveries (QuadMinds) to track daily operations without switching between separate reports.'
              ),
            },
            {
              area: t('02. Operación · Calle y Planta', '02. Operations · Road & Plant'),
              text: t(
                'Combustible registra litros, importe, ticket recibido y rendimiento (L/km). Citaciones arma la salida diaria de unidades y tripulaciones con edición rápida en tabla.',
                'Fuel logs liters, spend, receipt status, and efficiency (L/km). Dispatch schedules daily departures and crew assignments with quick inline table editing.'
              ),
            },
            {
              area: t('03. Administración · Costos', '03. Admin · Costs'),
              text: t(
                'Liquidación ordena novedades por período, Gastos de Unidades sigue talleres y presupuestos, y Distribución de Módulos imputa gastos y viajes por zona.',
                'Payroll Prep organizes period updates, Fleet Expenses tracks repair shops and quotes, and Module Distribution allocates spend and trips by zone.'
              ),
            },
            {
              area: t('04. Maestros · Referencias', '04. Master Data · Reference'),
              text: t(
                'Personal y Unidades mantienen una única nómina oficial y flota con planta asignada para que el resto de las pantallas use datos consistentes.',
                'Staff and Fleet Units maintain one official roster and assigned-plant fleet catalog so every screen shares consistent reference data.'
              ),
            },
          ].map((item) => (
            <div key={item.area} className="glass-subcard p-3.5">
              <div className="font-label text-xs font-semibold text-primary dark:text-sky-300 mb-1">
                {item.area}
              </div>
              <p className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="flex flex-col gap-0.5">
            <span className="font-label font-semibold text-warning dark:text-amber-300">
              {t('Planta fija por patente', 'Locked plant per license plate')}
            </span>
            <span className="text-on-surface-variant dark:text-slate-300">
              {t(
                'Al elegir una unidad se asigna su sede de forma automática y bloqueada para no imputar cargas o viajes a otra planta por error.',
                'Selecting a vehicle auto-assigns and locks its home plant to prevent misallocating fuel fills or trips to the wrong site.'
              )}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label font-semibold text-warning dark:text-amber-300">
              {t('Edición directa en tabla', 'Inline table editing')}
            </span>
            <span className="text-on-surface-variant dark:text-slate-300">
              {t(
                'Permite ajustar citaciones y registros al instante desde la propia vista operativa sin recorrer formularios extensos.',
                'Allows instant adjustments to dispatch records directly from the operational table without lengthy forms.'
              )}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label font-semibold text-warning dark:text-amber-300">
              {t('Catálogos compartidos', 'Shared catalogs')}
            </span>
            <span className="text-on-surface-variant dark:text-slate-300">
              {t(
                'Listas desplegables unificadas de choferes, ayudantes, dominios y proveedores que evitan nombres duplicados en los tableros.',
                'Unified dropdown lists for drivers, helpers, plates, and vendors eliminate duplicate names across downstream BI dashboards.'
              )}
            </span>
          </div>
        </div>
      </div>

      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(
            'DeliRuta Distribución App Web en pantalla completa',
            'DeliRuta Distribución Web App fullscreen'
          )}
          className="fixed inset-0 z-50 bg-[#182026]/80 backdrop-blur-md p-3 sm:p-4 overflow-hidden text-on-surface"
        >
          <InteractiveEnLocalizer className="h-full">
            <AppShellContent isFullscreen onToggleFullscreen={() => setFullscreen(false)} />
          </InteractiveEnLocalizer>
        </div>
      )}
    </div>
  );
}
