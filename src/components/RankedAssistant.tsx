import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  formatCOP,
  PROMOTION_PACKAGE,
  STORE_CONFIG,
  type DiamondPackage,
} from '../data/store';
import { buildWhatsAppUrl } from '../lib/whatsapp';

interface RankedAssistantProps {
  onOpenCheckout: (pkg: DiamondPackage) => void;
}

export function RankedAssistant({ onOpenCheckout }: RankedAssistantProps) {
  const [open, setOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  function handleClose() {
    setOpen(false);
    window.setTimeout(() => {
      triggerRef.current?.focus();
    }, 0);
  }

  return (
    <>
      {/* Left-aligned WhatsApp direct button (never overlaps assistant) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp de RANKED"
        className="fixed bottom-5 left-5 z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-500/30 bg-[#111114]/95 px-4 py-2.5 text-xs font-semibold text-zinc-100 shadow-lg backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
      >
        <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Right-aligned RankedAssistant widget */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
        {open ? (
          <div
            role="dialog"
            aria-label="Asistente de compra RANKED"
            className="w-[calc(100vw-2.5rem)] max-w-xs overflow-hidden rounded-xl border border-white/12 bg-[#111114] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 overflow-hidden rounded-lg border border-white/15 bg-zinc-900">
                  {!avatarFailed ? (
                    <img
                      src={STORE_CONFIG.assistantAvatar}
                      alt="Avatar del asistente RANKED"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-rose-400">
                      <Sparkles className="h-4 w-4" />
                    </div>
                  )}
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    Asistente RANKED
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Guía rápida de recargas
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar asistente"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-rose-500 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 p-4 text-xs text-zinc-300">
              <div className="rounded-lg border border-rose-500/25 bg-rose-600/10 p-3">
                <p className="font-medium text-rose-300">Promoción primera recarga</p>
                <p className="mt-1 font-display text-sm font-bold text-white tabular-nums">
                  {PROMOTION_PACKAGE.label} · {formatCOP(PROMOTION_PACKAGE.price)}
                </p>
              </div>

              {showGuide ? (
                <div className="space-y-1.5 rounded-lg border border-white/8 bg-[#0b0b0e] p-3 leading-relaxed text-zinc-300">
                  <p className="font-semibold text-zinc-100">Guía en 3 pasos:</p>
                  <p>1. Elige tu paquete e ingresa tu ID numérico.</p>
                  <p>2. Envía el pedido prellenado a WhatsApp.</p>
                  <p>3. Paga por Nequi o PayPal al confirmar en el chat.</p>
                </div>
              ) : null}

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenCheckout(PROMOTION_PACKAGE);
                  }}
                  className="inline-flex min-h-10 w-full items-center justify-between rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-500 cursor-pointer"
                >
                  <span>Comprar diamantes</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowGuide((prev) => !prev)}
                  className="inline-flex min-h-10 w-full items-center justify-between rounded-lg border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                >
                  <span>{showGuide ? 'Ocultar guía' : 'Guía de compra'}</span>
                  <BookOpen className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 w-full items-center justify-between rounded-lg border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-white"
                >
                  <span>WhatsApp directo</span>
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ) : null}

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Abrir asistente de recargas RANKED"
          className="group relative flex h-13 w-13 items-center justify-center overflow-hidden rounded-full border border-rose-500/50 bg-[#111114] shadow-[0_8px_28px_rgba(0,0,0,0.65)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 cursor-pointer"
        >
          {!avatarFailed ? (
            <img
              src={STORE_CONFIG.assistantAvatar}
              alt="Asistente RANKED"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Sparkles className="h-5 w-5 text-rose-400" aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}
