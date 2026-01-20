'use client';

import { useMemo } from 'react';

import { useBeepSound } from '@/hooks/useBeepSound';
import { HYDRO_LIMITS, TimerStatus, useHydroTimer } from '@/hooks/useHydroTimer';
import { breakdownMinutes, formatDuration } from '@/lib/formatTime';

const statusLabel: Record<TimerStatus, string> = {
  idle: 'Prêt',
  running: 'En cours',
  paused: 'En pause',
  completed: 'Terminé'
};

const quickSessionPresets = [30, 60, 90, 120, 180];
const quickIntervalPresets = [15, 20, 25, 30, 45];

const formatMinutes = (minutes: number) => `${minutes} min`;

const formatNextBeep = (ms: number) => {
  if (ms <= 0) {
    return 'Maintenant';
  }

  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes === 0) {
    return `${seconds} s`;
  }

  return `${minutes} min ${seconds.toString().padStart(2, '0')} s`;
};

export default function TimerInterface() {
  const { playBeep } = useBeepSound();
  const {
    sessionMinutes,
    intervalMinutes,
    remainingMs,
    nextBeepInMs,
    beepCount,
    progress,
    status,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    setSessionMinutes,
    setIntervalMinutes
  } = useHydroTimer({
    defaultSessionMinutes: 120,
    defaultIntervalMinutes: 20,
    onIntervalBeep: playBeep,
    onSessionComplete: playBeep
  });

  const sessionBreakdown = useMemo(() => breakdownMinutes(sessionMinutes), [sessionMinutes]);
  const progressDegrees = Math.min(Math.max(progress, 0), 1) * 360;

  return (
    <section className="glass-panel rounded-3xl border border-white/10 p-6 shadow-2xl shadow-cyan-900/20 backdrop-blur-xl sm:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-8">
          <div className="relative flex flex-col items-center gap-6 rounded-2xl bg-white/5 p-8 sm:flex-row">
            <div className="relative h-48 w-48 flex-shrink-0">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(var(--foreground) 0deg ${progressDegrees}deg, rgba(255,255,255,0.08) ${progressDegrees}deg 360deg)`,
                  opacity: 0.12
                }}
              />
              <div className="absolute inset-3 rounded-full border border-white/10 bg-slate-900/30" />
              <div className="absolute inset-6 rounded-full border border-cyan-300/30 bg-slate-950/70" />
              <div className="relative flex h-full w-full items-center justify-center">
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Restant</p>
                  <p className="font-display text-2xl text-white sm:text-3xl">
                    {formatDuration(remainingMs)}
                  </p>
                  <p className="text-sm text-slate-400">{statusLabel[status]}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">Session</p>
                <div className="mt-2 flex flex-wrap gap-4 text-white">
                  {sessionBreakdown.map((item) => (
                    <div key={item.label} className="text-3xl font-semibold sm:text-4xl">
                      {item.value}
                      <span className="ml-1 text-base text-slate-400">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-widest text-slate-400">Prochain bip</p>
                  <p className="text-xl font-semibold text-white">{formatNextBeep(nextBeepInMs)}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-widest text-slate-400">Bips envoyés</p>
                  <p className="text-xl font-semibold text-white">{beepCount}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {status !== 'running' && (
              <button
                type="button"
                onClick={startTimer}
                className="flex-1 rounded-2xl bg-cyan-400/80 px-6 py-4 text-center text-lg font-semibold text-slate-950 shadow-lg shadow-cyan-500/40 transition hover:bg-cyan-300"
              >
                Lancer le bip
              </button>
            )}
            {status === 'running' && (
              <button
                type="button"
                onClick={pauseTimer}
                className="flex-1 rounded-2xl border border-cyan-400/50 bg-slate-900 px-6 py-4 text-center text-lg font-semibold text-cyan-200 transition hover:bg-slate-800"
              >
                Mettre en pause
              </button>
            )}
            <button
              type="button"
              onClick={resetTimer}
              className="flex-1 rounded-2xl border border-white/15 px-6 py-4 text-center text-lg font-semibold text-white transition hover:bg-white/10"
              disabled={status === 'idle' && !isRunning}
            >
              Réinitialiser
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6">
            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                <span>Durée de session</span>
                <span>
                  {sessionMinutes} min · {Math.round(sessionMinutes / intervalMinutes)} rappels
                </span>
              </div>
              <input
                type="range"
                min={HYDRO_LIMITS.session.min}
                max={HYDRO_LIMITS.session.max}
                step={HYDRO_LIMITS.session.step}
                value={sessionMinutes}
                onChange={(event) => setSessionMinutes(Number(event.target.value))}
                className="mt-3 w-full accent-cyan-300"
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {quickSessionPresets.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSessionMinutes(value)}
                    className={`rounded-full px-4 py-1 text-sm ${
                      value === sessionMinutes
                        ? 'bg-cyan-300 text-slate-950'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {formatMinutes(value)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                <span>Intervalle de bip</span>
                <span>Toutes les {intervalMinutes} min</span>
              </div>
              <input
                type="range"
                min={HYDRO_LIMITS.interval.min}
                max={HYDRO_LIMITS.interval.max}
                step={HYDRO_LIMITS.interval.step}
                value={intervalMinutes}
                onChange={(event) => setIntervalMinutes(Number(event.target.value))}
                className="mt-3 w-full accent-cyan-300"
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {quickIntervalPresets.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setIntervalMinutes(value)}
                    className={`rounded-full px-4 py-1 text-sm ${
                      value === intervalMinutes
                        ? 'bg-cyan-300 text-slate-950'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {formatMinutes(value)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 p-6 text-sm text-slate-100">
            <p className="font-semibold uppercase tracking-[0.3em] text-cyan-200">Conseil</p>
            <p className="mt-3 text-base text-slate-100">
              Laisse cette page ouverte dans un onglet actif pour assurer l&rsquo;émission des bips et ajuste tes
              intervalles selon ton rythme d&rsquo;hydratation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
