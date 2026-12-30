import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { DashboardAsset } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';

interface ImageLightboxProps {
  asset: DashboardAsset | null;
  onClose: () => void;
}

export function ImageLightbox({ asset, onClose }: ImageLightboxProps) {
  const { t } = useLanguage();
  useEffect(() => {
    if (!asset) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [asset, onClose]);

  if (!asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[90vh] flex flex-col glass-panel overflow-hidden panel-reveal"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-900/10 dark:border-white/10 glass-header">
          <div className="min-w-0">
            <h3 className="font-headline font-bold text-base text-on-surface dark:text-white truncate">
              {asset.title}
            </h3>
            <p className="text-xs text-on-surface-variant dark:text-slate-300 truncate">
              {asset.caption}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('Cerrar vista ampliada', 'Close expanded view')}
            className="glass-subcard inline-flex items-center justify-center w-9 h-9 text-on-surface dark:text-slate-100 hover:border-primary dark:hover:border-sky-300/60 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-auto p-3 sm:p-5 bg-white/40 dark:bg-slate-950/40 flex items-center justify-center">
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[74vh] w-auto h-auto rounded-lg border border-white/70 dark:border-white/15 shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
