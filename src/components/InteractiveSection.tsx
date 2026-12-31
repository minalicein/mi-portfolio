import { useState } from 'react';
import {
  Check,
  ClipboardCheck,
  Copy,
  Database,
  Gavel,
  LineChart,
  TrendingUp,
  Truck,
} from 'lucide-react';
import {
  ALL_SQL_TABLES,
  ECLIPSE_TABLES,
  SQL_MODULE_LABELS,
  TERMOS_RELATIONS,
  TERMOS_SQL_TABLES,
  type DashboardAsset,
  type EclipseTable,
  type PreviewTabId,
  type SaboresSubId,
  type SmSubId,
  type SqlDomain,
  type SqlModuleId,
} from '../data/portfolioData';
import { CriterioPreview } from './criterio/CriterioPreview';
import { LookerDashboardPreview } from './looker/LookerDashboardPreview';
import { PowerBiDashboardPreview } from './powerbi/PowerBiDashboardPreview';
import { SaboresAppPreview } from './saboresapp/SaboresAppPreview';
import { TermoIndDashboardPreview } from './termoind/TermoIndDashboardPreview';
import { useLanguage } from '../i18n/LanguageContext';
import { SQL_DOMAIN_LABELS_EN, SQL_MODULE_LABELS_EN } from '../i18n/portfolioEn';

interface InteractiveSectionProps {
  activeTab: PreviewTabId;
  onTabChange: (tab: PreviewTabId) => void;
  saboresSub: SaboresSubId;
  onSaboresSubChange: (sub: SaboresSubId) => void;
  smSub: SmSubId;
  onSmSubChange: (sub: SmSubId) => void;
  onExpandImage: (asset: DashboardAsset) => void;
}

const TABS: { id: PreviewTabId; label: string; labelEn: string; icon: typeof LineChart }[] = [
  {
    id: 'sabores',
    label: 'Looker Studio · Gestión',
    labelEn: 'Looker Studio · Operations',
    icon: LineChart,
  },
  {
    id: 'siniestros-multas',
    label: 'Power BI · Siniestros y Multas',
    labelEn: 'Power BI · Incidents & Fines',
    icon: Gavel,
  },
  {
    id: 'termoind',
    label: 'Power BI · Finanzas y Planta',
    labelEn: 'Power BI · Finance & Plant',
    icon: TrendingUp,
  },
  {
    id: 'eclipse',
    label: 'SQL · Modelado de datos',
    labelEn: 'SQL · Data Modeling',
    icon: Database,
  },
  {
    id: 'criterio',
    label: 'Calidad de datos · Criterio',
    labelEn: 'Data Quality · Criterio',
    icon: ClipboardCheck,
  },
  {
    id: 'weblogistica',
    label: 'App web · Operación',
    labelEn: 'Web App · Operations',
    icon: Truck,
  },
];

const SQL_DOMAIN_ORDER: { id: SqlDomain; label: string; labelEn: string }[] = [
  { id: 'Produccion', label: 'Producción & Planta', labelEn: SQL_DOMAIN_LABELS_EN.Produccion },
  { id: 'Stock', label: 'Stock', labelEn: SQL_DOMAIN_LABELS_EN.Stock },
  { id: 'Parametros', label: 'Parámetros', labelEn: SQL_DOMAIN_LABELS_EN.Parametros },
  { id: 'Pedidos', label: 'Pedidos', labelEn: SQL_DOMAIN_LABELS_EN.Pedidos },
  { id: 'Flota', label: 'Flota & Tarifas', labelEn: SQL_DOMAIN_LABELS_EN.Flota },
  { id: 'Despachos', label: 'Despachos', labelEn: SQL_DOMAIN_LABELS_EN.Despachos },
];

