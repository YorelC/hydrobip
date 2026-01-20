"use client";

import type { ReactNode } from 'react';
import {
  HydroTimerActionState,
  HydroTimerSectionUIProps,
  QuickPresetOption,
  RangeControlProps,
  TimeBreakdown
} from '@/shared/types';

export default function HydroTimerSectionUI({
  statusLabel,
  remainingDurationLabel,
  sessionBreakdown,
  nextBeepLabel,
  beepCount,
  progressDegrees,
  actionState,
  sessionControl,
  intervalControl
}: HydroTimerSectionUIProps) {
  return (
    <section className="glass-panel rounded-3xl border border-white/10 p-6 shadow-2xl shadow-cyan-900/20 backdrop-blur-xl sm:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-8">
          <TimerOverview
            statusLabel={statusLabel}
            remainingDurationLabel={remainingDurationLabel}
            sessionBreakdown={sessionBreakdown}
            nextBeepLabel={nextBeepLabel}
            beepCount={beepCount}
            progressDegrees={progressDegrees}
          />

          <HydroTimerActions actionState={actionState} />
        </div>

        <div className="space-y-8">
          <ControlCard heading="Réglages">
            <RangeControl control={sessionControl} />
            <RangeControl control={intervalControl} />
          </ControlCard>

          <HydrationAdviceCard />
        </div>
      </div>
    </section>
  );
}

function TimerOverview({
  statusLabel,
  remainingDurationLabel,
  sessionBreakdown,
  nextBeepLabel,
  beepCount,
  progressDegrees
}: {
  statusLabel: string;
  remainingDurationLabel: string;
  sessionBreakdown: TimeBreakdown[];
  nextBeepLabel: string;
  beepCount: number;
  progressDegrees: number;
}) {
  return (
    <div className="relative flex flex-col items-center gap-6 rounded-2xl bg-white/5 p-8 sm:flex-row">
      <TimerRing progressDegrees={progressDegrees} statusLabel={statusLabel} remainingDurationLabel={remainingDurationLabel} />

      <div className="flex flex-1 flex-col gap-6">
        <SessionBreakdown breakdown={sessionBreakdown} />
        <TimerStats nextBeepLabel={nextBeepLabel} beepCount={beepCount} />
      </div>
    </div>
  );
}

function TimerRing({
  progressDegrees,
  statusLabel,
  remainingDurationLabel
}: {
  progressDegrees: number;
  statusLabel: string;
  remainingDurationLabel: string;
}) {
  return (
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
          <p className="font-display text-2xl text-white sm:text-3xl">{remainingDurationLabel}</p>
          <p className="text-sm text-slate-400">{statusLabel}</p>
        </div>
      </div>
    </div>
  );
}

function SessionBreakdown({ breakdown }: { breakdown: TimeBreakdown[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">Session</p>
      <div className="mt-2 flex flex-wrap gap-4 text-white">
        {breakdown.map(({ label, value }) => (
          <p key={`${label}-${value}`} className="text-3xl font-semibold sm:text-4xl">
            {value}
            <span className="ml-1 text-base text-slate-400">{label}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

function TimerStats({ nextBeepLabel, beepCount }: { nextBeepLabel: string; beepCount: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
      <StatCard label="Prochain bip" value={nextBeepLabel} />
      <StatCard label="Bips envoyés" value={beepCount.toString()} />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-widest text-slate-400">{label}</p>
      <p className="text-xl font-semibold text-white">{value}</p>
    </div>
  );
}

function HydroTimerActions({ actionState }: { actionState: HydroTimerActionState }) {
  const { canStart, canPause, disableReset, onStart, onPause, onReset } = actionState;

  return (
    <div className="flex flex-wrap gap-3">
      {canStart && (
        <button
          type="button"
          onClick={onStart}
          className="flex-1 rounded-2xl bg-cyan-400/80 px-6 py-4 text-center text-lg font-semibold text-slate-950 shadow-lg shadow-cyan-500/40 transition hover:bg-cyan-300"
        >
          Lancer le bip
        </button>
      )}
      {canPause && (
        <button
          type="button"
          onClick={onPause}
          className="flex-1 rounded-2xl border border-cyan-400/50 bg-slate-900 px-6 py-4 text-center text-lg font-semibold text-cyan-200 transition hover:bg-slate-800"
        >
          Mettre en pause
        </button>
      )}
      <button
        type="button"
        onClick={onReset}
        className="flex-1 rounded-2xl border border-white/15 px-6 py-4 text-center text-lg font-semibold text-white transition hover:bg-white/10 disabled:opacity-40"
        disabled={disableReset}
      >
        Réinitialiser
      </button>
    </div>
  );
}

function ControlCard({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
        <span>{heading}</span>
      </div>
      {children}
    </div>
  );
}

function RangeControl({ control }: { control: RangeControlProps }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
        <span>{control.label}</span>
        <span>{control.helper}</span>
      </div>
      <input
        id={control.id}
        type="range"
        min={control.min}
        max={control.max}
        step={control.step}
        value={control.value}
        onChange={(event) => control.onChange(Number(event.target.value))}
        className="mt-3 w-full accent-cyan-300"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {control.quickOptions.map((option) => (
          <QuickPresetChip key={option.value} option={option} />
        ))}
      </div>
    </div>
  );
}

function QuickPresetChip({ option }: { option: QuickPresetOption }) {
  return (
    <button
      type="button"
      onClick={option.onSelect}
      className={`rounded-full px-4 py-1 text-sm ${
        option.isActive ? 'bg-cyan-300 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'
      }`}
    >
      {option.label}
    </button>
  );
}

function HydrationAdviceCard() {
  return (
    <div className="rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 p-6 text-sm text-slate-100">
      <p className="font-semibold uppercase tracking-[0.3em] text-cyan-200">Conseil</p>
      <p className="mt-3 text-base text-slate-100">
        Laisse cette page ouverte dans un onglet actif pour assurer l&rsquo;émission des bips et ajuste tes intervalles selon ton
        rythme d&rsquo;hydratation.
      </p>
    </div>
  );
}
