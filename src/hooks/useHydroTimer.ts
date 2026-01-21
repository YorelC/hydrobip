'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { HydroLimits, TimerStatus, UseHydroTimerOptions } from '@/shared/types';

export const HYDRO_LIMITS: HydroLimits = {
  session: { min: 15, max: 500, step: 5 },
  interval: { min: 5, max: 60, step: 5 }
};

const clampValue = (value: number, min: number, max: number) =>
  Math.min(Math.max(Math.round(value), min), max);

export const useHydroTimer = ({
  defaultSessionMinutes = 120,
  defaultIntervalMinutes = 20,
  onIntervalBeep,
  onSessionComplete
}: UseHydroTimerOptions = {}) => {
  const [sessionMinutes, setSessionMinutesState] = useState(() =>
    clampValue(defaultSessionMinutes, HYDRO_LIMITS.session.min, HYDRO_LIMITS.session.max)
  );
  const [intervalMinutes, setIntervalMinutesState] = useState(() =>
    clampValue(defaultIntervalMinutes, HYDRO_LIMITS.interval.min, HYDRO_LIMITS.interval.max)
  );
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [lastBeepElapsedMs, setLastBeepElapsedMs] = useState(0);
  const [beepCount, setBeepCount] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const lastBeepRef = useRef(0);

  const cleanupTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => cleanupTimer, [cleanupTimer]);

  const sessionMs = useMemo(() => sessionMinutes * 60 * 1000, [sessionMinutes]);
  const intervalMs = useMemo(() => intervalMinutes * 60 * 1000, [intervalMinutes]);

  useEffect(() => {
    if (status !== 'running') {
      cleanupTimer();
      return;
    }

    timerRef.current = setInterval(() => {
      setElapsedMs((current) => {
        const nextElapsed = Math.min(current + 1000, sessionMs);
        const timeSinceLastBeep = nextElapsed - lastBeepRef.current;

        if (timeSinceLastBeep >= intervalMs) {
          lastBeepRef.current = nextElapsed;
          setLastBeepElapsedMs(nextElapsed);
          setBeepCount((prev) => prev + 1);
          onIntervalBeep?.();
        }

        if (nextElapsed >= sessionMs) {
          cleanupTimer();
          setStatus('completed');
          onSessionComplete?.();
        }

        return nextElapsed;
      });
    }, 1000);

    return () => cleanupTimer();
  }, [cleanupTimer, intervalMs, onIntervalBeep, onSessionComplete, sessionMs, status]);

  const resetTimer = useCallback(() => {
    cleanupTimer();
    lastBeepRef.current = 0;
    setElapsedMs(0);
    setLastBeepElapsedMs(0);
    setBeepCount(0);
    setStatus('idle');
  }, [cleanupTimer]);

  const startTimer = useCallback(() => {
    if (status === 'running') {
      return;
    }

    if (status === 'idle' || status === 'completed') {
      lastBeepRef.current = 0;
      setElapsedMs(0);
      setLastBeepElapsedMs(0);
      setBeepCount(0);
    }

    setStatus('running');
  }, [status]);

  const pauseTimer = useCallback(() => {
    if (status !== 'running') {
      return;
    }

    setStatus('paused');
  }, [status]);

  const updateSessionMinutes = useCallback(
    (value: number) => {
      const nextMinutes = clampValue(value, HYDRO_LIMITS.session.min, HYDRO_LIMITS.session.max);
      setSessionMinutesState(nextMinutes);
      const nextSessionMs = nextMinutes * 60 * 1000;
      setElapsedMs((current) => Math.min(current, nextSessionMs));
      if (lastBeepRef.current > nextSessionMs) {
        lastBeepRef.current = nextSessionMs;
      }

      if (intervalMinutes > nextMinutes) {
        setIntervalMinutesState(nextMinutes);
      }
    },
    [intervalMinutes]
  );

  const updateIntervalMinutes = useCallback(
    (value: number) => {
      const nextInterval = clampValue(value, HYDRO_LIMITS.interval.min, HYDRO_LIMITS.interval.max);
      setIntervalMinutesState(Math.min(nextInterval, sessionMinutes));
    },
    [sessionMinutes]
  );

  const remainingMs = Math.max(sessionMs - elapsedMs, 0);
  const nextBeepInMs = Math.max(intervalMs - (elapsedMs - lastBeepElapsedMs), 0);
  const progress = sessionMs === 0 ? 0 : Number((elapsedMs / sessionMs).toFixed(3));

  return {
    sessionMinutes,
    intervalMinutes,
    status,
    elapsedMs,
    remainingMs,
    nextBeepInMs,
    beepCount,
    progress,
    isRunning: status === 'running',
    startTimer,
    pauseTimer,
    resetTimer,
    setSessionMinutes: updateSessionMinutes,
    setIntervalMinutes: updateIntervalMinutes
  };
};