function buildCreateTableSql(table: EclipseTable): string {
  const lines = [...table.cols];
  if (table.pk) {
    lines.push(`PRIMARY KEY (${table.pk})`);
  }
  if (table.fks && table.fks.length > 0) {
    for (const fk of table.fks) {
      const [refTable, refCol] = fk.ref.split('.');
      lines.push(`FOREIGN KEY (${fk.col}) REFERENCES ${refTable}(${refCol})`);
    }
  }
  return `CREATE TABLE ${table.name} (\n  ${lines.join(',\n  ')}\n);`;
}

export function InteractiveSection({
  activeTab,
  onTabChange,
  saboresSub,
  smSub,
}: InteractiveSectionProps) {
  const { isEn, t } = useLanguage();
  // Tab 4: Unified SQL schema filter, relation highlight & copy state
  const [sqlModule, setSqlModule] = useState<'all' | SqlModuleId>('all');
  const [sqlDomain, setSqlDomain] = useState<'all' | SqlDomain>('all');
  const [highlightedTables, setHighlightedTables] = useState<string[]>([]);
  const [copiedTable, setCopiedTable] = useState<string | null>(null);
  const moduleTables =
    sqlModule === 'all'
      ? ALL_SQL_TABLES
      : sqlModule === 'envases'
        ? ECLIPSE_TABLES
        : TERMOS_SQL_TABLES;
  const domainCounts = SQL_DOMAIN_ORDER.map((dom) => ({
    ...dom,
    count: moduleTables.filter((t) => t.domain === dom.id).length,
  })).filter((dom) => dom.count > 0);
  const filteredTables =
    sqlDomain === 'all' ? moduleTables : moduleTables.filter((t) => t.domain === sqlDomain);

  const handleSelectSqlModule = (mod: 'all' | SqlModuleId) => {
    setSqlModule(mod);
    setSqlDomain('all');
    setHighlightedTables([]);
  };

  const handleHighlightRelation = (fromTable: string, toTable: string) => {
    const isSame =
      highlightedTables.length === 2 &&
      highlightedTables.includes(fromTable) &&
      highlightedTables.includes(toTable);
    if (isSame) {
      setHighlightedTables([]);
      return;
    }
    setSqlDomain('all');
    setHighlightedTables([fromTable, toTable]);
  };

  const handleCopyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      onSuccess();
    }
  };

  return (
    <section
      id="proyectos-interactivos"
      className="border-b border-slate-900/8 dark:border-white/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
              {t('Proyectos', 'Projects')}
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface dark:text-white tracking-tight text-balance">
              {t('Proyectos interactivos', 'Interactive projects')}
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant dark:text-slate-300 max-w-md">
            {t(
              'Tableros, modelado SQL y calidad de datos con información anonimizada.',
              'Dashboards, SQL modeling, and data quality demos built with anonymized data.'
            )}
          </p>
        </div>

        <div className="w-full flex flex-col gap-4">
          {/* Interactive Tablist */}
          <div
            role="tablist"
            aria-label={t('Proyectos interactivos', 'Interactive projects')}
            className="flex flex-wrap gap-1.5 p-1.5 glass-subcard"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'border-white/90 dark:border-sky-300/35 bg-white/85 dark:bg-sky-400/20 text-primary dark:text-sky-100 shadow-[0_6px_16px_-8px_rgba(0,53,95,0.28)]'
                      : 'border-transparent bg-transparent text-on-surface-variant dark:text-slate-300 hover:text-on-surface dark:hover:text-white hover:bg-white/45 dark:hover:bg-white/8'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-[260px] sm:max-w-none">
                    {isEn ? tab.labelEn : tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* PANEL 1: TABLERO INTEGRAL DE GESTIÓN */}
          {activeTab === 'sabores' && (
            <div
              role="tabpanel"
              id="panel-sabores"
              aria-labelledby="tab-sabores"
              className="p-4 sm:p-5 lg:p-6 glass-panel panel-reveal"
            >
              <LookerDashboardPreview
                initialPage={
                  saboresSub === 'presentismo'
                    ? 2
                    : saboresSub === 'detenciones'
                      ? 4
                      : saboresSub === 'gastos'
                        ? 5
                        : 1
                }
              />
            </div>
          )}

          {/* PANEL 2: WEB LOGÍSTICA MODULAR (15 PANTALLAS INTERACTIVAS) */}
          {activeTab === 'weblogistica' && (
            <div
              role="tabpanel"
              id="panel-weblogistica"
              aria-labelledby="tab-weblogistica"
              className="p-3 sm:p-4 lg:p-5 glass-panel panel-reveal"
            >
              <SaboresAppPreview />
            </div>
          )}

          {/* PANEL 3: SINIESTROS & MULTAS BI */}
          {activeTab === 'siniestros-multas' && (
            <div
              role="tabpanel"
              id="panel-siniestros-multas"
              aria-labelledby="tab-siniestros-multas"
              className="p-4 sm:p-5 lg:p-6 glass-panel panel-reveal"
            >
              <PowerBiDashboardPreview initialView={smSub} />
            </div>
          )}

          {/* PANEL 3B: TERMOIND S.A. · FINANZAS Y PLANTA (POWER BI + EXCEL + API SIMPLE TEMPO) */}
          {activeTab === 'termoind' && (
            <div
              role="tabpanel"
              id="panel-termoind"
              aria-labelledby="tab-termoind"
              className="p-4 sm:p-5 lg:p-6 glass-panel panel-reveal"
            >
              <TermoIndDashboardPreview />
            </div>
          )}

          {/* PANEL 4: MODELADO RELACIONAL SQL (ENVASES + TERMOS, COCINAS Y FLOTA) */}
          {activeTab === 'eclipse' && (
            <div
              role="tabpanel"
              id="panel-eclipse"
              aria-labelledby="tab-eclipse"
              className="p-5 sm:p-6 lg:p-8 glass-panel panel-reveal"
            >
              <div className="flex flex-col gap-4 pb-5 mb-5 border-b border-dashed border-slate-900/15 dark:border-white/15">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2.5">
                      <Database className="w-5 h-5 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
                      <h3 className="font-headline font-bold text-lg text-on-surface dark:text-white">
                        {t(
                          'Modelado Relacional SQL · Producción, Flota y Despachos',
                          'Relational SQL Modeling · Production, Fleet & Dispatches'
                        )}
                      </h3>
                    </div>
                    <p className="font-label text-xs text-on-surface-variant dark:text-slate-400 tabular-nums">
                      {t(
                        '19 tablas · 2 apartados operativos · 7 relaciones 1:N documentadas',
                        '19 tables · 2 operational modules · 7 documented 1:N relationships'
                      )}
                    </p>
                  </div>

                  {/* Module segmented switcher */}
                  <div
                    role="group"
                    aria-label={t('Apartados del esquema SQL', 'SQL schema modules')}
                    className="flex flex-wrap items-center gap-1 p-1 rounded-xl glass-inset"
                  >
                    {(
                      [
                        ['all', `${t('Todos', 'All')} (${ALL_SQL_TABLES.length})`],
                        [
                          'envases',
                          `${t('Envases y Soplado', SQL_MODULE_LABELS_EN.envases)} (${ECLIPSE_TABLES.length})`,
                        ],
                        [
                          'termos',
                          `${t('Termos, Cocinas y Flota', SQL_MODULE_LABELS_EN.termos)} (${TERMOS_SQL_TABLES.length})`,
                        ],
                      ] as const
                    ).map(([mod, label]) => (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => handleSelectSqlModule(mod)}
                        aria-pressed={sqlModule === mod}
                        className={`px-3 py-1.5 rounded-lg font-label text-xs transition-colors cursor-pointer whitespace-nowrap ${
                          sqlModule === mod
                            ? 'bg-primary dark:bg-sky-500 text-on-primary dark:text-slate-950 font-semibold shadow-sm'
                            : 'text-on-surface-variant dark:text-slate-300 hover:text-on-surface dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/8'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dynamic domain filters */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSqlDomain('all');
                      setHighlightedTables([]);
                    }}
                    className={`px-3 py-1.5 rounded-lg font-label text-xs cursor-pointer transition-colors whitespace-nowrap tabular-nums border ${
                      sqlDomain === 'all'
                        ? 'bg-secondary-container dark:bg-sky-400/20 border-primary/25 dark:border-sky-300/35 text-on-secondary-container dark:text-sky-100 font-semibold'
                        : 'glass-inset text-on-surface dark:text-slate-300 hover:border-primary dark:hover:border-sky-300/50'
                    }`}
                  >
                    {t('Todos', 'All')} ({moduleTables.length})
                  </button>
                  {domainCounts.map((dom) => (
                    <button
                      key={dom.id}
                      type="button"
                      onClick={() => {
                        setSqlDomain(dom.id);
                        setHighlightedTables([]);
                      }}
                      className={`px-3 py-1.5 rounded-lg font-label text-xs cursor-pointer transition-colors whitespace-nowrap tabular-nums border ${
                        sqlDomain === dom.id
                          ? 'bg-secondary-container dark:bg-sky-400/20 border-primary/25 dark:border-sky-300/35 text-on-secondary-container dark:text-sky-100 font-semibold'
                          : 'glass-inset text-on-surface dark:text-slate-300 hover:border-primary dark:hover:border-sky-300/50'
                      }`}
                    >
                      {isEn ? dom.labelEn : dom.label} ({dom.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Key 1:N relationships strip for Termos, Cocinas y Flota */}
              {sqlModule !== 'envases' && (
                <div className="mb-6 glass-subcard p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-label text-xs font-medium text-on-surface dark:text-white">
                      {t(
                        'Relaciones clave · Termos, Cocinas y Flota',
                        'Key relationships · Appliances & Fleet'
                      )}
                    </span>
                    <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                      {highlightedTables.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => setHighlightedTables([])}
                          className="text-primary dark:text-sky-300 hover:underline cursor-pointer"
                        >
                          {t('Limpiar selección', 'Clear selection')}
                        </button>
                      ) : (
                        t(
                          'Haga clic en una relación para resaltar sus tablas',
                          'Click a relationship to highlight its tables'
                        )
                      )}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {TERMOS_RELATIONS.map((rel) => {
                      const active =
                        highlightedTables.length === 2 &&
                        highlightedTables.includes(rel.fromTable) &&
                        highlightedTables.includes(rel.toTable);
                      return (
                        <button
                          key={`${rel.fromTable}-${rel.toTable}-${rel.toCol}`}
                          type="button"
                          onClick={() => handleHighlightRelation(rel.fromTable, rel.toTable)}
                          aria-pressed={active}
                          className={`text-left px-3 py-2 rounded-lg border font-label text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'border-primary dark:border-sky-300/60 bg-white/85 dark:bg-sky-400/20 text-on-surface dark:text-white shadow-sm'
                              : 'glass-inset text-on-surface-variant dark:text-slate-300 hover:border-primary/60 dark:hover:border-sky-300/40 hover:text-on-surface dark:hover:text-white'
                          }`}
                        >
                          <span className="truncate">
                            <span className="text-on-surface dark:text-white font-medium">
                              {rel.fromTable}
                            </span>
                            <span className="text-outline-variant dark:text-slate-500">
                              .{rel.fromCol}
                            </span>
                            <span className="mx-1.5 text-primary dark:text-sky-300">→</span>
                            <span className="text-on-surface dark:text-white font-medium">
                              {rel.toTable}
                            </span>
                            <span className="text-outline-variant dark:text-slate-500">
                              .{rel.toCol}
                            </span>
                          </span>
                          <span className="text-tertiary dark:text-amber-300 shrink-0 tabular-nums">
                            {rel.cardinality}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTables.map((t) => {
                  const isCopied = copiedTable === t.name;
                  const isHighlighted = highlightedTables.includes(t.name);
                  const isDimmed = highlightedTables.length > 0 && !isHighlighted;
                  const fkMap = new Map(t.fks?.map((fk) => [fk.col, fk.ref]) ?? []);
                  return (
                    <article
                      key={t.name}
                      className={`p-4 flex flex-col gap-2 transition-all duration-150 ${
                        isHighlighted
                          ? 'rounded-xl border-2 border-primary dark:border-sky-300 bg-white/90 dark:bg-slate-800/80 shadow-md'
                          : 'glass-subcard'
                      } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-xs text-on-surface-variant dark:text-slate-400 truncate">
                          <span className="text-tertiary dark:text-amber-300">
                            {isEn ? SQL_DOMAIN_LABELS_EN[t.domain] : t.domainLabel}
                          </span>
                          <span aria-hidden="true" className="mx-1.5 opacity-50">
                            ·
                          </span>
                          <span>
                            {isEn ? SQL_MODULE_LABELS_EN[t.module] : SQL_MODULE_LABELS[t.module]}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(buildCreateTableSql(t), () => {
                              setCopiedTable(t.name);
                              setTimeout(() => setCopiedTable(null), 1800);
                            })
                          }
                          aria-label={isEn ? `Copy SQL for ${t.name}` : `Copiar SQL de ${t.name}`}
                          className="inline-flex items-center gap-1 font-label text-xs text-primary dark:text-sky-300 hover:underline cursor-pointer shrink-0"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isEn ? 'Copied' : 'Copiado'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>SQL</span>
                            </>
                          )}
                        </button>
                      </div>
                      <h4 className="font-headline font-bold text-base text-primary dark:text-sky-200 break-words">
                        {t.name}
                      </h4>
                      <ul className="mt-1 divide-y divide-slate-900/10 dark:divide-white/10 border-t border-slate-900/10 dark:border-white/10">
                        {t.cols.map((c) => {
                          const spaceIdx = c.indexOf(' ');
                          const colName = spaceIdx > -1 ? c.slice(0, spaceIdx) : c;
                          const colType = spaceIdx > -1 ? c.slice(spaceIdx + 1) : '';
                          const isPk = t.pk === colName;
                          const fkRef = fkMap.get(colName);
                          return (
                            <li
                              key={c}
                              className="font-label text-xs py-1.5 flex flex-col gap-0.5"
                            >
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="text-on-surface dark:text-slate-100 font-medium break-all">
                                  {colName}
                                  {isPk && (
                                    <span className="ml-1.5 text-warning dark:text-amber-300 font-semibold">
                                      PK
                                    </span>
                                  )}
                                  {fkRef && (
                                    <span className="ml-1.5 text-primary dark:text-sky-300 font-semibold">
                                      FK
                                    </span>
                                  )}
                                </span>
                                <span className="text-on-surface-variant dark:text-slate-400 shrink-0">
                                  {colType}
                                </span>
                              </div>
                              {fkRef && (
                                <span className="text-[11px] text-on-surface-variant/85 dark:text-slate-400">
                                  → {fkRef}
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </article>
                  );
                })}
              </div>

              {/* Separate concise explanation block matching project 04 */}
              <div className="mt-6 border-t border-slate-900/10 dark:border-white/10 pt-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-headline font-bold text-base text-on-surface dark:text-white">
                    {t(
                      'Modelado relacional para planificación, flota y trazabilidad',
                      'Relational modeling for planning, fleet, and traceability'
                    )}
                  </h4>
                  <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                    {t(
                      'SQL · Normalización · PK / FK · Listo para BI',
                      'SQL · Normalization · PK / FK · BI-ready'
                    )}
                  </span>
                </div>

                <div className="glass-subcard p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-[13px] text-on-surface-variant dark:text-slate-300 leading-relaxed max-w-4xl">
                    {t(
                      'Diseño de esquemas relacionales normalizados desde cero para reemplazar hojas aisladas. Separa catálogos maestros de tablas transaccionales, garantiza integridad referencial (PK/FK) y permite consultar stock, capacidad productiva, costos de transporte y cumplimiento de despachos sin duplicaciones.',
                      'Normalized relational schemas designed from scratch to replace isolated spreadsheets. Separates master catalogs from transactional tables, enforces referential integrity (PK/FK), and enables duplication-free reporting across inventory, capacity, transport costs, and dispatch compliance.'
                    )}
                  </p>
                  {sqlModule !== 'envases' && (
                    <button
                      type="button"
                      onClick={() => handleSelectSqlModule('envases')}
                      className="font-label text-xs text-primary dark:text-sky-300 hover:underline cursor-pointer shrink-0 self-start sm:self-center"
                    >
                      {t('Ver módulo Envases', 'View Packaging module')}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {[
                    {
                      title: t('01. Stock separado', '01. Separated inventory'),
                      text: t(
                        'Materia prima, preformas y producto terminado en tablas independientes y auditables.',
                        'Raw materials, preforms, and finished goods stored in independent, auditable tables.'
                      ),
                    },
                    {
                      title: t('02. Parámetros operativos', '02. Operating parameters'),
                      text: t(
                        'Ritmos, capacidades y asignaciones de maquinaria parametrizados fuera de las órdenes.',
                        'Throughput rates, capacities, and machine assignments parameterized outside orders.'
                      ),
                    },
                    {
                      title: t('03. Órdenes y trazabilidad', '03. Orders & traceability'),
                      text: t(
                        'Historial de cambios y vínculo directo entre pedidos, líneas de carga y entregas.',
                        'Change history and direct links between orders, loading lines, and deliveries.'
                      ),
                    },
                    {
                      title: t('04. Costo congelado', '04. Frozen cost snapshots'),
                      text: t(
                        'Registro de tarifas históricas por proveedor y unidad para analizar márgenes reales.',
                        'Historical rate snapshots by vendor and unit to analyze true operating margins.'
                      ),
                    },
                  ].map((item) => (
                    <div key={item.title} className="glass-subcard p-3.5">
                      <div className="font-label text-xs font-semibold text-primary dark:text-sky-300 mb-1">
                        {item.title}
                      </div>
                      <p className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label font-semibold text-primary dark:text-sky-300">
                      {t('Envases y Soplado', SQL_MODULE_LABELS_EN.envases)}
                    </span>
                    <span className="text-on-surface-variant dark:text-slate-300">
                      {t(
                        '10 tablas normalizadas para el Sistema de Planificación Industrial.',
                        '10 normalized tables for the Industrial Planning System.'
                      )}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label font-semibold text-primary dark:text-sky-300">
                      {t('Termos, Cocinas y Flota', SQL_MODULE_LABELS_EN.termos)}
                    </span>
                    <span className="text-on-surface-variant dark:text-slate-300">
                      {t(
                        '9 tablas con 7 relaciones 1:N para producción, tarifas de transporte y despachos.',
                        '9 tables with 7 1:N relationships for production, freight rates, and dispatches.'
                      )}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label font-semibold text-primary dark:text-sky-300">
                      {t('Portabilidad DDL', 'DDL Portability')}
                    </span>
                    <span className="text-on-surface-variant dark:text-slate-300">
                      {t(
                        'Cada tabla permite copiar su sentencia CREATE TABLE con tipos, claves y relaciones.',
                        'Every table lets you copy its CREATE TABLE statement with data types, keys, and relations.'
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PANEL 5: CRITERIO (AUDITORÍA DE CALIDAD DE DATOS) */}
          {activeTab === 'criterio' && (
            <div
              role="tabpanel"
              id="panel-criterio"
              aria-labelledby="tab-criterio"
              className="p-3 sm:p-4 lg:p-5 glass-panel panel-reveal"
            >
              <CriterioPreview />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
