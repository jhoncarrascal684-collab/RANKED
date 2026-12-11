/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {useMemo, useState} from 'react';
import {Diamond, Flame, ShoppingCart, Trash2, Zap} from 'lucide-react';

type Product = {id: string; name: string; diamonds: number; price: number; tag?: string};

const PRODUCTS: Product[] = [
  {id: 'd100', name: '100 Diamantes', diamonds: 100, price: 1.0},
  {id: 'd310', name: '310 Diamantes', diamonds: 310, price: 3.0},
  {id: 'd520', name: '520 Diamantes', diamonds: 520, price: 5.0, tag: 'Popular'},
  {id: 'd1060', name: '1060 Diamantes', diamonds: 1060, price: 10.0},
  {id: 'd2180', name: '2180 Diamantes', diamonds: 2180, price: 20.0, tag: 'Mejor valor'},
  {id: 'pass', name: 'Pase Élite', diamonds: 0, price: 2.5, tag: 'Temporada'},
];

const money = (n: number) => `$${n.toFixed(2)}`;

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [playerId, setPlayerId] = useState('');
  const [done, setDone] = useState(false);

  const items = useMemo(
    () => PRODUCTS.filter((p) => cart[p.id]).map((p) => ({...p, qty: cart[p.id]})),
    [cart],
  );
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const canPay = items.length > 0 && /^\d{6,12}$/.test(playerId);

  const add = (id: string) => {
    setDone(false);
    setCart((c) => ({...c, [id]: (c[id] ?? 0) + 1}));
  };
  const remove = (id: string) =>
    setCart((c) => {
      const {[id]: _, ...rest} = c;
      return rest;
    });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-4">
          <Flame className="text-orange-500" />
          <h1 className="text-2xl font-black tracking-widest">RANKED</h1>
          <span className="ml-2 text-sm text-zinc-400">Tienda Free Fire</span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1fr_340px]">
        <section>
          <h2 className="mb-4 text-lg font-bold">Recargas</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                onClick={() => add(p.id)}
                className="relative rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-left transition hover:border-orange-500"
              >
                {p.tag && (
                  <span className="absolute right-2 top-2 rounded bg-orange-500 px-2 py-0.5 text-xs font-bold text-black">
                    {p.tag}
                  </span>
                )}
                {p.diamonds > 0 ? (
                  <Diamond className="mb-3 text-cyan-400" size={32} />
                ) : (
                  <Zap className="mb-3 text-yellow-400" size={32} />
                )}
                <div className="font-semibold">{p.name}</div>
                <div className="mt-1 text-xl font-black text-orange-400">{money(p.price)}</div>
              </button>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <ShoppingCart size={20} /> Carrito
          </h2>
          {items.length === 0 ? (
            <p className="text-sm text-zinc-400">Elige una recarga para empezar.</p>
          ) : (
            <ul className="mb-4 space-y-2">
              {items.map((i) => (
                <li key={i.id} className="flex items-center justify-between text-sm">
                  <span>
                    {i.qty} × {i.name}
                  </span>
                  <span className="flex items-center gap-2">
                    {money(i.price * i.qty)}
                    <button aria-label="Quitar" onClick={() => remove(i.id)} className="text-zinc-500 hover:text-red-400">
                      <Trash2 size={16} />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <label className="mb-1 block text-sm text-zinc-400" htmlFor="pid">
            ID de jugador
          </label>
          <input
            id="pid"
            value={playerId}
            onChange={(e) => setPlayerId(e.target.value.trim())}
            inputMode="numeric"
            placeholder="Ej. 123456789"
            className="mb-4 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-orange-500"
          />
          <div className="mb-4 flex justify-between font-bold">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
          <button
            disabled={!canPay}
            onClick={() => {
              setDone(true);
              setCart({});
            }}
            className="w-full rounded-lg bg-orange-500 py-2 font-bold text-black transition enabled:hover:bg-orange-400 disabled:opacity-40"
          >
            Comprar
          </button>
          {done && <p className="mt-3 text-sm text-green-400">Pedido registrado para el jugador {playerId}.</p>}
        </aside>
      </main>
    </div>
  );
}
