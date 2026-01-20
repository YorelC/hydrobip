'use client';

import { useCallback, useEffect, useRef } from 'react';

const BEEP_DURATION = 0.6;
const BEEP_ATTACK = 0.01;
const BEEP_DECAY = 0.5;
const BEEP_FREQUENCY = 880;

export const useBeepSound = () => {
  const contextRef = useRef<AudioContext | null>(null);

  const dispose = useCallback(() => {
    contextRef.current?.close();
    contextRef.current = null;
  }, []);

  useEffect(() => dispose, [dispose]);

  const getContext = useCallback(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    if (!contextRef.current) {
      contextRef.current = new window.AudioContext();
    }

    const context = contextRef.current;

    if (context.state === 'suspended') {
      void context.resume();
    }

    return context;
  }, []);

  const playBeep = useCallback(() => {
    const context = getContext();

    if (!context) {
      return;
    }

    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(BEEP_FREQUENCY, now);

    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.3, now + BEEP_ATTACK);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + BEEP_DURATION - BEEP_DECAY);

    oscillator.connect(gainNode).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + BEEP_DURATION);
  }, [getContext]);

  return { playBeep };
};
