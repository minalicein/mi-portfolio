import { useState } from 'react';
import { BookOpen, FileText, Play, Upload, X } from 'lucide-react';
import { CRITERIO_SAMPLES } from '../../data/criterioData';

export function CriterioGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Guía de uso de Criterio"
      className="fixed inset-0 z-50 bg-[#05080D]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0F1622] text-slate-200 shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <BookOpen className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
            <h3 className="font-semibold text-sm">Guía de uso de Criterio</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4 text-xs leading-relaxed">
          <p className="text-slate-300">
            <strong className="text-white">Criterio</strong> es una app de auditoría de datos que
            revisa un CSV antes de que lo uses para sacar métricas o armar un tablero, y te dice qué
            está roto, qué es dudoso y cómo limpiarlo.
          </p>

          <div className="rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/10 p-3.5">
            <div className="font-label text-[10px] uppercase tracking-wider text-[#60A5FA] mb-1">
              En una frase
            </div>
            <p className="text-slate-100">
              Es un filtro de control de calidad entre el archivo crudo y tu análisis: evita que un
              error de formato, un duplicado o un pedido mayorista te arruinen un KPI.
            </p>
          </div>

          <div>
            <div className="font-semibold text-white mb-2.5">Cómo funciona en 4 pasos</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  n: '01. Subes el archivo',
                  t: 'Le das un CSV y el sistema mira su estructura básica (filas, columnas, vacíos, formatos y repeticiones) para no depender de adivinar a ojo.',
                },
                {
                  n: '02. Analiza y separa problemas',
                  t: 'Audita cada columna agrupando por tipo y gravedad, diferenciando fechas mezcladas, monedas sin formato, duplicados o picos reales.',
                },
                {
                  n: '03. Te muestra el tablero',
                  t: 'Puntaje de salud general, contadores rápidos (críticos, revisión humana, advertencias) y filtros para ir directo al problema.',
                },
                {
                  n: '04. Te da la salida para actuar',
                  t: 'Cada tarjeta explica la evidencia, el riesgo de negocio, SQL/Pandas listo para copiar, plan Markdown y diagnóstico JSON estricto.',
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="font-semibold text-[#60A5FA] mb-1">{step.n}</div>
                  <p className="text-slate-400 text-[11px]">{step.t}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
            <div className="font-semibold text-white mb-2">Los 3 niveles de duplicación</div>
            <div className="flex flex-col gap-1.5 text-[11px]">
              <div className="flex flex-wrap gap-2">
                <span className="font-label text-[#E7AE4B] w-28 shrink-0">exact_row</span>
                <span className="text-slate-400">
                  Filas 100% idénticas en todas sus columnas, incluidos espacios y mayúsculas.
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="font-label text-[#E7AE4B] w-28 shrink-0">key_duplicate</span>
                <span className="text-slate-400">
                  Mismo ID principal (ej. order_id) con diferencias en otros campos o re-exportación.
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="font-label text-[#E7AE4B] w-28 shrink-0">soft_duplicate</span>
                <span className="text-slate-400">
                  Distinto ID pero similitud normalizada en cliente, correo, monto o fecha.
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
              <div className="font-semibold text-white mb-1">Severidad y salud</div>
              <p className="text-slate-400">
                <span className="text-[#F06461]">Crítica</span>: rompe cargas o duplica ingresos.{' '}
                <span className="text-[#E7AE4B]">Advertencia</span>: ambigüedad o extremos a validar.{' '}
                <span className="text-[#60A5FA]">Info</span>: mejoras de formato. Score: Alta ≥80 ·
                Media 55–79 · Baja &lt;55.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
              <div className="font-semibold text-white mb-1">Revisión humana y rigor</div>
              <p className="text-slate-400">
                Se activa ante ambigüedad (confianza &lt;70%), compras mayoristas extremas o
                decisiones contables, siempre explicando el motivo.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end px-5 py-3 border-t border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}

