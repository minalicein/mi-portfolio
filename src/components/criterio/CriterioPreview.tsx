import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  Columns3,
  Copy,
  Download,
  ListChecks,
  Maximize2,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import {
  buildCriterioJsonOutput,
  buildCriterioMarkdownPlan,
  CRITERIO_COLUMN_PROFILES,
  CRITERIO_DEMO_META,
  CRITERIO_ISSUES,
  CRITERIO_RISKS,
  type CriterioSeverity,
} from '../../data/criterioData';
import { CriterioGuideModal, CriterioNewAuditModal } from './CriterioModals';
import { InteractiveEnLocalizer } from '../../i18n/InteractiveEnLocalizer';
import { useLanguage } from '../../i18n/LanguageContext';

type RightTab = 'plan' | 'columnas' | 'json';

function HealthRing({ score }: { score: number }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div className="relative w-14 h-14 shrink-0">
      <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90">
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="4.5"
        />
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="#F06461"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-headline font-bold text-sm text-white tabular-nums">
        {score}
      </span>
    </div>
  );
}

function CriterioAppWindow({
  isFullscreen,
  onToggleFullscreen,
  onOpenGuide,
  onOpenNewAudit,
}: {
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onOpenGuide: () => void;
  onOpenNewAudit: () => void;
}) {
  const { lang } = useLanguage();
  const [sevFilter, setSevFilter] = useState<'all' | CriterioSeverity>('all');
  const [search, setSearch] = useState('');
  const [colFilter, setColFilter] = useState('all');
  const [confFilter, setConfFilter] = useState<'all' | 'high' | 'mid' | 'low'>('all');
  const [onlyHuman, setOnlyHuman] = useState(false);
  const [openSql, setOpenSql] = useState<Record<string, boolean>>({ 'DQ-004': true });
  const [resolvedIds, setResolvedIds] = useState<Set<string>>(() => new Set());
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rightTab, setRightTab] = useState<RightTab>('plan');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const uniqueCols = useMemo(
    () => Array.from(new Set(CRITERIO_ISSUES.map((i) => i.column))),
    []
  );

  const counts = useMemo(
    () => ({
      all: CRITERIO_ISSUES.length,
      critical: CRITERIO_ISSUES.filter((i) => i.severity === 'critical').length,
      warning: CRITERIO_ISSUES.filter((i) => i.severity === 'warning').length,
      info: CRITERIO_ISSUES.filter((i) => i.severity === 'info').length,
      human: CRITERIO_ISSUES.filter((i) => i.requiresHumanReview).length,
    }),
    []
  );

  const filteredIssues = useMemo(
    () =>
      CRITERIO_ISSUES.filter((i) => {
        if (sevFilter !== 'all' && i.severity !== sevFilter) return false;
        if (colFilter !== 'all' && i.column !== colFilter) return false;
        if (onlyHuman && !i.requiresHumanReview) return false;
        if (confFilter === 'high' && i.confidence < 80) return false;
        if (confFilter === 'mid' && (i.confidence < 55 || i.confidence >= 80)) return false;
        if (confFilter === 'low' && i.confidence >= 55) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          return (
            i.id.toLowerCase().includes(q) ||
            i.column.toLowerCase().includes(q) ||
            i.evidence.toLowerCase().includes(q) ||
            i.recommendedAction.toLowerCase().includes(q)
          );
        }
        return true;
      }),
    [sevFilter, colFilter, onlyHuman, confFilter, search]
  );

  const jsonOutput = useMemo(() => buildCriterioJsonOutput(), []);
  const resolvedPct = Math.round((resolvedIds.size / CRITERIO_ISSUES.length) * 100);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored inside restricted sandbox
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    try {
      const blob = new Blob([content], { type });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // Silent fallback
    }
  };

  const toggleResolved = (id: string) => {
    setResolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetFilters = () => {
    setSevFilter('all');
    setSearch('');
    setColFilter('all');
    setConfFilter('all');
    setOnlyHuman(false);
  };

  return (
    <div
      className={`rounded-2xl border border-white/12 overflow-hidden shadow-[0_24px_65px_-20px_rgba(3,7,18,0.85)] text-slate-200 flex flex-col ${
        isFullscreen ? 'h-[calc(100vh-2rem)]' : 'min-h-[640px]'
      }`}
      style={{
        background:
          'radial-gradient(ellipse at 12% 0%, rgba(37,99,235,0.22), transparent 50%), radial-gradient(ellipse at 92% 95%, rgba(37,99,235,0.14), transparent 45%), #0B1017',
      }}
    >
      {/* Top App Header */}
      <header className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 bg-[#0D131D]/85 backdrop-blur-md">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="inline-flex items-baseline leading-none shrink-0 select-none"
            aria-label="Criterio."
          >
            <span className="criterio-wordmark text-[22px] tracking-[-0.025em] leading-none">
              <span className="font-bold not-italic">Cri</span>
              <span className="font-semibold italic pr-[1px]">terio</span>
            </span>
            <span
              aria-hidden="true"
              className="w-[5.5px] h-[5.5px] rounded-full bg-[#3B82F6] ml-[2.5px] -translate-y-[0.5px] shadow-[0_0_8px_rgba(59,130,246,0.55)] shrink-0"
            />
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
            <span className="text-slate-200 font-medium truncate">{CRITERIO_DEMO_META.fileName}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="font-label tabular-nums shrink-0">
              {CRITERIO_DEMO_META.rows} filas · {CRITERIO_DEMO_META.columns} columnas
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] text-[11px] font-medium text-slate-200 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
            <span>Guía</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setRightTab('json');
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] text-[11px] font-medium text-slate-200 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
            <span>JSON</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(true);
              setRightTab('plan');
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] text-[11px] font-medium text-slate-200 cursor-pointer"
          >
            <ListChecks className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
            <span>Plan</span>
          </button>
          <button
            type="button"
            onClick={onOpenNewAudit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[11px] font-semibold text-white cursor-pointer shadow-[0_6px_18px_-6px_rgba(37,99,235,0.8)]"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Nueva auditoría</span>
          </button>
          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              className="p-1.5 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 hover:text-white cursor-pointer"
            >
              {isFullscreen ? <X className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </header>

      {/* Main Body */}
      <div
        className={`flex-1 min-h-0 flex flex-col lg:flex-row ${
          isFullscreen ? 'overflow-hidden' : ''
        }`}
      >
        {/* Left Main Audit Workspace */}
        <div
          className={`flex-1 min-w-0 p-4 flex flex-col gap-3.5 ${
            isFullscreen ? 'overflow-y-auto' : 'max-h-[720px] overflow-y-auto'
          }`}
        >
          {/* Health Score + KPIs */}
          <div className="rounded-xl border border-white/10 bg-white/[0.035] backdrop-blur-sm p-4 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <HealthRing score={CRITERIO_DEMO_META.healthScore} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[10.5px]">
                    <span className="text-[#F06461] font-semibold">
                      {CRITERIO_DEMO_META.healthLabel}
                    </span>
                    <span className="text-white/25">·</span>
                    <span className="text-slate-400">Evaluado completo</span>
                  </div>
                  <h4 className="font-headline font-bold text-base sm:text-lg text-white truncate">
                    {CRITERIO_DEMO_META.fileName}
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate">
                    Objetivo: {CRITERIO_DEMO_META.objective}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {!sidebarOpen && (
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-[10.5px] text-slate-300 cursor-pointer"
                  >
                    <PanelRightOpen className="w-3.5 h-3.5" />
                    Abrir panel
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  title="Restablecer filtros"
                  aria-label="Restablecer filtros"
                  className="p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-white cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 border-t border-white/[0.08]">
              <div>
                <div className="text-[10px] text-slate-400">Críticos</div>
                <div className="font-headline font-bold text-xl text-[#F06461] tabular-nums">
                  {counts.critical}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Revisión humana</div>
                <div className="font-headline font-bold text-xl text-[#E7AE4B] tabular-nums">
                  {counts.human}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Advertencias</div>
                <div className="font-headline font-bold text-xl text-white tabular-nums">
                  {counts.warning}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Filas idénticas</div>
                <div className="font-headline font-bold text-xl text-[#E7AE4B] tabular-nums">
                  {CRITERIO_DEMO_META.exactDuplicates}
                </div>
                <div className="font-label text-[9.5px] text-slate-400 tabular-nums">
                  + {CRITERIO_DEMO_META.keyDuplicates} por clave ·{' '}
                  {CRITERIO_DEMO_META.softDuplicates} suaves
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-[10px] text-slate-400">Resueltos</div>
                <div className="font-headline font-bold text-xl text-[#3EB489] tabular-nums">
                  {resolvedIds.size}/{CRITERIO_ISSUES.length}
                </div>
              </div>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `Todas ${counts.all}`],
                  ['critical', `Crítica ${counts.critical}`],
                  ['warning', `Advertencia ${counts.warning}`],
                  ['info', `Info ${counts.info}`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSevFilter(id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer tabular-nums ${
                    sevFilter === id
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-300 hover:bg-white/[0.07]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[160px]">
                <Search
                  className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar evidencia o acción..."
                  className="w-full rounded-lg border border-white/10 bg-[#0B1017]/80 pl-8 pr-3 py-1.5 text-[11px] text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <select
                aria-label="Filtrar por columna"
                value={colFilter}
                onChange={(e) => setColFilter(e.target.value)}
                className="rounded-lg border border-white/10 bg-[#0E1521] px-2.5 py-1.5 text-[11px] text-slate-200 focus:border-[#2563EB] focus:outline-none"
              >
                <option value="all">Todas las columnas</option>
                {uniqueCols.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filtrar por confianza"
                value={confFilter}
                onChange={(e) =>
                  setConfFilter(e.target.value as 'all' | 'high' | 'mid' | 'low')
                }
                className="rounded-lg border border-white/10 bg-[#0E1521] px-2.5 py-1.5 text-[11px] text-slate-200 focus:border-[#2563EB] focus:outline-none"
              >
                <option value="all">Toda confianza</option>
                <option value="high">Alta (≥ 80%)</option>
                <option value="mid">Media (55–79%)</option>
                <option value="low">Baja (&lt; 55%)</option>
              </select>

              <button
                type="button"
                onClick={() => setOnlyHuman((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                  onlyHuman
                    ? 'border-[#E7AE4B]/60 bg-[#E7AE4B]/15 text-[#E7AE4B]'
                    : 'border-white/10 bg-[#0E1521] text-slate-300 hover:border-white/25'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Revisión humana {counts.human}</span>
              </button>
            </div>
          </div>

          <div className="text-[10.5px] text-slate-400 tabular-nums">
            Mostrando {filteredIssues.length} de {CRITERIO_ISSUES.length} hallazgos auditados
          </div>

          {/* Issue Cards Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
            {filteredIssues.map((issue) => {
              const isSqlOpen = Boolean(openSql[issue.id]);
              const isResolved = resolvedIds.has(issue.id);
              const isCopied = copiedKey === issue.id;

              const sevColor =
                issue.severity === 'critical'
                  ? 'text-[#F06461]'
                  : issue.severity === 'warning'
                    ? 'text-[#E7AE4B]'
                    : 'text-[#60A5FA]';
              const confBarColor =
                issue.confidence >= 80
                  ? '#2563EB'
                  : issue.confidence >= 55
                    ? '#E7AE4B'
                    : '#F06461';

              return (
                <article
                  key={issue.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                    isResolved
                      ? 'border-[#3EB489]/35 bg-[#3EB489]/[0.05]'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-label">
                        <span className="text-slate-400">{issue.id}</span>
                        <span className="text-white font-semibold">{issue.column}</span>
                        <span className="text-white/25">·</span>
                        <span className="text-slate-400">
                          {lang === 'en' && issue.category === 'Dominio' ? 'Domain' : issue.category}
                          {issue.subtype ? ` · ${issue.subtype}` : ''}
                        </span>
                      </div>
                      <span className={`font-label text-[10.5px] font-semibold shrink-0 ${sevColor}`}>
                        {issue.severityLabel}
                      </span>
                    </div>

                    {issue.requiresHumanReview && issue.humanReason && (
                      <div className="rounded-lg border border-[#E7AE4B]/25 bg-[#E7AE4B]/[0.08] px-3 py-2 text-[10.5px] text-[#F5D796] leading-snug">
                        <div className="inline-flex items-center gap-1 font-semibold text-[#E7AE4B] mb-0.5">
                          <UserCheck className="w-3 h-3" aria-hidden="true" />
                          Revisión humana
                        </div>
                        <p className="text-[#F5E0B3]/90">{issue.humanReason}</p>
                      </div>
                    )}

                    <div>
                      <div className="text-[10px] text-slate-400 mb-1">Evidencia observable</div>
                      <div className="rounded-lg border border-white/[0.08] bg-[#080C12]/90 px-3 py-2 font-label text-[10.5px] text-slate-200 leading-relaxed">
                        {issue.evidence}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400 mb-1">
                        Acción recomendada y riesgo
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        {issue.recommendedAction}
                      </p>
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSql((prev) => ({ ...prev, [issue.id]: !prev[issue.id] }))
                        }
                        aria-expanded={isSqlOpen}
                        className="inline-flex items-center gap-1.5 font-label text-[10.5px] text-[#60A5FA] hover:text-[#93C5FD] cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isSqlOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span>{isSqlOpen ? 'Ocultar SQL / Pandas' : 'Ver sugerencia SQL / Pandas'}</span>
                      </button>

                      {isSqlOpen && (
                        <div className="mt-2 relative">
                          <pre className="rounded-lg border border-white/10 bg-[#070B10] px-3 py-2.5 pr-16 font-label text-[10px] text-slate-200 overflow-x-auto">
                            {issue.sqlOrPandasHint}
                          </pre>
                          <button
                            type="button"
                            onClick={() => copyText(issue.sqlOrPandasHint, issue.id)}
                            className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded border border-white/15 bg-[#121926] text-[9.5px] font-label text-slate-200 hover:border-[#2563EB] cursor-pointer"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 text-[#3EB489]" /> OK
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copiar
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-white/[0.08]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] text-slate-400">Confianza</span>
                      <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${issue.confidence}%`,
                            backgroundColor: confBarColor,
                          }}
                        />
                      </div>
                      <span className="font-label text-[10px] text-slate-200 tabular-nums">
                        {issue.confidence}%
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleResolved(issue.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[10.5px] font-medium cursor-pointer transition-colors ${
                        isResolved
                          ? 'border-[#3EB489]/50 bg-[#3EB489]/20 text-[#6EE7B7]'
                          : 'border-white/15 bg-white/[0.03] text-slate-200 hover:border-white/35'
                      }`}
                    >
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>{isResolved ? 'Resuelto' : 'Marcar resuelto'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Side Panel (Plan / Columnas / JSON) */}
        {sidebarOpen && (
          <aside className="w-full lg:w-[320px] xl:w-[340px] shrink-0 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0D131D]/90 backdrop-blur-md p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-semibold text-xs text-white">Plan de limpieza</h4>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Contraer panel lateral"
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <PanelRightClose className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Panel tabs */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#090D14] border border-white/10">
              {(
                [
                  ['plan', 'Plan', ListChecks],
                  ['columnas', 'Columnas', Columns3],
                  ['json', 'JSON', Code2],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRightTab(id)}
                  className={`inline-flex items-center justify-center gap-1 py-1.5 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer ${
                    rightTab === id
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3 h-3" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 min-h-0 overflow-y-auto pr-0.5 max-h-[480px] lg:max-h-[560px]">
              {rightTab === 'plan' && (
                <div className="flex flex-col gap-3.5 text-[11px]">
                  <div>
                    <div className="text-[10px] text-slate-400 mb-1">Resumen ejecutivo</div>
                    <p className="text-slate-300 leading-relaxed">
                      Auditoría local determinística sobre 26 filas y 10 columnas (objetivo:
                      Ingresos netos, cohortes y retención). Se detectaron 12 hallazgos (2 críticos,
                      7 advertencias, 3 informativos) con 1 fila idéntica, 1 duplicado por clave y 1
                      suave.
                    </p>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400 mb-1.5">
                      Desglose de duplicados (3 niveles)
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        ['Exactos', CRITERIO_DEMO_META.exactDuplicates],
                        ['Por clave', CRITERIO_DEMO_META.keyDuplicates],
                        ['Suaves', CRITERIO_DEMO_META.softDuplicates],
                      ].map(([lbl, n]) => (
                        <div
                          key={String(lbl)}
                          className="rounded-lg border border-white/10 bg-white/[0.03] py-2 text-center"
                        >
                          <div className="text-[9.5px] text-slate-400">{lbl}</div>
                          <div className="font-headline font-bold text-base text-white tabular-nums">
                            {n}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-slate-400 mb-1.5">
                      Riesgos para decisión de negocio
                    </div>
                    <ul className="flex flex-col gap-2">
                      {CRITERIO_RISKS.map((r) => (
                        <li
                          key={r}
                          className="flex items-start gap-2 text-[10.5px] text-slate-300 leading-snug"
                        >
                          <AlertTriangle
                            className="w-3.5 h-3.5 text-[#E7AE4B] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5 tabular-nums">
                      <span>Secuencia priorizada</span>
                      <span className="text-slate-200 font-label">
                        {resolvedIds.size}/{CRITERIO_ISSUES.length} ({resolvedPct}%)
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-2.5">
                      <div
                        className="h-full rounded-full bg-[#3EB489] transition-all duration-300"
                        style={{ width: `${resolvedPct}%` }}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {CRITERIO_ISSUES.slice(0, 6).map((item) => {
                        const checked = resolvedIds.has(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleResolved(item.id)}
                            className="text-left rounded-lg border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] px-2.5 py-2 flex items-start gap-2 cursor-pointer"
                          >
                            <span
                              className={`w-3.5 h-3.5 mt-0.5 rounded border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-[#3EB489] border-[#3EB489] text-[#0B1017]'
                                  : 'border-white/25'
                              }`}
                            >
                              {checked && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5 font-label text-[9.5px]">
                                <span className="text-slate-200 font-semibold">{item.id}</span>
                                <span className="text-slate-400">{item.column}</span>
                                <span
                                  className={
                                    item.severity === 'critical'
                                      ? 'text-[#F06461]'
                                      : 'text-[#E7AE4B]'
                                  }
                                >
                                  {item.severityLabel}
                                </span>
                              </span>
                              <span className="block text-[10px] text-slate-400 line-clamp-2 mt-0.5">
                                {item.recommendedAction}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {rightTab === 'columnas' && (
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] text-slate-400 mb-1">
                    Métricas determinísticas calculadas sobre las 26 filas totales del archivo.
                  </p>
                  {CRITERIO_COLUMN_PROFILES.map((col) => (
                    <div
                      key={col.name}
                      className="rounded-lg border border-white/10 bg-white/[0.025] p-2.5 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2 font-label text-[10.5px]">
                        <span className="text-white font-semibold">{col.name}</span>
                        <span className="text-slate-400 tabular-nums">
                          {col.uniqueCount} únicos
                        </span>
                      </div>
                      <div className="font-label text-[9.5px] text-slate-400 flex flex-wrap gap-2">
                        <span>{col.nullCount} vacíos/nulos</span>
                        <span>{col.lenRange}</span>
                      </div>
                      {col.note && (
                        <div
                          className={`text-[9.5px] ${
                            col.noteTone === 'bad' ? 'text-[#F06461]' : 'text-[#E7AE4B]'
                          }`}
                        >
                          {col.note}
                        </div>
                      )}
                      {col.detail && (
                        <div className="text-[9.5px] text-slate-400">{col.detail}</div>
                      )}
                      <div className="font-label text-[9px] text-slate-500 truncate">
                        Muestras: {col.samples}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {rightTab === 'json' && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="text-slate-400">Salida estricta según esquema</span>
                    <button
                      type="button"
                      onClick={() => copyText(jsonOutput, 'json-copy')}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border border-white/15 bg-white/[0.04] text-slate-200 hover:border-[#2563EB] cursor-pointer"
                    >
                      {copiedKey === 'json-copy' ? (
                        <>
                          <Check className="w-3 h-3 text-[#3EB489]" /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copiar JSON
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="rounded-lg border border-white/10 bg-[#070B10] p-3 font-label text-[9.5px] text-slate-300 overflow-x-auto leading-relaxed">
                    {jsonOutput}
                  </pre>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-2">
              {rightTab === 'json' ? (
                <button
                  type="button"
                  onClick={() =>
                    downloadFile(
                      jsonOutput,
                      'criterio_auditoria.json',
                      'application/json;charset=utf-8'
                    )
                  }
                  className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] py-2 text-[11px] font-semibold text-white cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Descargar .json
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      downloadFile(
                        buildCriterioMarkdownPlan(resolvedIds),
                        'plan_limpieza.md',
                        'text/markdown;charset=utf-8'
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] py-2 text-[10.5px] font-semibold text-white cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Plan (.md)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        CRITERIO_ISSUES.map((i) => `-- ${i.id} (${i.column})\n${i.sqlOrPandasHint}`).join(
                          '\n\n'
                        ),
                        'all-sql'
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] py-2 text-[10.5px] font-medium text-slate-200 cursor-pointer"
                  >
                    {copiedKey === 'all-sql' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#3EB489]" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copiar SQL/Py
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

export function CriterioPreview() {
  const { t } = useLanguage();
  const [fullscreen, setFullscreen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showNewAudit, setShowNewAudit] = useState(false);

  useEffect(() => {
    if (!fullscreen && !showGuide && !showNewAudit) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (showNewAudit) setShowNewAudit(false);
      else if (showGuide) setShowGuide(false);
      else if (fullscreen) setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen, showGuide, showNewAudit]);

  return (
    <div className="flex flex-col gap-5">
      {/* Pure Criterio Web App Visual Environment */}
      <InteractiveEnLocalizer>
        <div className="preview-light-frame text-on-surface">
          <CriterioAppWindow
            onToggleFullscreen={() => setFullscreen(true)}
            onOpenGuide={() => setShowGuide(true)}
            onOpenNewAudit={() => setShowNewAudit(true)}
          />
        </div>
      </InteractiveEnLocalizer>

      {/* Separate concise explanation block outside the app frame */}
      <div className="border-t border-slate-900/10 dark:border-white/10 pt-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-headline font-bold text-base text-on-surface dark:text-white">
            {t('Cómo funciona Criterio en 4 pasos', 'How Criterio works in 4 steps')}
          </h4>
          <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
            {t(
              'También disponible desde el botón Guía dentro de la app',
              'Also available from the Guide button inside the app'
            )}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              step: t('01. Carga del archivo', '01. File upload'),
              text: t(
                'Ingreso de CSV, TSV o tabla pegada con perfilado determinístico previo (filas, columnas, vacíos y duplicados).',
                'Upload CSV, TSV, or pasted tables with upfront deterministic profiling (rows, columns, blanks, and duplicates).'
              ),
            },
            {
              step: t('02. Detección y criterio', '02. Detection & judgment'),
              text: t(
                'Clasifica hallazgos por severidad diferenciando errores críticos, faltantes y valores extremos plausibles del negocio.',
                'Classifies findings by severity, distinguishing critical errors, missing values, and plausible business outliers.'
              ),
            },
            {
              step: t('03. Revisión trazable', '03. Auditable review'),
              text: t(
                'Puntaje de salud, filtros por columna/confianza y bandera de revisión humana antes de afectar KPIs.',
                'Health score, column/confidence filters, and human-review flags before issues impact KPIs.'
              ),
            },
            {
              step: t('04. Salida accionable', '04. Actionable output'),
              text: t(
                'Evidencia observable, sugerencias SQL/Pandas listas para copiar, plan Markdown y exportación JSON estructurada.',
                'Observable evidence, copy-ready SQL/Pandas hints, Markdown cleanup plan, and structured JSON export.'
              ),
            },
          ].map((item) => (
            <div key={item.step} className="glass-subcard p-3.5">
              <div className="font-label text-xs font-semibold text-primary dark:text-sky-300 mb-1">
                {item.step}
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
              {t('Fila idéntica', 'Exact duplicate row')}
            </span>
            <span className="text-on-surface-variant dark:text-slate-300">
              {t(
                'Registros 100% iguales en todas sus columnas, incluidos espacios y mayúsculas.',
                'Records 100% identical across every column, including spacing and casing.'
              )}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label font-semibold text-primary dark:text-sky-300">
              {t('Duplicado por clave', 'Key duplicate')}
            </span>
            <span className="text-on-surface-variant dark:text-slate-300">
              {t(
                'Mismo identificador principal con diferencias en otros campos o re-exportaciones.',
                'Same primary identifier with differences in other fields or repeated exports.'
              )}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label font-semibold text-primary dark:text-sky-300">
              {t('Duplicado suave', 'Soft duplicate')}
            </span>
            <span className="text-on-surface-variant dark:text-slate-300">
              {t(
                'Distinto identificador pero alta similitud en cliente, correo, monto o fecha.',
                'Different identifier but high similarity in customer, email, amount, or date.'
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Modals & Fullscreen */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('Criterio en pantalla completa', 'Criterio fullscreen')}
          className="fixed inset-0 z-50 bg-[#05080D]/88 backdrop-blur-md p-3 sm:p-4 overflow-hidden text-on-surface"
        >
          <InteractiveEnLocalizer>
            <CriterioAppWindow
              isFullscreen
              onToggleFullscreen={() => setFullscreen(false)}
              onOpenGuide={() => setShowGuide(true)}
              onOpenNewAudit={() => setShowNewAudit(true)}
            />
          </InteractiveEnLocalizer>
        </div>
      )}

      {(showGuide || showNewAudit) && (
        <InteractiveEnLocalizer className="text-on-surface">
          {showGuide && <CriterioGuideModal onClose={() => setShowGuide(false)} />}
          {showNewAudit && (
            <CriterioNewAuditModal
              onClose={() => setShowNewAudit(false)}
              onRunDemo={() => setShowNewAudit(false)}
            />
          )}
        </InteractiveEnLocalizer>
      )}
    </div>
  );
}
