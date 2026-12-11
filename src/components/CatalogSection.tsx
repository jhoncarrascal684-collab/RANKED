import { useState } from 'react';
import { ArrowUpRight, Gem } from 'lucide-react';
import {
  CATALOG_PACKAGES,
  formatCOP,
  STORE_CONFIG,
  type DiamondPackage,
  type PackageCategory,
} from '../data/store';

interface CatalogSectionProps {
  onSelectPackage: (pkg: DiamondPackage) => void;
}

type FilterOption = 'todos' | PackageCategory;

const FILTERS: Array<{ id: FilterOption; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'recargas', label: 'Recargas' },
  { id: 'promocion', label: 'Promoción' },
  { id: 'membresias', label: 'Membresías' },
];

export function CatalogSection({ onSelectPackage }: CatalogSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('todos');
  const [imageError, setImageError] = useState(false);

  const visiblePackages =
    filter === 'todos'
      ? CATALOG_PACKAGES
      : CATALOG_PACKAGES.filter((item) => item.category === filter);

  return (
    <section id="catalogo" className="scroll-mt-24 border-b border-white/8 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-zinc-400 uppercase">
              Catálogo oficial de recargas
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance">
              Elige tu paquete de diamantes
            </h2>
          </div>

          {/* Interactive segmented filter controls */}
          <div
            role="group"
            aria-label="Filtrar paquetes por categoría"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#111114] p-1 self-start sm:self-auto"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-rose-500 ${
                    active
                      ? 'bg-rose-600 text-white'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePackages.map((pkg) => (
            <article
              key={pkg.id}
              className="ranked-card-surface flex flex-col overflow-hidden rounded-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                {!imageError ? (
                  <img
                    src={STORE_CONFIG.packImage}
                    alt={`Paquete ${pkg.label} para Free Fire`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950">
                    <Gem className="h-10 w-10 text-rose-500" aria-hidden="true" />
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    {pkg.featured ? (
                      <span className="text-rose-400">Promoción vigente · </span>
                    ) : null}
                    {pkg.note}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-zinc-50 tabular-nums">
                    {pkg.label}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/8 pt-4">
                  <span className="font-display text-lg font-bold text-zinc-100 tabular-nums">
                    {formatCOP(pkg.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors duration-150 hover:bg-rose-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Seleccionar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