export function CriterioNewAuditModal({
  onClose,
  onRunDemo,
}: {
  onClose: () => void;
  onRunDemo: () => void;
}) {
  const [selectedSample, setSelectedSample] = useState(CRITERIO_SAMPLES[0]);
  const [fileName, setFileName] = useState(CRITERIO_SAMPLES[0].fileName);
  const [delimiter, setDelimiter] = useState('auto');
  const [objective, setObjective] = useState(CRITERIO_SAMPLES[0].objective);
  const [csvText, setCsvText] = useState(CRITERIO_SAMPLES[0].csv);

  const loadSample = (id: string) => {
    const found = CRITERIO_SAMPLES.find((s) => s.id === id);
    if (!found) return;
    setSelectedSample(found);
    setFileName(found.fileName);
    setObjective(found.objective);
    setCsvText(found.csv);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Nueva auditoría de dataset"
      className="fixed inset-0 z-50 bg-[#05080D]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0E1521] text-slate-200 shadow-[0_28px_80px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h3 className="font-semibold text-base text-white">Nueva auditoría de dataset</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Subí un archivo CSV o pegá una tabla. Generamos un perfil determinístico completo y un
              diagnóstico JSON trazable.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-[1.2fr_0.95fr] gap-4">
          {/* Left: Ingesta */}
          <div className="rounded-xl border border-white/10 bg-[#0B1017]/80 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                Arrastrá un CSV, TSV o pegá la tabla abajo
              </span>
              <span className="px-2 py-1 rounded-md border border-white/15 text-[10.5px] text-slate-300">
                Elegir archivo
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr] gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="text-[10.5px] text-slate-400">Nombre del archivo</span>
                <input
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="rounded-lg border border-white/12 bg-[#131B28] px-3 py-1.5 text-xs text-white focus:border-[#2563EB] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[10.5px] text-slate-400">Delimitador</span>
                <select
                  value={delimiter}
                  onChange={(e) => setDelimiter(e.target.value)}
                  className="rounded-lg border border-white/12 bg-[#131B28] px-2.5 py-1.5 text-xs text-white focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="auto">Auto-detectar</option>
                  <option value=",">Coma (,)</option>
                  <option value=";">Punto y coma (;)</option>
                  <option value="\t">Tabulación</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-[10.5px] text-slate-400">Objetivo de negocio (opcional)</span>
              <input
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                placeholder="Ej. ingresos, cohortes, retención y revenue neto"
                className="rounded-lg border border-white/12 bg-[#131B28] px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:outline-none"
              />
            </label>

            <textarea
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              rows={6}
              className="rounded-lg border border-white/12 bg-[#090D14] p-3 font-label text-[10.5px] text-slate-300 leading-relaxed focus:border-[#2563EB] focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="font-label text-[10px] text-slate-400 tabular-nums">
                {selectedSample.rows} filas · {selectedSample.cols} columnas · del. ,
              </span>
              <button
                type="button"
                onClick={onRunDemo}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Ejecutar auditoría
              </button>
            </div>
          </div>

          {/* Right: Pre-audit deterministic profile + Samples */}
          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-white/10 bg-[#0B1017]/80 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">Perfil previo determinístico</span>
                <span className="font-label text-[10px] text-slate-400">Archivo completo</span>
              </div>
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-white/10">
                <div>
                  <div className="text-[10px] text-slate-400">Filas detectadas</div>
                  <div className="font-headline font-bold text-lg text-white tabular-nums">
                    {selectedSample.rows}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Columnas</div>
                  <div className="font-headline font-bold text-lg text-white tabular-nums">
                    {selectedSample.cols}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Duplicados (E · C · S)</div>
                  <div className="font-label text-sm font-semibold text-[#E7AE4B] tabular-nums">
                    {selectedSample.dups}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Filas desfasadas</div>
                  <div className="font-headline font-bold text-lg text-[#F06461] tabular-nums">
                    {selectedSample.ragged}
                  </div>
                </div>
              </div>
              <div className="text-[10.5px] text-slate-400 flex flex-col gap-1.5">
                <div className="font-medium text-slate-300">Casos de prueba listos</div>
                {CRITERIO_SAMPLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => loadSample(s.id)}
                    className={`text-left rounded-lg border p-2.5 transition-colors cursor-pointer ${
                      selectedSample.id === s.id
                        ? 'border-[#2563EB]/60 bg-[#2563EB]/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-white text-[11px]">
                      <FileText className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                      {s.title}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
