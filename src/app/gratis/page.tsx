import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Zap, Gamepad2 } from 'lucide-react';
import { fetchDeals, fetchStores } from '@/lib/cheapshark';
import { getUSDtoBRLRate } from '@/lib/currency';
import { DealCard } from '@/components/DealCard';

export const metadata: Metadata = {
  title: 'Jogos 100% Grátis para PC Hoje | PromoCraft',
  description:
    'Resgate jogos de PC 100% grátis por tempo limitado na Steam, Epic Games Store, GOG e outras lojas oficiais.',
};

export default async function FreeGamesPage() {
  const [freeDeals, stores, rate] = await Promise.all([
    fetchDeals({ upperPrice: 0, pageSize: 40, sortBy: 'Deal Rating' }),
    fetchStores(),
    getUSDtoBRLRate(),
  ]);

  const storeMap = new Map(stores.map((s) => [s.storeID, s]));

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar para Todas as Ofertas</span>
          </Link>
          <Link href="/wishlist" className="text-xs font-semibold text-emerald-400 hover:underline">
            Minha Wishlist
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-zinc-900/60 to-zinc-900/40 p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-300">
            <Zap className="h-3.5 w-3.5 fill-current" />
            <span>100% OFF • Tempo Limitado</span>
          </div>
          <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-zinc-100">
            Jogos 100% Grátis para PC Hoje
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Ofertas gratuitas verificadas em lojas oficiais (Steam, Epic Games, GOG e parceiras).
          </p>
        </div>

        {freeDeals.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-12 text-center">
            <Gamepad2 className="mx-auto h-12 w-12 text-zinc-600" />
            <h2 className="mt-3 text-base font-semibold text-zinc-200">
              Nenhum jogo 100% grátis encontrado neste instante
            </h2>
            <Link
              href="/"
              className="mt-4 inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
            >
              Ver Ofertas com até 90% OFF
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {freeDeals.map((deal) => (
              <DealCard key={deal.dealID} deal={deal} store={storeMap.get(deal.storeID)} rate={rate} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
