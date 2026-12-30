import { useState } from 'react';
import { BarChart3, Maximize2 } from 'lucide-react';
import type { DashboardAsset } from '../data/portfolioData';

interface DashboardImageProps {
  asset: DashboardAsset;
  onExpand: (asset: DashboardAsset) => void;
}

export function DashboardImage({ asset, onExpand }: DashboardImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="border border-outline-variant/80 bg-surface-container-low rounded-lg p-2 sm:p-3">
      <div className="relative group overflow-hidden rounded-md border border-outline-variant/70 bg-surface-container-lowest">
        {!failed ? (
          <>
            <img
              src={asset.src}
              alt={asset.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setFailed(true)}
              className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.008]"
            />
            <button
              type="button"
              onClick={() => onExpand(asset)}
              aria-label={`Ampliar captura: ${asset.title}`}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-on-surface/80 text-white text-xs font-label backdrop-blur-sm opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 hover:bg-primary cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="whitespace-nowrap">Ampliar vista</span>
            </button>
          </>
        ) : (
          <div className="p-6 sm:p-10 bg-gradient-to-br from-surface-container-low via-surface-container-lowest to-secondary-container/40 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-headline font-bold text-base text-on-surface">{asset.title}</p>
                  <p className="text-sm text-on-surface-variant">{asset.caption}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {asset.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-surface-container-lowest border border-outline-variant/60 rounded-md p-3"
                >
                  <span className="block font-label text-xs text-on-surface-variant">
                    {m.label}
                  </span>
                  <span className="block font-headline font-bold text-lg text-primary tabular-nums mt-0.5">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-24 flex items-end gap-2 pt-2 border-t border-outline-variant/50">
              {[42, 68, 54, 86, 62, 92, 74, 58, 80, 66].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-primary/20"
                  style={{ height: `${h}%` }}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs text-on-surface-variant">{asset.caption}</p>
        {!failed && (
          <button
            type="button"
            onClick={() => onExpand(asset)}
            className="text-xs font-label text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver en pantalla completa
          </button>
        )}
      </div>
    </div>
  );
}
