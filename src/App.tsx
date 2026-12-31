import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ChevronDown,
  ClipboardCheck,
  Clock,
  ExternalLink,
  MessageCircle,
  Moon,
  Network,
  Play,
  ReceiptText,
  Satellite,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { ImageLightbox } from './components/ImageLightbox';
import { InteractiveSection } from './components/InteractiveSection';
import { Sidebar } from './components/Sidebar';
import {
  ARCHITECTURAL_DECISIONS,
  CASE_STUDIES,
  CONTACT_INFO,
  CORE_CAPABILITIES,
  DATA_MART_SOURCES,
  EDUCATION,
  EXPERIENCE,
  NAV_ITEMS,
  OPERATIONAL_BOTTLENECKS,
  PIPELINE_STEPS,
  QUADMIND_TABLES,
  STACK_GROUPS,
  type CaseStudy,
  type DashboardAsset,
  type PreviewTabId,
  type PreviewTarget,
  type SaboresSubId,
  type SmSubId,
} from './data/portfolioData';
import { useLanguage } from './i18n/LanguageContext';
import {
  ARCHITECTURAL_DECISIONS_EN,
  CASE_STUDIES_EN,
  CONTACT_ROLE_EN,
  CORE_CAPABILITIES_EN,
  DATA_MART_SOURCES_EN,
  EDUCATION_EN,
  EXPERIENCE_EN,
  OPERATIONAL_BOTTLENECKS_EN,
  PIPELINE_STEPS_EN,
  QUADMIND_TABLES_EN,
  STACK_GROUPS_EN,
} from './i18n/portfolioEn';

type Theme = 'light' | 'dark';

function CaseIcon({ icon }: { icon: CaseStudy['icon'] }) {
  const cls = 'w-5 h-5 text-primary dark:text-sky-300 shrink-0';
  switch (icon) {
    case 'satellite':
      return <Satellite className={cls} aria-hidden="true" />;
    case 'receipt':
      return <ReceiptText className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
  }
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage fallback ignored
  }
  return document.documentElement.classList.contains('dark') ? 'dark' : 'dark';
}

