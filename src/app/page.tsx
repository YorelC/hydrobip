import { Suspense } from 'react';

import HydroTimerSectionServer from '@/features/hydro-timer/HydroTimerSection.server';
import HydroTimerSectionSkeleton from '@/features/hydro-timer/HydroTimerSection.skeleton';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center px-4 py-12 sm:py-16 lg:py-24">
      <header className="space-y-4 text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-cyan-200">
          <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden />
          Rappel d&rsquo;hydratation
        </p>
        <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
          Programme tes bips d&rsquo;eau <span className="text-cyan-300">intelligents</span>
        </h1>
        <p className="pt-4 text-base text-slate-300 sm:text-lg">
          Crée un timer qui émet un bip depuis ton navigateur à l&rsquo;intervalle de ton choix afin de te rappeler de boire régulièrement.
        </p>
      </header>

      <div className="mt-10 w-full">
        <Suspense fallback={<HydroTimerSectionSkeleton />}>
          <HydroTimerSectionServer />
        </Suspense>
      </div>
    </main>
  );
}
