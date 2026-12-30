import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_TOPICS_EN, CONTACT_TOPICS_ES } from '../i18n/portfolioEn';

export function ContactSection() {
  const { isEn, t } = useLanguage();
  const topics = isEn ? CONTACT_TOPICS_EN : CONTACT_TOPICS_ES;
  const [nombre, setNombre] = useState('');
  const [temaIdx, setTemaIdx] = useState(0);
  const [mensaje, setMensaje] = useState('');
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const tema = topics[temaIdx] ?? topics[0];

  const composedMessage = useMemo(() => {
    if (isEn) {
      const parts = ['Hi Yasmin,'];
      if (nombre.trim()) parts.push(`this is ${nombre.trim()}.`);
      if (tema.trim()) parts.push(`I am reaching out about: ${tema.trim()}.`);
      if (mensaje.trim()) parts.push(mensaje.trim());
      return parts.join(' ');
    }
    const parts = ['Hola Yasmin,'];
    if (nombre.trim()) parts.push(`soy ${nombre.trim()}.`);
    if (tema.trim()) parts.push(`Te escribo por: ${tema.trim()}.`);
    if (mensaje.trim()) parts.push(mensaje.trim());
    return parts.join(' ');
  }, [isEn, nombre, tema, mensaje]);

  const whatsappUrl = useMemo(() => {
    return `https://api.whatsapp.com/send/?phone=${CONTACT_INFO.whatsappNumber}&text=${encodeURIComponent(
      composedMessage
    )}&type=phone_number&app_absent=0`;
  }, [composedMessage]);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
    } catch {
      // Clipboard fallback silently handled
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      // Clipboard fallback silently handled
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <section
      id="contacto"
      className="border-b border-slate-900/8 dark:border-white/8"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-900/10 dark:border-white/10 mb-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
              {t('Contacto', 'Contact')}
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface dark:text-white tracking-tight text-balance">
              {t('Disponible para nuevas oportunidades', 'Available for new opportunities')}
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant dark:text-slate-300 max-w-md">
            {t(
              'Roles de Analista de Datos, BI y proyectos de modelado o automatización.',
              'Data Analyst and BI roles, plus modeling or automation projects.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Direct Channels */}
          <div className="lg:col-span-5 glass-panel p-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="font-label text-xs font-medium text-primary dark:text-sky-300 tracking-wider">
                {t('Canales de contacto', 'Direct channels')}
              </span>
              <div className="flex flex-col divide-y divide-slate-900/10 dark:divide-white/10 border-t border-b border-slate-900/10 dark:border-white/10">
                <div className="py-4 flex items-center justify-between gap-3 px-2">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-center gap-3 min-w-0 hover:opacity-80 transition-opacity"
                  >
                    <Mail className="w-5 h-5 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                        {t('Correo electrónico', 'Email address')}
                      </span>
                      <span className="text-sm font-semibold text-on-surface dark:text-slate-100 truncate">
                        {CONTACT_INFO.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t('Copiar correo electrónico', 'Copy email address')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg glass-inset text-xs font-label text-primary dark:text-sky-300 hover:border-primary dark:hover:border-sky-300/60 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
                        <span>{t('Copiado', 'Copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('Copiar', 'Copy')}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 hover:bg-white/45 dark:hover:bg-white/5 px-2 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Briefcase className="w-5 h-5 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                        LinkedIn
                      </span>
                      <span className="text-sm font-semibold text-on-surface dark:text-slate-100 truncate">
                        {CONTACT_INFO.linkedinDisplay}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={CONTACT_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 hover:bg-white/45 dark:hover:bg-white/5 px-2 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MessageCircle className="w-5 h-5 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                        {t('WhatsApp directo', 'Direct WhatsApp')}
                      </span>
                      <span className="text-sm font-semibold text-on-surface dark:text-slate-100 truncate tabular-nums">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="glass-subcard p-4 flex items-center justify-between gap-3">
              <span className="font-label text-xs text-on-surface-variant dark:text-slate-400">
                {t('Ubicación', 'Location')}
              </span>
              <span className="text-sm font-medium text-on-surface dark:text-slate-100">
                {CONTACT_INFO.location}
              </span>
            </div>
          </div>

          {/* Interactive WhatsApp Message Builder */}
          <div className="lg:col-span-7 glass-panel p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-dashed border-slate-900/15 dark:border-white/15">
              <div className="flex items-center gap-2.5">
                <Send className="w-5 h-5 text-primary dark:text-sky-300 shrink-0" aria-hidden="true" />
                <h3 className="font-headline font-bold text-lg text-on-surface dark:text-white">
                  {t('Enviar mensaje rápido por WhatsApp', 'Send a quick WhatsApp message')}
                </h3>
              </div>
              <span className="font-label text-xs text-emerald-700 dark:text-emerald-300">
                {t('Respuesta directa', 'Direct reply')}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="wa-nombre"
                    className="font-label text-xs text-on-surface-variant dark:text-slate-300"
                  >
                    {t('Nombre y empresa', 'Name & company')}
                  </label>
                  <input
                    id="wa-nombre"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder={t('Ej: Laura · Equipo de Datos', 'e.g. Laura · Data Team')}
                    className="glass-inset rounded-lg px-3.5 py-2.5 text-sm text-on-surface dark:text-slate-100 placeholder:text-on-surface-variant/70 dark:placeholder:text-slate-500 focus:border-primary dark:focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 dark:focus-visible:ring-sky-400/30"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="wa-tema"
                    className="font-label text-xs text-on-surface-variant dark:text-slate-300"
                  >
                    {t('Motivo de contacto', 'Reason for reaching out')}
                  </label>
                  <select
                    id="wa-tema"
                    value={temaIdx}
                    onChange={(e) => setTemaIdx(Number(e.target.value))}
                    className="glass-inset rounded-lg px-3.5 py-2.5 text-sm text-on-surface dark:text-slate-100 dark:bg-slate-900/80 focus:border-primary dark:focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 dark:focus-visible:ring-sky-400/30"
                  >
                    {topics.map((topic, idx) => (
                      <option
                        key={topic}
                        value={idx}
                        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      >
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="wa-mensaje"
                  className="font-label text-xs text-on-surface-variant dark:text-slate-300"
                >
                  {t('Mensaje', 'Message')}
                </label>
                <textarea
                  id="wa-mensaje"
                  rows={3}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder={t(
                    'Describa brevemente la búsqueda, el equipo o el desafío de datos...',
                    'Briefly describe the role, team, or data challenge...'
                  )}
                  className="glass-inset rounded-lg px-3.5 py-2.5 text-sm text-on-surface dark:text-slate-100 placeholder:text-on-surface-variant/70 dark:placeholder:text-slate-500 focus:border-primary dark:focus:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 dark:focus-visible:ring-sky-400/30 resize-y"
                />
              </div>

              <div className="glass-inset rounded-lg p-3">
                <span className="font-label text-xs text-on-surface-variant dark:text-slate-400 block mb-1">
                  {t('Vista previa del mensaje', 'Message preview')}
                </span>
                <p className="text-xs sm:text-sm text-on-surface dark:text-slate-100 leading-relaxed">
                  {composedMessage}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="glass-subcard inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-on-surface dark:text-slate-100 hover:border-primary dark:hover:border-sky-300/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
                      <span>{t('Mensaje copiado', 'Message copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{t('Copiar mensaje', 'Copy message')}</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary dark:bg-sky-500 text-on-primary dark:text-slate-950 rounded-lg border border-primary dark:border-sky-400 hover:bg-primary-container dark:hover:bg-sky-400 text-sm font-semibold transition-colors whitespace-nowrap shadow-[0_8px_20px_-8px_rgba(0,53,95,0.45)]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t('Abrir chat en WhatsApp', 'Open WhatsApp chat')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
