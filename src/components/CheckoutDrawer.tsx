import { useEffect, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, X } from 'lucide-react';
import {
  CATALOG_PACKAGES,
  formatCOP,
  PAYMENT_METHODS,
  type DiamondPackage,
  type PaymentMethod,
} from '../data/store';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  normalizePlayerId,
  validateOrderInput,
} from '../lib/whatsapp';

interface CheckoutDrawerProps {
  open: boolean;
  selectedPackage: DiamondPackage;
  onSelectPackage: (pkg: DiamondPackage) => void;
  onClose: () => void;
}

export function CheckoutDrawer({
  open,
  selectedPackage,
  onSelectPackage,
  onClose,
}: CheckoutDrawerProps) {
  const [playerName, setPlayerName] = useState('');
  const [playerId, setPlayerId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Nequi');
  const [copied, setCopied] = useState(false);
  const [touched, setTouched] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const validation = validateOrderInput({ playerName, playerId });
  const total = selectedPackage.price * quantity;
  const message = buildWhatsAppMessage({
    playerName,
    playerId,
    pkg: selectedPackage,
    quantity,
    paymentMethod,
  });
  const whatsappUrl = buildWhatsAppUrl(message);

  async function handleCopyMessage() {
    setTouched(true);
    let success = false;
    try {
      await navigator.clipboard.writeText(message);
      success = true;
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = message;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    setCopied(success);
    if (success) {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-drawer-title"
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#0d0d10] text-zinc-100 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-rose-400">
              Pedido manual por WhatsApp
            </p>
            <h2
              id="checkout-drawer-title"
              className="font-display text-xl font-bold text-white"
            >
              Confirmar recarga
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de pedido"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-rose-500 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Package selector */}
          <div>
            <label
              htmlFor="checkout-package"
              className="block text-xs font-medium text-zinc-300"
            >
              Paquete seleccionado
            </label>
            <select
              id="checkout-package"
              value={selectedPackage.id}
              onChange={(event) => {
                const next = CATALOG_PACKAGES.find(
                  (item) => item.id === event.target.value
                );
                if (next) onSelectPackage(next);
              }}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-white/15 bg-[#141418] px-3.5 text-sm text-zinc-100 focus-visible:outline-2 focus-visible:outline-rose-500"
            >
              {CATALOG_PACKAGES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label} — {formatCOP(item.price)}
                </option>
              ))}
            </select>
          </div>

          {/* Player Name & ID */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="player-name"
                className="block text-xs font-medium text-zinc-300"
              >
                Nombre o apodo
              </label>
              <input
                ref={nameInputRef}
                id="player-name"
                type="text"
                maxLength={40}
                value={playerName}
                onChange={(event) => setPlayerName(event.target.value)}
                onBlur={() => setTouched(true)}
                placeholder="Ej. ShadowCO"
                className="mt-1.5 min-h-11 w-full rounded-lg border border-white/15 bg-[#141418] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus-visible:outline-2 focus-visible:outline-rose-500"
              />
              {touched && validation.nameError ? (
                <p className="mt-1.5 text-xs text-rose-400">
                  {validation.nameError}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="player-id"
                className="block text-xs font-medium text-zinc-300"
              >
                ID de jugador (Free Fire)
              </label>
              <input
                id="player-id"
                type="text"
                inputMode="numeric"
                maxLength={13}
                value={playerId}
                onChange={(event) =>
                  setPlayerId(normalizePlayerId(event.target.value).slice(0, 13))
                }
                onBlur={() => setTouched(true)}
                placeholder="Ej. 2489103456"
                className="mt-1.5 min-h-11 w-full rounded-lg border border-white/15 bg-[#141418] px-3.5 text-sm text-zinc-100 tabular-nums placeholder:text-zinc-500 focus-visible:outline-2 focus-visible:outline-rose-500"
              />
              {touched && validation.idError ? (
                <p className="mt-1.5 text-xs text-rose-400">
                  {validation.idError}
                </p>
              ) : null}
            </div>
          </div>

          {/* Quantity & Payment Method */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Cantidad
              </span>
              <div className="mt-1.5 inline-flex min-h-11 w-full items-center justify-between rounded-lg border border-white/15 bg-[#141418] px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-display text-sm font-bold text-white tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Aumentar cantidad"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Método preferido
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border border-white/15 bg-[#141418] p-1">
                {PAYMENT_METHODS.map((method) => {
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`min-h-9 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-rose-600 text-white'
                          : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      {method.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live WhatsApp Message Preview */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">
                Vista previa del mensaje
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-white/10 bg-[#08080a] p-4 font-mono text-xs leading-relaxed text-zinc-300">
              {message}
            </pre>
          </div>
        </div>

        {/* Sticky footer total & WhatsApp CTA */}
        <div className="border-t border-white/10 bg-[#111114] px-6 py-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400">Total estimado</span>
            <span className="font-display text-xl font-bold text-white tabular-nums">
              {formatCOP(total)}
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => {
              setTouched(true);
              if (!validation.valid) {
                event.preventDefault();
                nameInputRef.current?.focus();
              }
            }}
            className={`mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
              validation.valid
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'bg-rose-600 text-white hover:bg-rose-500'
            }`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {validation.valid
                ? 'Enviar pedido por WhatsApp'
                : 'Completa tu nombre e ID para enviar'}
            </span>
          </a>
        </div>
      </aside>
    </div>
  );
}
