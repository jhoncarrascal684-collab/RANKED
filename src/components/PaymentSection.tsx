import { CreditCard, ShieldCheck, Smartphone } from 'lucide-react';
import { PAYMENT_METHODS, STORE_CONFIG } from '../data/store';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const STEPS = [
  {
    number: '01',
    title: 'Elige paquete e ID',
    description:
      'Selecciona la cantidad de diamantes o membresía e ingresa tu ID numérico de Free Fire.',
  },
  {
    number: '02',
    title: 'Envía el resumen',
    description:
      'Generamos el mensaje estructurado para abrirlo directamente en nuestro WhatsApp oficial.',
  },
  {
    number: '03',
    title: 'Confirma y recibe',
    description:
      'Coordinas el pago real por Nequi o PayPal en el chat y realizamos la recarga manual a tu ID.',
  },
];

export function PaymentSection() {
  return (
    <section id="pagos" className="scroll-mt-24 border-b border-white/8 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* How it works */}
        <div id="guia" className="scroll-mt-24">
          <p className="text-xs font-medium tracking-[0.12em] text-zinc-400 uppercase">
            Proceso de compra transparente
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance">
            Cómo funciona tu recarga
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-white/8 bg-[#111114] p-6"
              >
                <span className="font-display text-sm font-bold text-rose-400 tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-zinc-100">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-14 border-t border-white/10 pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-zinc-400 uppercase">
                Métodos de pago
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-zinc-50">
                Nequi y PayPal con confirmación manual
              </h3>
            </div>
            <p className="flex items-center gap-2 text-xs text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-rose-400 shrink-0" aria-hidden="true" />
              <span>
                No almacenamos tarjetas ni generamos cobros automáticos en esta web.
              </span>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PAYMENT_METHODS.map((method) => (
              <div
                key={method.id}
                className="flex flex-col justify-between rounded-xl border border-white/8 bg-[#111114] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-rose-400 border border-white/10">
                        {method.id === 'Nequi' ? (
                          <Smartphone className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <CreditCard className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
                      <div>
                        <h4 className="font-display text-lg font-bold text-zinc-100">
                          {method.name}
                        </h4>
                        <p className="text-xs text-zinc-400">
                          {method.availability}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {method.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-zinc-400">
                  <span>Canal oficial: +57 {STORE_CONFIG.phoneDisplay}</span>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola RANKED, quiero consultar los datos reales de ${method.name} para realizar una recarga.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-rose-400 transition-colors hover:text-rose-300 focus-visible:outline-2 focus-visible:outline-rose-500"
                  >
                    Solicitar datos →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
