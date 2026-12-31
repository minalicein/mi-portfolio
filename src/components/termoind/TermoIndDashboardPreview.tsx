import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpDown,
  Database,
  FilterX,
  Maximize2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  OPERATOR_EFFICIENCY,
  OPS_MONTHLY,
  PROCESS_EFFICIENCY,
  PRODUCTION_LINES,
  PRODUCTION_MIX,
  SECTOR_PRODUCTIVITY,
  TERMO_BASE_TOTALS,
  TERMO_CLIENTS,
  TERMO_OTHER_PORTFOLIO,
  TERMO_PAGE_META,
  type P1RangeId,
  type PlantRangeId,
  type PosFilterId,
  type TermoIndPageId,
} from '../../data/termoIndData';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  fmtMoneyExact,
  fmtMoneyMillions,
  fmtNum,
  fmtPct,
  TI,
  TiBarChart,
  TiBubbleChart,
  TiCard,
  TiDonutChart,
  TiKpiTile,
  TiMultiBarChart,
} from './TermoIndCharts';

type SortKey = 'pendingDebt' | 'totalSales' | 'pctPending';

const DONUT_PALETTE = [TI.emeraldDeep, TI.emeraldDark, TI.teal, TI.slateDark, TI.slateLight];

export function TermoIndDashboardPreview() {
  const { isEn, t } = useLanguage();
  const [activePage, setActivePage] = useState<TermoIndPageId>(1);
  const [fullscreen, setFullscreen] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // Page 1 state (API Simple Tempo)
  const [posFilter, setPosFilter] = useState<PosFilterId>('all');
  const [p1Range, setP1Range] = useState<P1RangeId>('all');
  const [selectedClient, setSelectedClient] = useState<string | undefined>(undefined);
  const [sortKey, setSortKey] = useState<SortKey>('pendingDebt');
  const [sortAsc, setSortAsc] = useState(false);

  // Page 2 state (Operations)
  const [p2Range, setP2Range] = useState<PlantRangeId>('all');
  const [selectedOpsMonth, setSelectedOpsMonth] = useState<string | undefined>(undefined);

  // Page 3 state (Production Mix)
  const [p3Mode, setP3Mode] = useState<'stacked' | 'grouped'>('stacked');
  const [p3Range, setP3Range] = useState<PlantRangeId>('all');
  const [p3Month, setP3Month] = useState<string | undefined>(undefined);
  const [p3HiddenLines, setP3HiddenLines] = useState<string[]>([]);

  // Page 4 state (Productivity by Sector)
  const [p4Range, setP4Range] = useState<PlantRangeId>('all');
  const [selectedSector, setSelectedSector] = useState<string | undefined>(undefined);

  // Page 5 state (Process Efficiency)
  const [selectedProcessId, setSelectedProcessId] = useState<string>('armado-l1-3');
  const [p5Range, setP5Range] = useState<PlantRangeId>('all');

  // Page 6 state (Operator Efficiency)
  const [selectedOperatorId, setSelectedOperatorId] = useState<string>('op-07');
  const [opQuery, setOpQuery] = useState('');

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  const currentMeta = TERMO_PAGE_META.find((p) => p.id === activePage) ?? TERMO_PAGE_META[0];

  // Clear filters for the current page
  const resetCurrentPage = () => {
    if (activePage === 1) {
      setPosFilter('all');
      setP1Range('all');
      setSelectedClient(undefined);
    } else if (activePage === 2) {
      setP2Range('all');
      setSelectedOpsMonth(undefined);
    } else if (activePage === 3) {
      setP3Range('all');
      setP3Month(undefined);
      setP3HiddenLines([]);
    } else if (activePage === 4) {
      setP4Range('all');
      setSelectedSector(undefined);
    } else if (activePage === 5) {
      setP5Range('all');
      setSelectedProcessId('armado-l1-3');
    } else {
      setOpQuery('');
      setSelectedOperatorId('op-07');
    }
  };

  // --- PAGE 1 DERIVED DATA ---
  const p1FilteredClients = useMemo(() => {
    return TERMO_CLIENTS.filter((c) => {
      if (posFilter !== 'all' && c.pos !== posFilter) return false;
      if (p1Range !== 'all' && c.periodGroup !== p1Range) return false;
      return true;
    });
  }, [posFilter, p1Range]);

  const p1Totals = useMemo(() => {
    if (selectedClient) {
      const match = p1FilteredClients.find((c) => c.id === selectedClient);
      if (match) {
        return {
          sales: match.totalSales,
          debt: match.pendingDebt,
          pct: match.totalSales > 0 ? (match.pendingDebt / match.totalSales) * 100 : 0,
        };
      }
    }
    if (posFilter === 'all' && p1Range === 'all') {
      return {
        sales: TERMO_BASE_TOTALS.totalSales,
        debt: TERMO_BASE_TOTALS.pendingDebt,
        pct: TERMO_BASE_TOTALS.pctPending,
      };
    }
    const baseSales = p1FilteredClients.reduce((s, c) => s + c.totalSales, 0);
    const baseDebt = p1FilteredClients.reduce((s, c) => s + c.pendingDebt, 0);
    // Include proportional minor portfolio share so POS/period slicers feel coherent
    const share =
      baseSales /
      TERMO_CLIENTS.reduce((s, c) => s + c.totalSales, 0);
    const sales = baseSales + TERMO_OTHER_PORTFOLIO.totalSales * share;
    const debt = baseDebt + TERMO_OTHER_PORTFOLIO.pendingDebt * share;
    return { sales, debt, pct: sales > 0 ? (debt / sales) * 100 : 0 };
  }, [p1FilteredClients, posFilter, p1Range, selectedClient]);

  const p1TopSales = useMemo(() => {
    return [...p1FilteredClients]
      .sort((a, b) => b.totalSales - a.totalSales)
      .slice(0, 5)
      .map((c, i) => ({
        id: c.id,
        label: isEn ? c.labelEn : c.labelEs,
        value: c.totalSales / 1_000_000,
        color: DONUT_PALETTE[i % DONUT_PALETTE.length],
      }));
  }, [p1FilteredClients, isEn]);

  const p1TopDebt = useMemo(() => {
    return [...p1FilteredClients]
      .filter((c) => c.pendingDebt > 0)
      .sort((a, b) => b.pendingDebt - a.pendingDebt)
      .slice(0, 5)
      .map((c, i) => ({
        id: c.id,
        label: isEn ? c.labelEn : c.labelEs,
        value: c.pendingDebt / 1_000_000,
        color: i === 0 ? TI.amber : DONUT_PALETTE[i % DONUT_PALETTE.length],
      }));
  }, [p1FilteredClients, isEn]);

  const p1SortedTable = useMemo(() => {
    const rows = selectedClient
      ? p1FilteredClients.filter((c) => c.id === selectedClient)
      : p1FilteredClients;
    return [...rows].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortAsc ? diff : -diff;
    });
  }, [p1FilteredClients, selectedClient, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((v) => !v);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  // --- PAGE 2 DERIVED DATA ---
  const p2Rows = useMemo(() => {
    return OPS_MONTHLY.filter((r) => {
      if (p2Range === '2025') return r.year === 2025;
      if (p2Range === '2026') return r.year === 2026;
      return true;
    });
  }, [p2Range]);

  const p2Kpis = useMemo(() => {
    const focus = selectedOpsMonth ? p2Rows.filter((r) => r.key === selectedOpsMonth) : p2Rows;
    const avg = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
    const absVals = focus.map((r) => r.absenteeism).filter((v): v is number => v !== undefined);
    const dispVals = focus
      .map((r) => r.avgDailyDispatched)
      .filter((v): v is number => v !== undefined);
    const prodVals = focus
      .map((r) => r.productivityTotal)
      .filter((v): v is number => v !== undefined);
    const armVals = focus.map((r) => r.avgDailyAssembled);
    return {
      avgArm: avg(armVals),
      avgDisp: avg(dispVals),
      avgAbs: avg(absVals),
      avgProd: avg(prodVals),
      hasAbs: absVals.length > 0,
      hasDisp: dispVals.length > 0,
      hasProd: prodVals.length > 0,
    };
  }, [p2Rows, selectedOpsMonth]);

  // --- PAGE 3 DERIVED DATA ---
  const p3Rows = useMemo(() => {
    return PRODUCTION_MIX.filter((r) => {
      if (p3Range === '2025') return r.year === 2025;
      if (p3Range === '2026') return r.year === 2026;
      return true;
    });
  }, [p3Range]);

  const p3VisibleLines = PRODUCTION_LINES.filter((l) => !p3HiddenLines.includes(l.key));

  const p3Kpis = useMemo(() => {
    const focus = p3Month ? p3Rows.filter((r) => r.key === p3Month) : p3Rows;
    const sum = focus.reduce(
      (acc, r) => acc + p3VisibleLines.reduce((ls, l) => ls + r[l.key], 0),
      0
    );
    const peak = [...p3Rows].sort((a, b) => b.total - a.total)[0];
    const lineTotals = PRODUCTION_LINES.map((l) => ({
      line: l,
      total: focus.reduce((s, r) => s + r[l.key], 0),
    })).sort((a, b) => b.total - a.total);
    const lead = lineTotals[0];
    return {
      total: sum,
      peakLabel: peak ? `${isEn ? peak.monthEn : peak.monthEs} ${peak.year}` : '-',
      peakVal: peak ? peak.total : 0,
      leadName: lead ? (isEn ? lead.line.shortEn : lead.line.shortEs) : '-',
      leadShare: sum > 0 && lead ? (lead.total / sum) * 100 : 0,
    };
  }, [p3Rows, p3Month, p3VisibleLines, isEn]);

  const toggleP3Line = (key: string) => {
    setP3HiddenLines((prev) =>
      prev.includes(key)
        ? prev.filter((k) => k !== key)
        : prev.length < PRODUCTION_LINES.length - 1
          ? [...prev, key]
          : prev
    );
  };

  // --- PAGE 5 & 6 DERIVED DATA ---
  const activeProcess =
    PROCESS_EFFICIENCY.find((p) => p.id === selectedProcessId) ?? PROCESS_EFFICIENCY[0];
  const p5Values = activeProcess.values.filter((v) =>
    p5Range === 'all' ? true : p5Range === '2025' ? v.year === 2025 : v.year === 2026
  );
  const p5Avg = p5Values.length ? p5Values.reduce((s, v) => s + v.value, 0) / p5Values.length : 0;
  const p5Max = p5Values.length ? Math.max(...p5Values.map((v) => v.value)) : 0;

  const filteredOperators = OPERATOR_EFFICIENCY.filter((op) => {
    const q = opQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      op.labelEs.toLowerCase().includes(q) ||
      op.labelEn.toLowerCase().includes(q) ||
      op.sectorEs.toLowerCase().includes(q) ||
      op.sectorEn.toLowerCase().includes(q)
    );
  });
  const activeOperator =
    OPERATOR_EFFICIENCY.find((o) => o.id === selectedOperatorId) ?? OPERATOR_EFFICIENCY[6];
  const opAvg =
    activeOperator.values.reduce((s, v) => s + v.value, 0) / activeOperator.values.length;
  const opBest = Math.max(...activeOperator.values.map((v) => v.value));

  // Active filter chips per page
  const activeChips: { label: string; onClear: () => void }[] = [];
  if (activePage === 1) {
    if (posFilter !== 'all')
      activeChips.push({
        label: `${isEn ? 'POS' : 'Pto. Venta'}: ${posFilter}`,
        onClear: () => setPosFilter('all'),
      });
    if (p1Range !== 'all')
      activeChips.push({
        label: p1Range === '2024_2025' ? '2024–2025' : '2025–2026',
        onClear: () => setP1Range('all'),
      });
    if (selectedClient) {
      const c = TERMO_CLIENTS.find((x) => x.id === selectedClient);
      activeChips.push({
        label: c ? (isEn ? c.labelEn : c.labelEs) : selectedClient,
        onClear: () => setSelectedClient(undefined),
      });
    }
  } else if (activePage === 2) {
    if (p2Range !== 'all')
      activeChips.push({ label: p2Range, onClear: () => setP2Range('all') });
    if (selectedOpsMonth)
      activeChips.push({ label: selectedOpsMonth, onClear: () => setSelectedOpsMonth(undefined) });
  } else if (activePage === 3) {
    if (p3Range !== 'all')
      activeChips.push({ label: p3Range, onClear: () => setP3Range('all') });
    if (p3Month) activeChips.push({ label: p3Month, onClear: () => setP3Month(undefined) });
    if (p3HiddenLines.length > 0)
      activeChips.push({
        label: isEn ? `${p3HiddenLines.length} hidden line(s)` : `${p3HiddenLines.length} línea(s) oculta(s)`,
        onClear: () => setP3HiddenLines([]),
      });
  } else if (activePage === 4) {
    if (p4Range !== 'all')
      activeChips.push({ label: p4Range, onClear: () => setP4Range('all') });
    if (selectedSector) {
      const sec = SECTOR_PRODUCTIVITY.find((s) => s.id === selectedSector);
      activeChips.push({
        label: sec ? (isEn ? sec.labelEn : sec.labelEs) : selectedSector,
        onClear: () => setSelectedSector(undefined),
      });
    }
  } else if (activePage === 5 && p5Range !== 'all') {
    activeChips.push({ label: p5Range, onClear: () => setP5Range('all') });
  }

  const renderPageTabs = () => (
    <div
      role="tablist"
      aria-label={t('Páginas del tablero TermoInd S.A.', 'TermoInd S.A. dashboard pages')}
      className="flex flex-wrap items-center gap-1"
    >
      {TERMO_PAGE_META.map((pg) => {
        const isActive = activePage === pg.id;
        return (
          <button
            key={pg.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActivePage(pg.id)}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
              isActive
                ? 'bg-[#064E3B] border-[#064E3B] text-white shadow-sm'
                : 'bg-white border-[#CBD5D1] text-[#334155] hover:border-[#059669] hover:text-[#064E3B]'
            }`}
          >
            {isEn ? pg.shortEn : pg.shortEs}
          </button>
        );
      })}
    </div>
  );

  const renderReportBody = (inModal = false) => (
    <div
      className={`rounded-xl border border-[#B6C7C1] bg-[#F1F5F4] overflow-hidden shadow-[0_14px_34px_-18px_rgba(15,30,28,0.28)] flex flex-col ${
        inModal ? 'max-h-[82vh] overflow-y-auto' : ''
      }`}
    >
      {/* Executive Header (Deep Slate Pine) */}
      <div className="bg-gradient-to-r from-[#0F1E1C] via-[#132925] to-[#0E221F] text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#059669]/25 border border-[#34D399]/35 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0">
              <span className="text-xs sm:text-sm font-bold tracking-tight">TermoInd S.A.</span>
              <span className="text-white/35 text-xs hidden sm:inline" aria-hidden="true">
                |
              </span>
              <span className="text-[11px] text-[#A7F3D0] font-medium truncate">
                {isEn ? currentMeta.titleEn : currentMeta.titleEs}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-white/70 mt-0.5">
              <span>{t('Fuente:', 'Source:')}</span>
              <span className="text-[#6EE7B7] font-medium">
                {isEn ? currentMeta.sourceEn : currentMeta.sourceEs}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t('Datos anonimizados', 'Anonymized data')}</span>
            </div>
          </div>
        </div>

        {/* Contextual Header Slicers */}
        <div className="flex flex-wrap items-center gap-2">
          {activePage === 1 && (
            <>
              <select
                aria-label={t('Filtrar por punto de venta', 'Filter by POS')}
                value={posFilter}
                onChange={(e) => {
                  setPosFilter(e.target.value as PosFilterId);
                  setSelectedClient(undefined);
                }}
                className="bg-[#18332E] text-white text-[10.5px] font-medium border border-[#2F5750] rounded-md px-2 py-1 cursor-pointer focus:outline-none focus:border-[#34D399]"
              >
                <option value="all">{t('Pto. Venta: Todos', 'POS: All')}</option>
                <option value="1">{t('Pto. Venta: 1', 'POS: 1')}</option>
                <option value="4">{t('Pto. Venta: 4', 'POS: 4')}</option>
                <option value="9999">{t('Pto. Venta: 9999', 'POS: 9999')}</option>
              </select>
              <select
                aria-label={t('Filtrar por período', 'Filter by period')}
                value={p1Range}
                onChange={(e) => {
                  setP1Range(e.target.value as P1RangeId);
                  setSelectedClient(undefined);
                }}
                className="bg-[#18332E] text-white text-[10.5px] font-medium border border-[#2F5750] rounded-md px-2 py-1 cursor-pointer focus:outline-none focus:border-[#34D399]"
              >
                <option value="all">{t('Ago 2024 – Mar 2026', 'Aug 2024 – Mar 2026')}</option>
                <option value="2024_2025">2024 – 2025</option>
                <option value="2025_2026">2025 – 2026</option>
              </select>
            </>
          )}

          {(activePage === 2 || activePage === 3 || activePage === 4 || activePage === 5) && (
            <select
              aria-label={t('Filtrar año', 'Filter year')}
              value={
                activePage === 2
                  ? p2Range
                  : activePage === 3
                    ? p3Range
                    : activePage === 4
                      ? p4Range
                      : p5Range
              }
              onChange={(e) => {
                const v = e.target.value as PlantRangeId;
                if (activePage === 2) {
                  setP2Range(v);
                  setSelectedOpsMonth(undefined);
                } else if (activePage === 3) {
                  setP3Range(v);
                  setP3Month(undefined);
                } else if (activePage === 4) {
                  setP4Range(v);
                } else {
                  setP5Range(v);
                }
              }}
              className="bg-[#18332E] text-white text-[10.5px] font-medium border border-[#2F5750] rounded-md px-2 py-1 cursor-pointer focus:outline-none focus:border-[#34D399]"
            >
              <option value="all">{t('Todos los períodos', 'All periods')}</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
            </select>
          )}

          {activeChips.length > 0 && (
            <button
              type="button"
              onClick={resetCurrentPage}
              className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white text-[10px] font-semibold px-2 py-1 rounded-md border border-white/15 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>{t('Limpiar', 'Reset')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Tips / Active Cross-Filter Strip */}
      <div className="px-4 py-2 bg-[#E6EFEC] border-b border-[#CBD5D1] flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#047857] shrink-0" aria-hidden="true" />
          {activeChips.length === 0 ? (
            <span className="text-[#41534F]">
              {activePage === 1
                ? t(
                    'Hacé clic en un sector, burbuja o fila para filtrar todo el análisis financiero.',
                    'Click a slice, bubble, or row to cross-filter the financial analysis.'
                  )
                : activePage === 2
                  ? t(
                      'Hacé clic en cualquier mes para resaltar y recalcular los indicadores.',
                      'Click any month to highlight and recalculate indicators.'
                    )
                  : activePage === 3
                    ? t(
                        'Alterná apilado/agrupado, ocultá líneas desde la leyenda o filtrá un mes.',
                        'Toggle stacked/grouped, hide lines via legend, or filter a month.'
                      )
                    : activePage === 4
                      ? t(
                          'Hacé clic en una tarjeta de sector para enfocar su rendimiento mensual.',
                          'Click any sector card to focus on its monthly performance.'
                        )
                      : activePage === 5
                        ? t(
                            'Elegí un proceso o actividad en el mosaico para comparar contra la meta del 100%.',
                            'Pick a process or activity tile to compare against the 100% target.'
                          )
                        : t(
                            'Buscá o elegí un operario anonimizado para ver su evolución mensual.',
                            'Search or pick an anonymized operator to view their monthly trend.'
                          )}
            </span>
          ) : (
            <>
              <span className="font-semibold text-[#064E3B]">
                {t('Filtros activos:', 'Active filters:')}
              </span>
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.onClear}
                  className="inline-flex items-center gap-1 bg-white border border-[#059669]/40 text-[#064E3B] px-2 py-0.5 rounded-md font-semibold cursor-pointer hover:bg-[#ECFDF5]"
                >
                  <span>{chip.label}</span>
                  <X className="w-2.5 h-2.5" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetCurrentPage}
                className="inline-flex items-center gap-1 text-[#047857] hover:text-[#064E3B] font-semibold underline cursor-pointer ml-1"
              >
                <FilterX className="w-3 h-3" aria-hidden="true" />
                <span>{t('Limpiar todo', 'Clear all')}</span>
              </button>
            </>
          )}
        </div>
        <span className="text-[#526360] font-medium tabular-nums shrink-0">
          {t(`Página ${activePage} / 6`, `Page ${activePage} / 6`)}
        </span>
      </div>

      {/* Main Page Viewport */}
      <div className="p-3.5 sm:p-4 flex flex-col gap-3.5">
        {/* === PAGE 1: FINANZAS (API SIMPLE TEMPO) === */}
        {activePage === 1 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TiKpiTile
                label={t('Total Ventas Facturadas', 'Total Invoiced Sales')}
                value={fmtMoneyMillions(p1Totals.sales, isEn)}
                meta={
                  selectedClient
                    ? t('Cliente seleccionado', 'Selected client')
                    : t('Fuente: API Simple Tempo', 'Source: Simple Tempo API')
                }
                accent="emerald"
              />
              <TiKpiTile
                label={t('Saldo Pendiente Total', 'Total Outstanding Balance')}
                value={fmtMoneyMillions(p1Totals.debt, isEn)}
                meta={t('Cuentas por cobrar activas', 'Active receivables')}
                accent="amber"
              />
              <TiKpiTile
                label={t('% Deuda sobre Ventas', '% Balance of Sales')}
                value={fmtPct(p1Totals.pct, isEn, 2)}
                meta={t(
                  `${p1FilteredClients.length} cuentas clave visibles`,
                  `${p1FilteredClients.length} key accounts shown`
                )}
                accent="slate"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <TiCard
                title={t('Top 5 Clientes por Ventas', 'Top 5 Clients by Sales')}
                subtitle={t('ARS millones', 'ARS millions')}
                className="lg:col-span-6"
                activeFilter={Boolean(selectedClient)}
                onClearFilter={() => setSelectedClient(undefined)}
              >
                <TiDonutChart
                  slices={p1TopSales}
                  centerLabel={t('Top 5', 'Top 5')}
                  centerValue={fmtMoneyMillions(
                    p1TopSales.reduce((s, x) => s + x.value * 1_000_000, 0),
                    isEn
                  )}
                  formatVal={(v) => `$${fmtNum(v, isEn, 1)}M`}
                  selectedId={selectedClient}
                  onSelect={(id) => setSelectedClient((prev) => (prev === id ? undefined : id))}
                />
              </TiCard>

              <TiCard
                title={t('Top 5 Saldo Pendiente por Cliente', 'Top 5 Pending Balance by Client')}
                subtitle={t('ARS millones', 'ARS millions')}
                className="lg:col-span-6"
                activeFilter={Boolean(selectedClient)}
                onClearFilter={() => setSelectedClient(undefined)}
              >
                <TiDonutChart
                  slices={p1TopDebt}
                  centerLabel={t('Deuda Top 5', 'Top 5 Debt')}
                  centerValue={fmtMoneyMillions(
                    p1TopDebt.reduce((s, x) => s + x.value * 1_000_000, 0),
                    isEn
                  )}
                  formatVal={(v) => `$${fmtNum(v, isEn, 1)}M`}
                  selectedId={selectedClient}
                  onSelect={(id) => setSelectedClient((prev) => (prev === id ? undefined : id))}
                />
              </TiCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <TiCard
                title={t('Matriz Ventas vs. Saldo Pendiente', 'Sales vs. Outstanding Balance')}
                subtitle={t('Tamaño = deuda', 'Size = debt')}
                className="lg:col-span-5"
                activeFilter={Boolean(selectedClient)}
                onClearFilter={() => setSelectedClient(undefined)}
              >
                <TiBubbleChart
                  data={p1FilteredClients.map((c) => ({
                    id: c.id,
                    label: isEn ? c.labelEn : c.labelEs,
                    x: c.totalSales,
                    y: c.pendingDebt,
                    pct: c.pctPending,
                  }))}
                  selectedId={selectedClient}
                  onSelect={(id) => setSelectedClient((prev) => (prev === id ? undefined : id))}
                />
              </TiCard>

              <TiCard
                title={t('Detalle de Cartera y Deuda', 'Receivables Detail Table')}
                subtitle={t('Clic en fila para filtrar', 'Click row to filter')}
                className="lg:col-span-7"
                activeFilter={Boolean(selectedClient)}
                onClearFilter={() => setSelectedClient(undefined)}
              >
                <div className="overflow-x-auto max-h-[250px] overflow-y-auto">
                  <table className="w-full text-[11px] border-collapse">
                    <thead className="sticky top-0 bg-[#E6EFEC] text-[#0F1E1C] z-10">
                      <tr>
                        <th className="text-left py-2 px-2.5 font-semibold">
                          {t('Cliente', 'Client')}
                        </th>
                        <th className="text-center py-2 px-2 font-semibold hidden sm:table-cell">
                          {t('POS', 'POS')}
                        </th>
                        <th className="text-right py-2 px-2 font-semibold">
                          <button
                            type="button"
                            onClick={() => toggleSort('pendingDebt')}
                            className="inline-flex items-center gap-1 cursor-pointer hover:text-[#047857]"
                          >
                            <span>{t('Deuda Pendiente', 'Pending Debt')}</span>
                            <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </th>
                        <th className="text-right py-2 px-2 font-semibold">
                          <button
                            type="button"
                            onClick={() => toggleSort('totalSales')}
                            className="inline-flex items-center gap-1 cursor-pointer hover:text-[#047857]"
                          >
                            <span>{t('Total Ventas', 'Total Sales')}</span>
                            <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </th>
                        <th className="text-right py-2 px-2.5 font-semibold">
                          <button
                            type="button"
                            onClick={() => toggleSort('pctPending')}
                            className="inline-flex items-center gap-1 cursor-pointer hover:text-[#047857]"
                          >
                            <span>{t('% Pend.', '% Due')}</span>
                            <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E3ECE9]">
                      {p1SortedTable.map((c) => {
                        const isSel = selectedClient === c.id;
                        return (
                          <tr
                            key={c.id}
                            onClick={() =>
                              setSelectedClient((prev) => (prev === c.id ? undefined : c.id))
                            }
                            className={`cursor-pointer transition-colors ${
                              isSel ? 'bg-[#E6F4F0]' : 'hover:bg-[#F1F7F5]'
                            }`}
                          >
                            <td className="py-1.5 px-2.5 font-semibold text-[#0F172A] whitespace-nowrap">
                              {isEn ? c.labelEn : c.labelEs}
                            </td>
                            <td className="py-1.5 px-2 text-center text-[#526360] tabular-nums hidden sm:table-cell">
                              {c.pos}
                            </td>
                            <td className="py-1.5 px-2 text-right tabular-nums text-[#0F172A] font-medium whitespace-nowrap">
                              {fmtMoneyExact(c.pendingDebt, isEn)}
                            </td>
                            <td className="py-1.5 px-2 text-right tabular-nums text-[#334155] whitespace-nowrap">
                              {fmtMoneyExact(c.totalSales, isEn)}
                            </td>
                            <td className="py-1.5 px-2.5 text-right tabular-nums font-semibold whitespace-nowrap">
                              <div className="inline-flex items-center justify-end gap-2">
                                <span
                                  aria-hidden="true"
                                  className="hidden sm:block w-12 h-1.5 rounded-full bg-[#E3ECE9] overflow-hidden"
                                >
                                  <span
                                    className="block h-full rounded-full"
                                    style={{
                                      width: `${Math.min(100, Math.max(3, c.pctPending))}%`,
                                      backgroundColor:
                                        c.pctPending >= 40
                                          ? TI.amberMid
                                          : c.pctPending >= 10
                                            ? TI.emerald
                                            : TI.slateLight,
                                    }}
                                  />
                                </span>
                                <span
                                  className={
                                    c.pctPending >= 40
                                      ? 'text-[#B45309]'
                                      : c.pctPending >= 10
                                        ? 'text-[#047857]'
                                        : 'text-[#475569]'
                                  }
                                >
                                  {fmtPct(c.pctPending, isEn, 2)}
                                </span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot className="sticky bottom-0 bg-[#0F1E1C] text-white font-bold text-[10.5px]">
                      <tr>
                        <td className="py-2 px-2.5" colSpan={2}>
                          {t('Total Cartera Filtrada', 'Filtered Portfolio Total')}
                        </td>
                        <td className="py-2 px-2 text-right tabular-nums whitespace-nowrap">
                          {fmtMoneyExact(p1Totals.debt, isEn)}
                        </td>
                        <td className="py-2 px-2 text-right tabular-nums whitespace-nowrap">
                          {fmtMoneyExact(p1Totals.sales, isEn)}
                        </td>
                        <td className="py-2 px-2.5 text-right tabular-nums whitespace-nowrap">
                          {fmtPct(p1Totals.pct, isEn, 2)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </TiCard>
            </div>
          </>
        )}

        {/* === PAGE 2: OPERACIONES Y PRODUCTIVIDAD === */}
        {activePage === 2 && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <TiKpiTile
                label={t('Prom. Diario Armado', 'Avg Daily Assembled')}
                value={fmtNum(p2Kpis.avgArm, isEn, 0)}
                meta={t('unidades / día', 'units / day')}
                accent="emerald"
              />
              <TiKpiTile
                label={t('Prom. Diario Despachado', 'Avg Daily Dispatched')}
                value={p2Kpis.hasDisp ? fmtNum(p2Kpis.avgDisp, isEn, 0) : '—'}
                meta={t('unidades / día', 'units / day')}
                accent="slate"
              />
              <TiKpiTile
                label={t('Productividad Total', 'Overall Productivity')}
                value={p2Kpis.hasProd ? fmtNum(p2Kpis.avgProd, isEn, 2) : '—'}
                meta={t('T/HH promedio', 'Units / MH avg')}
                accent="emerald"
              />
              <TiKpiTile
                label={t('Ausentismo Promedio', 'Avg Absenteeism')}
                value={p2Kpis.hasAbs ? fmtPct(p2Kpis.avgAbs, isEn, 1) : '—'}
                meta={t('dotación operativa', 'plant workforce')}
                accent="amber"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <TiCard
                title={t('Ausentismo Mensual', 'Monthly Absenteeism')}
                subtitle="%"
                activeFilter={Boolean(selectedOpsMonth)}
                onClearFilter={() => setSelectedOpsMonth(undefined)}
              >
                <TiBarChart
                  data={p2Rows
                    .filter((r) => r.absenteeism !== undefined)
                    .map((r) => ({
                      key: r.key,
                      label: isEn ? r.monthEn : r.monthEs,
                      sublabel: String(r.year),
                      value: r.absenteeism!,
                    }))}
                  color={TI.slate}
                  peakColor={TI.amber}
                  height={192}
                  refLine={p2Kpis.hasAbs ? p2Kpis.avgAbs : undefined}
                  refLabel={p2Kpis.hasAbs ? `${t('Prom.', 'Avg')} ${fmtNum(p2Kpis.avgAbs, isEn, 1)}%` : undefined}
                  showTrend
                  formatVal={(v) => `${fmtNum(v, isEn, 1)}%`}
                  formatAxis={(v) => `${Math.round(v)}%`}
                  selectedKey={selectedOpsMonth}
                  onSelect={(k) => setSelectedOpsMonth((prev) => (prev === k ? undefined : k))}
                />
              </TiCard>

              <TiCard
                title={t('Promedio Diario Armado', 'Avg Daily Assembled')}
                subtitle={t('Termotanques', 'Water heaters')}
                activeFilter={Boolean(selectedOpsMonth)}
                onClearFilter={() => setSelectedOpsMonth(undefined)}
              >
                <TiBarChart
                  data={p2Rows.map((r) => ({
                    key: r.key,
                    label: isEn ? r.monthEn : r.monthEs,
                    sublabel: String(r.year),
                    value: r.avgDailyAssembled,
                  }))}
                  color={TI.emerald}
                  peakColor={TI.emeraldDeep}
                  height={192}
                  showTrend
                  formatVal={(v) => fmtNum(v, isEn, 0)}
                  selectedKey={selectedOpsMonth}
                  onSelect={(k) => setSelectedOpsMonth((prev) => (prev === k ? undefined : k))}
                  showAllLabels={false}
                />
              </TiCard>

              <TiCard
                title={t('Promedio Diario Despachado', 'Avg Daily Dispatched')}
                subtitle={t('Termotanques', 'Water heaters')}
                activeFilter={Boolean(selectedOpsMonth)}
                onClearFilter={() => setSelectedOpsMonth(undefined)}
              >
                <TiBarChart
                  data={p2Rows
                    .filter((r) => r.avgDailyDispatched !== undefined)
                    .map((r) => ({
                      key: r.key,
                      label: isEn ? r.monthEn : r.monthEs,
                      sublabel: String(r.year),
                      value: r.avgDailyDispatched!,
                    }))}
                  color={TI.teal}
                  peakColor={TI.slateDark}
                  height={192}
                  showTrend
                  formatVal={(v) => fmtNum(v, isEn, 0)}
                  selectedKey={selectedOpsMonth}
                  onSelect={(k) => setSelectedOpsMonth((prev) => (prev === k ? undefined : k))}
                  showAllLabels={false}
                />
              </TiCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <TiCard
                title={t('Productividad Total (T/HH)', 'Total Productivity (U/MH)')}
                subtitle={t('Eficiencia global', 'Plant-wide')}
                className="lg:col-span-5"
                activeFilter={Boolean(selectedOpsMonth)}
                onClearFilter={() => setSelectedOpsMonth(undefined)}
              >
                <TiBarChart
                  data={p2Rows
                    .filter((r) => r.productivityTotal !== undefined)
                    .map((r) => ({
                      key: r.key,
                      label: isEn ? r.monthEn : r.monthEs,
                      sublabel: String(r.year),
                      value: r.productivityTotal!,
                    }))}
                  color={TI.emeraldDark}
                  peakColor={TI.emeraldDeep}
                  height={198}
                  refLine={p2Kpis.hasProd ? p2Kpis.avgProd : undefined}
                  refLabel={p2Kpis.hasProd ? `${t('Prom.', 'Avg')} ${fmtNum(p2Kpis.avgProd, isEn, 2)}` : undefined}
                  showTrend
                  formatVal={(v) => fmtNum(v, isEn, 2)}
                  formatAxis={(v) => fmtNum(v, isEn, 1)}
                  selectedKey={selectedOpsMonth}
                  onSelect={(k) => setSelectedOpsMonth((prev) => (prev === k ? undefined : k))}
                />
              </TiCard>

              <TiCard
                title={t(
                  'Volumen Mensual: Despachados vs. Armado',
                  'Monthly Volume: Dispatched vs. Assembled'
                )}
                subtitle={t('Unidades totales', 'Total units')}
                className="lg:col-span-7"
                activeFilter={Boolean(selectedOpsMonth)}
                onClearFilter={() => setSelectedOpsMonth(undefined)}
              >
                <TiMultiBarChart
                  data={p2Rows
                    .filter((r) => r.totalAssembled !== undefined && r.totalDispatched !== undefined)
                    .map((r) => ({
                      key: r.key,
                      label: isEn ? r.monthEn : r.monthEs,
                      sublabel: String(r.year),
                      values: {
                        dispatched: r.totalDispatched!,
                        assembled: r.totalAssembled!,
                      },
                    }))}
                  series={[
                    {
                      key: 'dispatched',
                      label: t('Despachados', 'Dispatched'),
                      color: TI.slateDark,
                    },
                    {
                      key: 'assembled',
                      label: t('Armados', 'Assembled'),
                      color: TI.emerald,
                    },
                  ]}
                  mode="grouped"
                  height={196}
                  formatVal={(v) => fmtNum(v, isEn, 0)}
                  selectedKey={selectedOpsMonth}
                  onSelect={(k) => setSelectedOpsMonth((prev) => (prev === k ? undefined : k))}
                />
              </TiCard>
            </div>
          </>
        )}

        {/* === PAGE 3: PRODUCCIÓN Y MIX DE LÍNEAS (REDISEÑADA) === */}
        {activePage === 3 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TiKpiTile
                label={t('Producción Total del Período', 'Total Period Production')}
                value={fmtNum(p3Kpis.total, isEn, 0)}
                meta={t('unidades fabricadas', 'units manufactured')}
                accent="emerald"
              />
              <TiKpiTile
                label={t('Mes Pico de Producción', 'Peak Production Month')}
                value={p3Kpis.peakLabel}
                meta={`${fmtNum(p3Kpis.peakVal, isEn, 0)} ${t('unidades', 'units')}`}
                accent="slate"
              />
              <TiKpiTile
                label={t('Línea con Mayor Peso', 'Leading Production Line')}
                value={p3Kpis.leadName}
                meta={`${fmtPct(p3Kpis.leadShare, isEn, 1)} ${t('del mix visible', 'of visible mix')}`}
                accent="emerald"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <TiCard
                title={t('Total Producción por Línea', 'Total Production by Line')}
                subtitle={t('Unidades por línea', 'Units by line')}
                className="lg:col-span-6"
                activeFilter={Boolean(p3Month)}
                onClearFilter={() => setP3Month(undefined)}
                headerRight={
                  <div className="inline-flex rounded-md border border-[#CBD5D1] overflow-hidden text-[9.5px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setP3Mode('stacked')}
                      className={`px-2 py-0.5 cursor-pointer transition-colors ${
                        p3Mode === 'stacked'
                          ? 'bg-[#064E3B] text-white'
                          : 'bg-white text-[#475569] hover:text-[#064E3B]'
                      }`}
                    >
                      {t('Apilado', 'Stacked')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setP3Mode('grouped')}
                      className={`px-2 py-0.5 cursor-pointer transition-colors ${
                        p3Mode === 'grouped'
                          ? 'bg-[#064E3B] text-white'
                          : 'bg-white text-[#475569] hover:text-[#064E3B]'
                      }`}
                    >
                      {t('Agrupado', 'Grouped')}
                    </button>
                  </div>
                }
              >
                <TiMultiBarChart
                  data={p3Rows.map((r) => ({
                    key: r.key,
                    label: isEn ? r.monthEn : r.monthEs,
                    sublabel: String(r.year),
                    values: {
                      standard: r.standard,
                      highCap: r.highCap,
                      special: r.special,
                    },
                  }))}
                  series={PRODUCTION_LINES.map((l) => ({
                    key: l.key,
                    label: isEn ? l.labelEn : l.labelEs,
                    color: l.color,
                  }))}
                  mode={p3Mode}
                  height={224}
                  formatVal={(v) => fmtNum(v, isEn, 0)}
                  selectedKey={p3Month}
                  onSelect={(k) => setP3Month((prev) => (prev === k ? undefined : k))}
                  hiddenKeys={p3HiddenLines}
                  onToggleSeries={toggleP3Line}
                />
              </TiCard>

              <TiCard
                title={t('Participación % del Mix Mensual', 'Monthly Mix Share (%)')}
                subtitle="100%"
                className="lg:col-span-6"
                activeFilter={Boolean(p3Month)}
                onClearFilter={() => setP3Month(undefined)}
              >
                <TiMultiBarChart
                  data={p3Rows.map((r) => ({
                    key: r.key,
                    label: isEn ? r.monthEn : r.monthEs,
                    sublabel: String(r.year),
                    values: {
                      standard: r.standard,
                      highCap: r.highCap,
                      special: r.special,
                    },
                  }))}
                  series={PRODUCTION_LINES.map((l) => ({
                    key: l.key,
                    label: isEn ? l.shortEn : l.shortEs,
                    color: l.color,
                  }))}
                  mode="percent"
                  height={224}
                  formatVal={(v) => `${fmtNum(v, isEn, 1)}%`}
                  selectedKey={p3Month}
                  onSelect={(k) => setP3Month((prev) => (prev === k ? undefined : k))}
                  hiddenKeys={p3HiddenLines}
                  onToggleSeries={toggleP3Line}
                />
              </TiCard>
            </div>
          </>
        )}

        {/* === PAGE 4: PRODUCTIVIDAD POR SECTOR (T/HH) === */}
        {activePage === 4 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {SECTOR_PRODUCTIVITY.map((sec) => {
              const vals = sec.values.filter((v) =>
                p4Range === 'all' ? true : p4Range === '2025' ? v.year === 2025 : v.year === 2026
              );
              const avg = vals.length ? vals.reduce((s, v) => s + v.value, 0) / vals.length : 0;
              const isSelected = selectedSector === sec.id;
              const isDim = Boolean(selectedSector && !isSelected);
              return (
                <div
                  key={sec.id}
                  onClick={() => setSelectedSector((prev) => (prev === sec.id ? undefined : sec.id))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSector((prev) => (prev === sec.id ? undefined : sec.id));
                    }
                  }}
                  className={`cursor-pointer transition-opacity ${isDim ? 'opacity-45 hover:opacity-80' : 'opacity-100'}`}
                >
                  <TiCard
                    title={isEn ? sec.labelEn : sec.labelEs}
                    subtitle={`${t('Prom.', 'Avg.')} ${fmtNum(avg, isEn, 2)} ${t('T/HH', 'U/MH')}`}
                    activeFilter={isSelected}
                  >
                    <TiBarChart
                      data={vals.map((v) => ({
                        key: `${sec.id}-${v.monthEs}-${v.year}`,
                        label: isEn ? v.monthEn : v.monthEs,
                        sublabel: String(v.year),
                        value: v.value,
                      }))}
                      color={sec.color}
                      peakColor={TI.emeraldDeep}
                      height={172}
                      refLine={avg}
                      refLabel={`${t('Prom.', 'Avg')} ${fmtNum(avg, isEn, 1)}`}
                      showTrend
                      formatVal={(v) => fmtNum(v, isEn, 2)}
                      formatAxis={(v) => fmtNum(v, isEn, 0)}
                      showAllLabels={false}
                    />
                  </TiCard>
                </div>
              );
            })}
          </div>
        )}

        {/* === PAGE 5: EFICIENCIA REAL POR PROCESO / ACTIVIDAD === */}
        {activePage === 5 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TiKpiTile
                label={t('Eficiencia Promedio', 'Average Efficiency')}
                value={fmtPct(p5Avg, isEn, 1)}
                meta={isEn ? activeProcess.labelEn : activeProcess.labelEs}
                accent="emerald"
              />
              <TiKpiTile
                label={t('Mejor Registro Mensual', 'Peak Monthly Efficiency')}
                value={fmtPct(p5Max, isEn, 0)}
                meta={t('máximo del período', 'period peak')}
                accent="slate"
              />
              <TiKpiTile
                label={t('Brecha vs. Meta 100%', 'Gap vs. 100% Target')}
                value={`${p5Avg >= 100 ? '+' : ''}${fmtNum(p5Avg - 100, isEn, 1)} pts`}
                meta={
                  p5Avg >= 100
                    ? t('Sobre objetivo', 'Above target')
                    : t('Oportunidad de mejora', 'Room to improve')
                }
                accent={p5Avg >= 100 ? 'emerald' : 'amber'}
              />
            </div>

            <TiCard
              title={t('Eficiencia Real Mensual (%)', 'Monthly Actual Efficiency (%)')}
              subtitle={isEn ? activeProcess.labelEn : activeProcess.labelEs}
            >
              <TiBarChart
                data={p5Values.map((v) => ({
                  key: `${v.monthEs}-${v.year}`,
                  label: isEn ? v.monthEn : v.monthEs,
                  sublabel: String(v.year),
                  value: v.value,
                }))}
                color={TI.emeraldDark}
                peakColor={TI.emeraldDeep}
                height={220}
                refLine={100}
                refLabel={t('Meta 100%', 'Target 100%')}
                showTrend
                formatVal={(v) => `${Math.round(v)}%`}
                formatAxis={(v) => `${Math.round(v)}%`}
              />
            </TiCard>

            <TiCard
              title={t('Selector de Proceso / Actividad', 'Process / Activity Selector')}
              subtitle={`${PROCESS_EFFICIENCY.length} ${t('actividades', 'activities')}`}
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {PROCESS_EFFICIENCY.map((proc) => {
                  const isSel = proc.id === selectedProcessId;
                  return (
                    <button
                      key={proc.id}
                      type="button"
                      onClick={() => setSelectedProcessId(proc.id)}
                      className={`px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                        isSel
                          ? 'bg-[#0F1E1C] border-[#0F1E1C] text-white shadow-sm'
                          : 'bg-white border-[#CBD5D1] text-[#0F172A] hover:border-[#059669] hover:bg-[#F1F8F6]'
                      }`}
                    >
                      <span
                        className={`text-[9px] font-medium ${
                          isSel ? 'text-[#6EE7B7]' : 'text-[#526360]'
                        }`}
                      >
                        {isEn ? proc.areaEn : proc.areaEs}
                      </span>
                      <span className="text-[10.5px] font-semibold leading-snug">
                        {isEn ? proc.labelEn : proc.labelEs}
                      </span>
                    </button>
                  );
                })}
              </div>
            </TiCard>
          </>
        )}

        {/* === PAGE 6: EFICIENCIA REAL POR OPERARIO === */}
        {activePage === 6 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TiKpiTile
                label={t('Eficiencia Promedio', 'Average Efficiency')}
                value={fmtPct(opAvg, isEn, 2)}
                meta={`${isEn ? activeOperator.labelEn : activeOperator.labelEs} · ${
                  isEn ? activeOperator.sectorEn : activeOperator.sectorEs
                }`}
                accent="emerald"
              />
              <TiKpiTile
                label={t('Mejor Mes Registrado', 'Best Recorded Month')}
                value={fmtPct(opBest, isEn, 2)}
                meta={t('Oct 2025 – Ene 2026', 'Oct 2025 – Jan 2026')}
                accent="slate"
              />
              <TiKpiTile
                label={t('Brecha vs. Meta 100%', 'Gap vs. 100% Target')}
                value={`${opAvg >= 100 ? '+' : ''}${fmtNum(opAvg - 100, isEn, 2)} pts`}
                meta={t('Desempeño anonimizado', 'Anonymized performance')}
                accent={opAvg >= 95 ? 'emerald' : 'amber'}
              />
            </div>

            <TiCard
              title={t('Eficiencia Real por Operario (%)', 'Actual Efficiency by Operator (%)')}
              subtitle={isEn ? activeOperator.labelEn : activeOperator.labelEs}
            >
              <TiBarChart
                data={activeOperator.values.map((v) => ({
                  key: `${v.monthEs}-${v.year}`,
                  label: isEn ? v.monthEn : v.monthEs,
                  sublabel: String(v.year),
                  value: v.value,
                }))}
                color={TI.teal}
                peakColor={TI.emeraldDeep}
                height={220}
                refLine={100}
                refLabel={t('Meta 100%', 'Target 100%')}
                showTrend
                formatVal={(v) => fmtPct(v, isEn, 2)}
                formatAxis={(v) => `${Math.round(v)}%`}
              />
            </TiCard>

            <TiCard
              title={t('Selector de Operario (Anonimizado)', 'Operator Selector (Anonymized)')}
              subtitle={`${filteredOperators.length} / ${OPERATOR_EFFICIENCY.length}`}
              headerRight={
                <div className="relative">
                  <Search
                    className="w-3 h-3 text-[#64748B] absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={opQuery}
                    onChange={(e) => setOpQuery(e.target.value)}
                    placeholder={t('Buscar operario o sector...', 'Search operator or sector...')}
                    className="pl-6 pr-2 py-1 text-[10.5px] rounded-md border border-[#CBD5D1] bg-white text-[#0F172A] placeholder:text-[#7B8E89] focus:outline-none focus:border-[#059669] w-44"
                  />
                </div>
              }
            >
              {filteredOperators.length === 0 ? (
                <div className="py-4 text-center text-xs text-[#526360]">
                  {t('Sin resultados para la búsqueda.', 'No operators match your search.')}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                  {filteredOperators.map((op) => {
                    const isSel = op.id === selectedOperatorId;
                    return (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => setSelectedOperatorId(op.id)}
                        className={`px-2.5 py-2 rounded-lg border text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                          isSel
                            ? 'bg-[#0F1E1C] border-[#0F1E1C] text-white shadow-sm'
                            : 'bg-white border-[#CBD5D1] text-[#0F172A] hover:border-[#059669] hover:bg-[#F1F8F6]'
                        }`}
                      >
                        <span
                          className={`text-[9px] font-medium ${
                            isSel ? 'text-[#6EE7B7]' : 'text-[#526360]'
                          }`}
                        >
                          {isEn ? op.sectorEn : op.sectorEs}
                        </span>
                        <span className="text-[11px] font-semibold">
                          {isEn ? op.labelEn : op.labelEs}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </TiCard>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {renderPageTabs()}
        <button
          type="button"
          onClick={() => setFullscreen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBD5D1] bg-white text-[#0F1E1C] text-xs font-semibold hover:border-[#059669] hover:text-[#047857] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t('Pantalla completa', 'Fullscreen')}</span>
        </button>
      </div>

      {/* Main Preview Frame */}
      <div ref={previewRef} className="preview-light-frame scroll-mt-20">
        {renderReportBody(false)}
      </div>

      {/* Explanation Block (matching other interactive projects) */}
      <div className="mt-2 border-t border-slate-900/10 dark:border-white/10 pt-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
            <h4 className="font-headline font-bold text-base text-on-surface dark:text-white">
              {t(
                'TermoInd S.A. · Tablero Financiero y Productivo (6 páginas)',
                'TermoInd S.A. · Financial & Plant Dashboard (6 pages)'
              )}
            </h4>
          </div>
          <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
            {t(
              'Power BI · Excel · API Simple Tempo · DAX',
              'Power BI · Excel · Simple Tempo API · DAX'
            )}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {TERMO_PAGE_META.map((pg) => {
            const isCurrent = activePage === pg.id;
            return (
              <article
                key={pg.id}
                className={`p-4 flex flex-col justify-between gap-2.5 transition-colors ${
                  isCurrent
                    ? 'rounded-xl border border-primary/50 dark:border-sky-300/45 bg-white/85 dark:bg-sky-400/15 shadow-sm'
                    : 'glass-subcard'
                }`}
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-label text-xs font-semibold text-primary dark:text-sky-300">
                      {isEn ? pg.titleEn : pg.titleEs}
                    </h5>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePage(pg.id);
                        previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                      }}
                      className="font-label text-[11px] text-primary dark:text-sky-300 hover:underline cursor-pointer shrink-0"
                    >
                      {t('Ver vista', 'Open view')}
                    </button>
                  </div>
                  <p className="text-xs text-on-surface-variant dark:text-slate-300 leading-relaxed">
                    {isEn ? pg.descEn : pg.descEs}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-900/10 dark:border-white/10 font-label text-[11px] text-on-surface-variant dark:text-slate-400">
                  <span>{isEn ? pg.sourceEn : pg.sourceEs}</span>
                  <span className="tabular-nums">{isEn ? pg.metricEn : pg.metricEs}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Modal */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('Vista completa TermoInd S.A.', 'TermoInd S.A. fullscreen view')}
          onClick={() => setFullscreen(false)}
          className="fixed inset-0 z-50 bg-[#071412]/85 backdrop-blur-md p-3 sm:p-6 flex flex-col items-center justify-center gap-2.5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1380px] flex flex-col gap-2 max-h-[95vh]"
          >
            <div className="bg-white/95 backdrop-blur rounded-xl px-3 py-2 border border-[#CBD5D1] shadow-md flex flex-wrap items-center justify-between gap-2 text-[#0F172A]">
              {renderPageTabs()}
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#CBD5D1] bg-white text-xs font-semibold hover:border-[#059669] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('Cerrar', 'Close')}</span>
              </button>
            </div>
            <div className="text-[#0F172A]">{renderReportBody(true)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
