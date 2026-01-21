'use client';

import { useCallback, useMemo } from 'react';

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

const SESSION_PRESETS = [15, 30, 60, 90, 120, 180, 240, 500];
const INTERVAL_PRESETS = [5, 10, 15, 20, 25, 30, 45, 60];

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

const buildQuickOptions = ({
  values,
  currentValue,
  onSelectValue,
  isDisabled
}: {
  values: number[];
  currentValue: number;
  onSelectValue: (value: number) => void;
  isDisabled?: (value: number) => boolean;
}): QuickPresetOption[] =>
  values.map((value) => ({
    value,
    label: formatMinutesLabel(value),
    isActive: value === currentValue,
    isDisabled: isDisabled?.(value) ?? false,
    onSelect: () => onSelectValue(value)
  }));

interface RangeControlBuilderOptions {
  id: string;
  label: string;
  helper: string;
  quickOptions: QuickPresetOption[];
}

const buildRangeControl = ({ id, label, helper, quickOptions }: RangeControlBuilderOptions): RangeControlProps => ({
  id,
  label,
  helper,
  quickOptions
});

const findBestIntervalForSession = (sessionMinutes: number) => {
  const allowedIntervals = INTERVAL_PRESETS.filter((value) => value <= sessionMinutes);
  if (allowedIntervals.length === 0) {
    return HYDRO_LIMITS.interval.min;
  }

  return allowedIntervals[allowedIntervals.length - 1];
};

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

  const handleSessionPresetSelect = useCallback(
    (nextMinutes: number) => {
      timer.setSessionMinutes(nextMinutes);
      if (timer.intervalMinutes > nextMinutes) {
        const bestInterval = findBestIntervalForSession(nextMinutes);
        timer.setIntervalMinutes(bestInterval);
      }
    },
    [timer.intervalMinutes, timer.setIntervalMinutes, timer.setSessionMinutes]
  );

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
        quickOptions: buildQuickOptions({
          values: SESSION_PRESETS,
          currentValue: timer.sessionMinutes,
          onSelectValue: handleSessionPresetSelect
        })
      }),
    [handleSessionPresetSelect, sessionHelper, timer.sessionMinutes]
  );

  const intervalControl = useMemo(
    () =>
      buildRangeControl({
        id: 'interval-duration',
        label: 'Intervalle de bip',
        helper: `Toutes les ${timer.intervalMinutes} min`,
        quickOptions: buildQuickOptions({
          values: INTERVAL_PRESETS,
          currentValue: timer.intervalMinutes,
          onSelectValue: timer.setIntervalMinutes,
          isDisabled: (value) => value > timer.sessionMinutes
        })
      }),
    [timer.intervalMinutes, timer.setIntervalMinutes, timer.sessionMinutes]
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
