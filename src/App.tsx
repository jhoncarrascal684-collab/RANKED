import { useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { PaymentSection } from './components/PaymentSection';
import { RankedAssistant } from './components/RankedAssistant';
import { RankedHero } from './components/RankedHero';
import { RankedLogo } from './components/RankedLogo';
import {
  PROMOTION_PACKAGE,
  STORE_CONFIG,
  type DiamondPackage,
} from './data/store';
import { buildWhatsAppUrl } from './lib/whatsapp';

export default function App() {
  const [selectedPackage, setSelectedPackage] =
    useState<DiamondPackage>(PROMOTION_PACKAGE);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  function handleOpenCheckout(pkg: DiamondPackage) {
    setSelectedPackage(pkg);
    setCheckoutOpen(true);
  }

  return (
    <div className="min-h-screen bg-[#080808] text-zinc-100">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#080808]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3">
          <RankedLogo
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
          >
            <a
              href="#catalogo"
              className="transition-colors hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Catálogo
            </a>
            <a
              href="#promocion"
              className="transition-colors hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Promoción
            </a>
            <a
              href="#guia"
              className="transition-colors hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Guía
            </a>
            <a
              href="#pagos"
              className="transition-colors hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Pagos
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleOpenCheckout(PROMOTION_PACKAGE)}
            className="min-h-10 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-rose-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Recargar ahora
          </button>
        </div>
      </header>

      <main>
        <RankedHero onSelectPackage={handleOpenCheckout} />
        <CatalogSection onSelectPackage={handleOpenCheckout} />
        <PaymentSection />
      </main>

      <footer className="bg-[#060608] py-12 pb-24 md:pb-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-white/8 pb-8 md:flex-row md:items-center">
            <RankedLogo size="sm" />

            <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
              <a
                href="#catalogo"
                className="transition-colors hover:text-zinc-100"
              >
                Catálogo
              </a>
              <a
                href="#pagos"
                className="transition-colors hover:text-zinc-100"
              >
                Métodos de pago
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-100"
              >
                WhatsApp: +57 {STORE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-zinc-500">
            RANKED es un servicio independiente y no representa oficialmente a
            Garena. Free Fire y Garena son marcas de sus respectivos
            propietarios.
          </p>
        </div>
      </footer>

      <CheckoutDrawer
        open={checkoutOpen}
        selectedPackage={selectedPackage}
        onSelectPackage={setSelectedPackage}
        onClose={() => setCheckoutOpen(false)}
      />

      <RankedAssistant onOpenCheckout={handleOpenCheckout} />
    </div>
  );
}
