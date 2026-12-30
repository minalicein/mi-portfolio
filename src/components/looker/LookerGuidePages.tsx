import { ArrowUpRight } from 'lucide-react';
import { GUIDE_BLOCKS } from '../../data/lookerData';
import { LOOKER_COLORS } from './LookerCharts';

export function LookerGuidePage({
  page,
  onJumpToPage,
}: {
  page: 10 | 11 | 12;
  onJumpToPage: (target: number) => void;
}) {
  const block = GUIDE_BLOCKS[page];

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl border border-[#CBD6E2] bg-gradient-to-b from-white to-[#F6F9FC] px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.05),0_10px_24px_-14px_rgba(12,30,54,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]">
        <div className="min-w-0">
          <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">{block.header}</h4>
          <p className="text-[11px] text-[#526071] leading-snug mt-0.5">{block.sub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[10.5px] font-medium text-[#0F172A] shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: LOOKER_COLORS.charcoal }} />
            Principal / Base
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: LOOKER_COLORS.ochre }} />
            Destacado / Pico
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: LOOKER_COLORS.terracotta }} />
            Alerta / Crítico
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: LOOKER_COLORS.forest }} />
            Óptimo / En rango
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
        {block.cards.map((card) => (
          <article
            key={card.title}
            className="rounded-xl border border-[#CBD6E2] bg-gradient-to-b from-white via-white to-[#F7FAFC] p-4 flex flex-col justify-between gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.05),0_10px_24px_-14px_rgba(12,30,54,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-[#526071]">
                    {card.pageTag}
                  </span>
                  <h5 className="text-sm font-bold text-[#0F172A] leading-tight mt-0.5">
                    {card.title}
                  </h5>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToPage(card.targetPage)}
                  className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#123052] bg-[#E8EEF5] hover:bg-[#D5E0EC] px-2 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Abrir</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>

              <p className="text-[11px] text-[#334155] leading-relaxed">{card.intro}</p>

              <div className="pt-2 border-t border-[#E2E8F0]">
                <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Indicadores clave (KPIs)
                </span>
                <ul className="space-y-0.5 text-[10.5px] text-[#334155] list-disc pl-3.5">
                  {card.kpis.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[#E2E8F0]">
                <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                  Lectura de gráficos y tablas
                </span>
                <div className="flex flex-col gap-1.5">
                  {card.charts.map((ch) => (
                    <div key={ch.name} className="text-[10.5px] leading-snug">
                      <span className="font-bold text-[#0F172A]">{ch.name}: </span>
                      <span className="text-[#475569]">{ch.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-[#F1F5F9] border border-[#CBD5E1] px-3 py-2 text-[10.5px] leading-snug text-[#334155]">
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#123052] mb-0.5">
                Cómo accionarlo
              </span>
              {card.actionTip}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
