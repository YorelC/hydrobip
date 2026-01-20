'use client';

import { useMemo } from 'react';

import { useBeepSound } from '@/hooks/useBeepSound';
import { HYDRO_LIMITS, useHydroTimer } from '@/hooks/useHydroTimer';
import { breakdownMinutes, formatDuration } from '@/lib/formatTime';
import {
  HydroTimerActionState,
  HydroTimerSectionLogicOptions,
  HydroTimerSectionUIProps,
  QuickPresetOption,
  RangeControlProps,
  TimerStatus
} from '@/shared/types';

const SESSION_PRESETS = [30, 60, 90, 120, 180];
const INTERVAL_PRESETS = [15, 20, 25, 30, 45];

const STATUS_LABELS: Record<TimerStatus, string> = {
  idle: 'Prêt',
  running: 'En cours',
  paused: 'En pause',
  completed: 'Terminé'
};

const formatMinutesLabel = (value: number) => `${value} min`;

const formatNextBeepLabel = (ms: number) => {
  if (ms <= 0) {
    return 'Maintenant';
  }

  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return minutes === 0 ? `${seconds} s` : `${minutes} min ${seconds.toString().padStart(2, '0')} s`;
};

const buildQuickOptions = (
  values: number[],
  currentValue: number,
  onSelectValue: (value: number) => void
): QuickPresetOption[] =>
  values.map((value) => ({
    value,
    label: formatMinutesLabel(value),
    isActive: value === currentValue,
    onSelect: () => onSelectValue(value)
  }));

interface RangeControlBuilderOptions {
  id: string;
  label: string;
  helper: string;
  value: number;
  min: number;
  max: number;
  step: number;
  quickPresetValues: number[];
  onChangeValue: (value: number) => void;
}

const buildRangeControl = ({
  id,
  label,
  helper,
  value,
  min,
  max,
  step,
  quickPresetValues,
  onChangeValue
}: RangeControlBuilderOptions): RangeControlProps => ({
  id,
  label,
  helper,
  value,
  min,
  max,
  step,
  onChange: onChangeValue,
  quickOptions: buildQuickOptions(quickPresetValues, value, onChangeValue)
});

const buildActionState = ({
  canStart,
  canPause,
  disableReset,
  onStart,
  onPause,
  onReset
}: HydroTimerActionState): HydroTimerActionState => ({
  canStart,
  canPause,
  disableReset,
  onStart,
  onPause,
  onReset
});

export const useHydroTimerSectionLogic = ({
  defaultSessionMinutes,
  defaultIntervalMinutes
}: HydroTimerSectionLogicOptions): HydroTimerSectionUIProps => {
  const { playBeep } = useBeepSound();
  const timer = useHydroTimer({
    defaultSessionMinutes,
    defaultIntervalMinutes,
    onIntervalBeep: playBeep,
    onSessionComplete: playBeep
  });

  const sessionBreakdown = useMemo(() => breakdownMinutes(timer.sessionMinutes), [timer.sessionMinutes]);
  const progressDegrees = useMemo(
    () => Math.min(Math.max(timer.progress, 0), 1) * 360,
    [timer.progress]
  );

  const sessionHelper = useMemo(() => {
    const reminderCount = Math.max(1, Math.round(timer.sessionMinutes / timer.intervalMinutes));
    return `${timer.sessionMinutes} min · ${reminderCount} rappels`;
  }, [timer.intervalMinutes, timer.sessionMinutes]);

  const actionState = buildActionState({
    canStart: timer.status !== 'running',
    canPause: timer.status === 'running',
    disableReset: timer.status === 'idle',
    onStart: timer.startTimer,
    onPause: timer.pauseTimer,
    onReset: timer.resetTimer
  });

  const sessionControl = useMemo(
    () =>
      buildRangeControl({
        id: 'session-duration',
        label: 'Durée de session',
        helper: sessionHelper,
        value: timer.sessionMinutes,
        min: HYDRO_LIMITS.session.min,
        max: HYDRO_LIMITS.session.max,
        step: HYDRO_LIMITS.session.step,
        quickPresetValues: SESSION_PRESETS,
        onChangeValue: timer.setSessionMinutes
      }),
    [sessionHelper, timer.setSessionMinutes, timer.sessionMinutes]
  );

  const intervalControl = useMemo(
    () =>
      buildRangeControl({
        id: 'interval-duration',
        label: 'Intervalle de bip',
        helper: `Toutes les ${timer.intervalMinutes} min`,
        value: timer.intervalMinutes,
        min: HYDRO_LIMITS.interval.min,
        max: HYDRO_LIMITS.interval.max,
        step: HYDRO_LIMITS.interval.step,
        quickPresetValues: INTERVAL_PRESETS,
        onChangeValue: timer.setIntervalMinutes
      }),
    [timer.intervalMinutes, timer.setIntervalMinutes]
  );

  return {
    statusLabel: STATUS_LABELS[timer.status],
    remainingDurationLabel: formatDuration(timer.remainingMs),
    sessionBreakdown,
    nextBeepLabel: formatNextBeepLabel(timer.nextBeepInMs),
    beepCount: timer.beepCount,
    progressDegrees,
    actionState,
    sessionControl,
    intervalControl
  };
};