export default function App() {
  const { lang, setLang, isEn, t } = useLanguage();
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [activeTab, setActiveTab] = useState<PreviewTabId>('sabores');
  const [saboresSub, setSaboresSub] = useState<SaboresSubId>('portada');
  const [smSub, setSmSub] = useState<SmSubId>('siniestros');
  const [lightboxAsset, setLightboxAsset] = useState<DashboardAsset | null>(null);
  const [openCaseDetails, setOpenCaseDetails] = useState<Record<string, boolean>>({});
  const [showArchDetail, setShowArchDetail] = useState(false);
  const [showCapabilities, setShowCapabilities] = useState(false);

  const caseStudies = isEn ? CASE_STUDIES_EN : CASE_STUDIES;
  const pipelineSteps = isEn ? PIPELINE_STEPS_EN : PIPELINE_STEPS;
  const architecturalDecisions = isEn ? ARCHITECTURAL_DECISIONS_EN : ARCHITECTURAL_DECISIONS;
  const dataMartSources = isEn ? DATA_MART_SOURCES_EN : DATA_MART_SOURCES;
  const quadmindTables = isEn ? QUADMIND_TABLES_EN : QUADMIND_TABLES;
  const operationalBottlenecks = isEn ? OPERATIONAL_BOTTLENECKS_EN : OPERATIONAL_BOTTLENECKS;
  const experience = isEn ? EXPERIENCE_EN : EXPERIENCE;
  const education = isEn ? EDUCATION_EN : EDUCATION;
  const stackGroups = isEn ? STACK_GROUPS_EN : STACK_GROUPS;
  const coreCapabilities = isEn ? CORE_CAPABILITIES_EN : CORE_CAPABILITIES;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Storage fallback ignored
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleCaseDetail = (id: string) => {
    setOpenCaseDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleOpenPreview = (target: PreviewTarget) => {
    setActiveTab(target.tab);
    if (target.tab === 'sabores' && target.sub) {
      setSaboresSub(target.sub as SaboresSubId);
    } else if (target.tab === 'siniestros-multas' && target.sub) {
      setSmSub(target.sub as SmSubId);
    }
    const section = document.getElementById('proyectos-interactivos');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Utility Bar */}
        <header className="border-b border-white/60 dark:border-white/10 glass-header px-5 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-label text-xs text-on-surface-variant dark:text-slate-300 whitespace-nowrap shrink-0">
              {t('Portfolio · Analista de Datos / BI', 'Portfolio · Data / BI Analyst')}
            </span>
            <span className="text-slate-400/60 dark:text-white/20 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="font-label text-xs text-primary dark:text-sky-300 whitespace-nowrap hidden md:inline truncate">
              SQL · Power BI · Looker Studio · Python · ETL
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-label text-xs text-on-surface-variant dark:text-slate-400 whitespace-nowrap hidden sm:inline">
              {t('4 casos + 6 demos en vivo', '4 cases + 6 live demos')}
            </span>

            <div
              role="group"
              aria-label={t('Selector de idioma', 'Language selector')}
              className="hidden lg:inline-flex glass-subcard items-center p-0.5 rounded-lg"
            >
              {(['es', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`px-2.5 py-1 rounded-md font-label text-[11px] font-semibold uppercase transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-primary dark:bg-sky-500 text-on-primary dark:text-slate-950 shadow-xs'
                      : 'text-on-surface-variant dark:text-slate-300 hover:text-on-surface dark:hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? t('Cambiar a modo claro', 'Switch to light mode')
                  : t('Cambiar a modo oscuro', 'Switch to dark mode')
              }
              className="hidden lg:inline-flex glass-subcard items-center gap-2 px-3 py-1.5 text-xs font-label text-on-surface dark:text-slate-100 hover:text-primary dark:hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span>{t('Modo claro', 'Light mode')}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{t('Modo oscuro', 'Dark mode')}</span>
                </>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1">
          {/* BAND 1: HERO */}
          <section id="inicio" className="border-b border-slate-900/8 dark:border-white/8">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-18">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-8 flex flex-col justify-center gap-5">
                  <div className="flex items-center gap-2 text-xs font-label text-on-surface-variant dark:text-slate-400">
                    <span className="text-primary dark:text-sky-300 font-medium">
                      {CONTACT_INFO.name}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t(
                        'Business Intelligence & Analítica Operativa',
                        'Business Intelligence & Operational Analytics'
                      )}
                    </span>
                  </div>

                  <h1 className="font-display font-extrabold text-[32px] leading-[1.13] sm:text-[42px] lg:text-[50px] lg:leading-[1.1] tracking-tight text-on-surface dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-white dark:via-slate-100 dark:to-sky-200/90 text-balance">
                    {t(
                      'Analista de Datos & BI: del dato disperso a decisiones confiables',
                      'Data & BI Analyst: from scattered data to trusted decisions'
                    )}
                  </h1>

                  <p className="font-body text-base sm:text-lg text-on-surface-variant dark:text-slate-300 max-w-2xl leading-relaxed">
                    {t(
                      'Modelo datos en SQL, automatizo flujos ETL y construyo tableros ejecutivos en Power BI y Looker Studio con foco en calidad del dato, trazabilidad e impacto operativo.',
                      'I model data in SQL, automate ETL pipelines, and build executive Power BI and Looker Studio dashboards focused on data quality, traceability, and operational impact.'
                    )}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#casos-de-estudio"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary dark:bg-sky-500 text-on-primary dark:text-slate-950 rounded-lg border border-primary dark:border-sky-400 hover:bg-primary-container dark:hover:bg-sky-400 text-sm font-semibold transition-colors whitespace-nowrap shadow-[0_10px_24px_-10px_rgba(0,53,95,0.5)]"
                    >
                      <span>{t('Explorar casos de estudio', 'Explore case studies')}</span>
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#proyectos-interactivos"
                      className="glass-subcard glass-interactive inline-flex items-center justify-center gap-2 px-5 py-2.5 text-primary dark:text-sky-200 text-sm font-semibold whitespace-nowrap"
                    >
                      <span>{t('Ver demos interactivas', 'View interactive demos')}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-4 justify-center">
                  <div className="glass-panel p-6">
                    <div className="flex items-center justify-between pb-4 border-b border-dashed border-slate-900/15 dark:border-white/15">
                      <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                        {t('Resumen del portfolio', 'Portfolio snapshot')}
                      </span>
                      <Network className="w-4 h-4 text-primary dark:text-sky-300" aria-hidden="true" />
                    </div>
                    <dl className="divide-y divide-slate-900/10 dark:divide-white/10">
                      <div className="py-3 flex items-baseline justify-between gap-4">
                        <dt className="text-sm text-on-surface-variant dark:text-slate-300">
                          {t('Casos de estudio', 'Case studies')}
                        </dt>
                        <dd className="font-headline font-bold text-lg text-on-surface dark:text-white tabular-nums">
                          04
                        </dd>
                      </div>
                      <div className="py-3 flex items-baseline justify-between gap-4">
                        <dt className="text-sm text-on-surface-variant dark:text-slate-300">
                          {t('Proyectos interactivos', 'Interactive projects')}
                        </dt>
                        <dd className="font-headline font-bold text-lg text-on-surface dark:text-white tabular-nums">
                          06
                        </dd>
                      </div>
                      <div className="py-3 flex items-baseline justify-between gap-4">
                        <dt className="text-sm text-on-surface-variant dark:text-slate-300">
                          {t('Foco principal', 'Core focus')}
                        </dt>
                        <dd className="font-label text-xs text-primary dark:text-sky-300 font-medium text-right">
                          {t('SQL · BI · Calidad · ETL', 'SQL · BI · Quality · ETL')}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="glass-subcard p-4 flex items-start gap-3">
                    <ShieldCheck
                      className="w-5 h-5 text-tertiary dark:text-amber-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs sm:text-sm text-on-surface-variant dark:text-slate-300 leading-relaxed">
                      <strong className="text-on-surface dark:text-white font-semibold">
                        {t('Datos anonimizados:', 'Anonymized data:')}
                      </strong>{' '}
                      {t(
                        'Sedes, unidades, nombres y montos han sido reemplazados por datos de demostración para resguardar información confidencial.',
                        'Sites, vehicles, names, and figures have been replaced with demo values to protect confidential business information.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BAND 2: 4 CASOS DE ESTUDIO */}
          <section id="casos-de-estudio" className="border-b border-slate-900/8 dark:border-white/8">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-900/10 dark:border-white/10 mb-8">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                    {t('Casos de estudio', 'Case studies')}
                  </span>
                  <h2 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface dark:text-white tracking-tight text-balance">
                    {t('Proyectos destacados', 'Featured projects')}
                  </h2>
                </div>
                <p className="font-body text-sm sm:text-base text-on-surface-variant dark:text-slate-300 max-w-md">
                  {t(
                    'Desafío, solución e impacto, con detalle técnico desplegable.',
                    'Challenge, solution, and impact, with expandable technical details.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {caseStudies.map((cs) => {
                  const isOpen = Boolean(openCaseDetails[cs.id]);
                  return (
                    <article
                      key={cs.id}
                      className="glass-panel glass-interactive p-6 flex flex-col justify-between gap-5 h-full"
                    >
                      <div className="flex flex-col gap-4">
                        <header className="flex items-start justify-between gap-4 pb-4 border-b border-slate-900/10 dark:border-white/10">
                          <div className="flex flex-col gap-1">
                            <span className="font-label text-xs text-tertiary dark:text-amber-300">
                              {cs.kicker}
                            </span>
                            <h3 className="font-headline font-bold text-xl text-on-surface dark:text-white leading-snug">
                              {cs.title}
                            </h3>
                          </div>
                          <span className="w-10 h-10 rounded-xl glass-subcard flex items-center justify-center shrink-0">
                            <CaseIcon icon={cs.icon} />
                          </span>
                        </header>

                        <dl className="flex flex-col gap-2.5 text-sm leading-relaxed">
                          <div>
                            <dt className="font-label text-[11px] font-semibold text-on-surface-variant dark:text-slate-400 tracking-wider">
                              {t('Desafío', 'Challenge')}
                            </dt>
                            <dd className="text-on-surface-variant dark:text-slate-300 mt-0.5">
                              {cs.challenge}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-label text-[11px] font-semibold text-primary dark:text-sky-300 tracking-wider">
                              {t('Solución', 'Solution')}
                            </dt>
                            <dd className="text-on-surface dark:text-slate-100 mt-0.5">
                              {cs.approach}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-label text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 tracking-wider">
                              {t('Impacto', 'Impact')}
                            </dt>
                            <dd className="text-on-surface dark:text-white font-medium mt-0.5">
                              {cs.impact}
                            </dd>
                          </div>
                        </dl>

                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => toggleCaseDetail(cs.id)}
                            aria-expanded={isOpen}
                            className="inline-flex items-center gap-1.5 font-label text-xs text-primary dark:text-sky-300 hover:underline cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                            <span>
                              {isOpen
                                ? t('Ocultar detalle técnico', 'Hide technical detail')
                                : t('Ver detalle técnico', 'View technical detail')}
                            </span>
                          </button>

                          {isOpen && (
                            <p className="mt-2.5 rounded-xl glass-inset p-3.5 text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed panel-reveal">
                              {cs.technicalDetail}
                            </p>
                          )}
                        </div>
                      </div>

                      <footer className="pt-4 border-t border-dashed border-slate-900/15 dark:border-white/15 flex flex-wrap items-center justify-between gap-3">
                        <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                          {cs.tools.join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOpenPreview(cs.target)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary dark:text-sky-300 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>{t('Ver preview', 'View preview')}</span>
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        </button>
                      </footer>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* BAND 3: PROYECTOS INTERACTIVOS */}
          <InteractiveSection
            activeTab={activeTab}
            onTabChange={setActiveTab}
            saboresSub={saboresSub}
            onSaboresSubChange={setSaboresSub}
            smSub={smSub}
            onSmSubChange={setSmSub}
            onExpandImage={setLightboxAsset}
          />

          {/* BAND 4: ARQUITECTURA Y STACK */}
          <section id="arquitectura-stack" className="border-b border-slate-900/8 dark:border-white/8">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
              <div className="flex flex-col gap-1.5 pb-6 border-b border-slate-900/10 dark:border-white/10 mb-8">
                <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                  {t('Arquitectura', 'Architecture')}
                </span>
                <h2 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface dark:text-white tracking-tight text-balance">
                  {t('Flujo de trabajo', 'Workflow')}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 glass-panel overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-slate-900/10 dark:divide-white/10">
                {pipelineSteps.map((item) => (
                  <div key={item.step} className="p-6 flex flex-col gap-2.5">
                    <span className="font-label text-xs text-tertiary dark:text-amber-300 tracking-wider">
                      {item.step}
                    </span>
                    <h3 className="font-headline font-bold text-lg text-on-surface dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant dark:text-slate-300 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                  {t('Decisiones técnicas clave', 'Key technical decisions')}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {architecturalDecisions.map((dec) => (
                    <div key={dec.step} className="glass-subcard p-4 flex flex-col gap-1.5">
                      <span className="font-label text-xs text-tertiary dark:text-amber-300">
                        {dec.step}
                      </span>
                      <h3 className="font-headline font-bold text-sm text-on-surface dark:text-white">
                        {dec.title}
                      </h3>
                      <p className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                        {dec.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setShowArchDetail((v) => !v)}
                  aria-expanded={showArchDetail}
                  className="inline-flex items-center gap-1.5 self-start font-label text-xs text-primary dark:text-sky-300 hover:underline cursor-pointer"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      showArchDetail ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {showArchDetail
                      ? t(
                          'Ocultar detalle de ingeniería (Data Mart, tablas QuadMinds y problemas resueltos)',
                          'Hide engineering detail (Data Mart, QuadMinds tables, and resolved bottlenecks)'
                        )
                      : t(
                          'Ver detalle de ingeniería (Data Mart, tablas QuadMinds y problemas resueltos)',
                          'View engineering detail (Data Mart, QuadMinds tables, and resolved bottlenecks)'
                        )}
                  </span>
                </button>

                {showArchDetail && (
                  <div className="flex flex-col gap-4 panel-reveal">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="glass-panel p-5 flex flex-col gap-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-label text-xs font-semibold text-primary dark:text-sky-300">
                            {t(
                              'Data Mart · BD_LookerStudio (26 columnas)',
                              'Data Mart · BD_LookerStudio (26 columns)'
                            )}
                          </span>
                          <span className="font-label text-[11px] text-on-surface-variant dark:text-slate-400">
                            {t('Clave: Fecha | Patente', 'Key: Date | Plate')}
                          </span>
                        </div>
                        <div className="divide-y divide-slate-900/10 dark:divide-white/10 border-t border-slate-900/10 dark:border-white/10">
                          {dataMartSources.map((row) => (
                            <div key={row.source} className="py-2.5 flex flex-col gap-0.5 text-xs">
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="font-label font-semibold text-on-surface dark:text-white">
                                  {row.source}
                                </span>
                                <span className="font-label text-[11px] text-tertiary dark:text-amber-300">
                                  {row.origin}
                                </span>
                              </div>
                              <span className="text-on-surface-variant dark:text-slate-300 leading-snug">
                                {row.contribution}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="glass-panel p-5 flex flex-col gap-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-label text-xs font-semibold text-primary dark:text-sky-300">
                            {t(
                              'Tablas generadas · QuadMinds API REST',
                              'Generated tables · QuadMinds REST API'
                            )}
                          </span>
                          <span className="font-label text-[11px] text-on-surface-variant dark:text-slate-400">
                            {t('Idempotente por fecha', 'Idempotent by date')}
                          </span>
                        </div>
                        <div className="divide-y divide-slate-900/10 dark:divide-white/10 border-t border-slate-900/10 dark:border-white/10">
                          {quadmindTables.map((row) => (
                            <div key={row.table} className="py-2.5 flex flex-col gap-0.5 text-xs">
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="font-label font-semibold text-on-surface dark:text-white">
                                  {row.table}
                                </span>
                                <span className="font-label text-[11px] text-tertiary dark:text-amber-300">
                                  {row.granularity}
                                </span>
                              </div>
                              <span className="text-on-surface-variant dark:text-slate-300 leading-snug">
                                {row.metrics}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="glass-panel p-5 flex flex-col gap-3">
                      <span className="font-label text-xs font-semibold text-primary dark:text-sky-300">
                        {t(
                          '5 cuellos de botella operativos resueltos',
                          '5 operational bottlenecks resolved'
                        )}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                        {operationalBottlenecks.map((b) => (
                          <div key={b.title} className="flex flex-col gap-0.5">
                            <span className="font-semibold text-on-surface dark:text-white">
                              {b.title}
                            </span>
                            <span className="text-on-surface-variant dark:text-slate-300 leading-relaxed">
                              {b.detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* BAND 5: TRAYECTORIA, FORMACIÓN Y STACK TÉCNICO */}
          <section id="trayectoria" className="border-b border-slate-900/8 dark:border-white/8">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-900/10 dark:border-white/10 mb-8">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                    {t('Experiencia', 'Experience')}
                  </span>
                  <h2 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface dark:text-white tracking-tight text-balance">
                    {t('Trayectoria y formación', 'Background & education')}
                  </h2>
                </div>
                <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                  {CONTACT_INFO.location} · {t('Analista de Datos / BI', 'Data / BI Analyst')}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {experience.map((exp) => (
                  <article key={exp.company} className="glass-panel glass-interactive p-6 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-label text-xs">
                      <span className="text-primary dark:text-sky-300">{exp.period}</span>
                      <span
                        className={
                          exp.featured
                            ? 'text-on-secondary-container dark:text-sky-200 font-medium'
                            : 'text-on-surface-variant dark:text-slate-400'
                        }
                      >
                        {exp.company}
                      </span>
                    </div>
                    <h3 className="font-headline font-bold text-lg text-on-surface dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-on-surface-variant dark:text-slate-300 leading-relaxed">
                      {exp.description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 glass-panel p-6 flex flex-col gap-4">
                  <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                    {t('Educación en curso', 'Education in progress')}
                  </span>
                  <div className="flex flex-col gap-4 divide-y divide-slate-900/10 dark:divide-white/10">
                    {education.map((edu, idx) => (
                      <div
                        key={edu.degree}
                        className={`flex flex-col gap-1 ${idx > 0 ? 'pt-4' : ''}`}
                      >
                        <span className="font-label text-xs text-tertiary dark:text-amber-300">
                          {edu.period}
                        </span>
                        <h4 className="font-headline font-bold text-lg text-on-surface dark:text-white">
                          {edu.degree}
                        </h4>
                        <span className="text-sm text-on-surface-variant dark:text-slate-300">
                          {edu.institution}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 glass-panel p-6 flex flex-col gap-4">
                  <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                    {t('Habilidades técnicas y sistemas', 'Technical skills & systems')}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {stackGroups.map((grp) => (
                      <div key={grp.title} className="glass-subcard p-4 flex flex-col gap-1.5">
                        <span className="font-label text-xs font-medium text-primary dark:text-sky-300">
                          {grp.title}
                        </span>
                        <p className="text-sm text-on-surface-variant dark:text-slate-300 leading-relaxed">
                          {grp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setShowCapabilities((v) => !v)}
                  aria-expanded={showCapabilities}
                  className="inline-flex items-center gap-1.5 self-start font-label text-xs text-primary dark:text-sky-300 hover:underline cursor-pointer"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      showCapabilities ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {showCapabilities
                      ? t(
                          'Ocultar mapa de capacidades aplicadas en producción (6 capas)',
                          'Hide production capabilities map (6 layers)'
                        )
                      : t(
                          'Ver mapa de capacidades aplicadas en producción (6 capas)',
                          'View production capabilities map (6 layers)'
                        )}
                  </span>
                </button>

                {showCapabilities && (
                  <div className="glass-panel p-6 flex flex-col gap-4 panel-reveal">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                        {t(
                          'Habilidades aplicadas en el ecosistema',
                          'Skills applied across the stack'
                        )}
                      </span>
                      <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                        {t('6 capas · de la ingesta al tablero', '6 layers · from ingestion to BI')}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {coreCapabilities.map((cap) => (
                        <div
                          key={cap.layer}
                          className="glass-subcard p-4 flex flex-col justify-between gap-3"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="font-label text-[11px] text-tertiary dark:text-amber-300">
                              {cap.layer}
                            </span>
                            <h4 className="font-headline font-bold text-sm text-on-surface dark:text-white">
                              {cap.title}
                            </h4>
                            <p className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                              {cap.description}
                            </p>
                          </div>
                          <span className="font-label text-[10.5px] text-primary dark:text-sky-300 pt-2 border-t border-slate-900/10 dark:border-white/10">
                            {cap.patterns}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* BAND 6: CONTACTO DIRECTO */}
          <ContactSection />
        </main>

        {/* Footer */}
        <footer className="glass-header border-t border-white/60 dark:border-white/10 px-5 sm:px-6 lg:px-8 py-8">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-headline font-bold text-lg text-on-surface dark:text-white">
                {CONTACT_INFO.name}
              </span>
              <span className="text-sm text-on-surface-variant dark:text-slate-300">
                {isEn ? CONTACT_ROLE_EN : CONTACT_INFO.role} · {CONTACT_INFO.location}
              </span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="font-label text-xs text-primary dark:text-sky-300 hover:underline tabular-nums"
              >
                {CONTACT_INFO.email} · {CONTACT_INFO.phoneShort}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary dark:bg-sky-500 text-on-primary dark:text-slate-950 rounded-lg border border-primary dark:border-sky-400 hover:bg-primary-container dark:hover:bg-sky-400 text-sm font-semibold transition-colors whitespace-nowrap shadow-[0_8px_20px_-8px_rgba(0,53,95,0.45)]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t('Contactar por WhatsApp', 'Contact via WhatsApp')}</span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-subcard inline-flex items-center gap-2 px-4 py-2 text-primary dark:text-sky-200 hover:border-primary dark:hover:border-sky-300/60 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      <ImageLightbox asset={lightboxAsset} onClose={() => setLightboxAsset(null)} />
    </div>
  );
}
