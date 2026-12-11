import { useState } from 'react';
import { ArrowRight, Gem, MessageCircle } from 'lucide-react';
import {
  formatCOP,
  PROMOTION_PACKAGE,
  STORE_CONFIG,
  type DiamondPackage,
} from '../data/store';
import { buildWhatsAppUrl } from '../lib/whatsapp';

interface RankedHeroProps {
  onSelectPackage: (pkg: DiamondPackage) => void;
}

export function RankedHero({ onSelectPackage }: RankedHeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/8 ranked-hero-glow"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: primary value proposition & actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-zinc-400 uppercase">
                Recargas Free Fire · Colombia · Confirmación manual
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-zinc-50 text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Domina la partida, nosotros te recargamos
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
                Compra tus diamantes con precios claros en pesos colombianos y
                coordinación directa por WhatsApp. Solo necesitas tu ID de
                jugador, sin claves ni accesos a tu cuenta.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectPackage(PROMOTION_PACKAGE)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-rose-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-rose-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Recargar ahora</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>WhatsApp directo</span>
                </a>
              </div>
            </div>

            {/* Quiet structural trust strip */}
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
              <div>
                <dt className="text-xs text-zinc-400">Moneda</dt>
                <dd className="mt-1 font-display text-sm font-semibold text-zinc-100">
                  Precios en COP
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400">Requisito</dt>
                <dd className="mt-1 font-display text-sm font-semibold text-zinc-100">
                  Solo ID de jugador
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400">Atención</dt>
                <dd className="mt-1 font-display text-sm font-semibold text-zinc-100">
                  Confirmación manual
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: visual spotlight + centralized promotion card */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111114]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                {!heroImgFailed ? (
                  <img
                    src={STORE_CONFIG.heroImage}
                    alt="Personaje táctico con cristales de diamante para recargas de Free Fire"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-[#15090d] to-zinc-950 p-6 text-center">
                    <Gem className="h-12 w-12 text-rose-500" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold text-zinc-100">
                      RANKED Free Fire
                    </p>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/30 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Centralized Promotion Card reading from PROMOTION_PACKAGE */}
              <div
                id="promocion"
                className="scroll-mt-24 flex flex-col justify-between gap-4 border-t border-white/10 bg-[#111114] p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-xs font-medium tracking-wide text-rose-400 uppercase">
                    Promoción por primera recarga
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                    {PROMOTION_PACKAGE.label}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">
                    {PROMOTION_PACKAGE.note}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2.5 sm:items-end shrink-0">
                  <span className="font-display text-2xl font-bold text-zinc-50 tabular-nums">
                    {formatCOP(PROMOTION_PACKAGE.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(PROMOTION_PACKAGE)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-600/15 px-4 py-2 text-xs font-semibold text-rose-200 transition-colors duration-150 hover:bg-rose-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 cursor-pointer whitespace-nowrap"
                  >
                    <span>Pedir promoción</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
