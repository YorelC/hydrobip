export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export interface TimeBreakdown {
  label: string;
  value: number;
}

export interface LimitConfig {
  min: number;
  max: number;
  step: number;
}

export interface HydroLimits {
  session: LimitConfig;
  interval: LimitConfig;
}

export interface UseHydroTimerOptions {
  defaultSessionMinutes?: number;
  defaultIntervalMinutes?: number;
  onIntervalBeep?: () => void;
  onSessionComplete?: () => void;
}

export interface HydroTimerSectionDefaults {
  defaultSessionMinutes: number;
  defaultIntervalMinutes: number;
}

export interface HydroTimerSectionLogicOptions extends HydroTimerSectionDefaults {}

export interface QuickPresetOption {
  value: number;
  label: string;
  isActive: boolean;
  onSelect: () => void;
}

export interface RangeControlProps {
  id: string;
  label: string;
  helper: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  quickOptions: QuickPresetOption[];
}

export interface HydroTimerActionState {
  canStart: boolean;
  canPause: boolean;
  disableReset: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export interface HydroTimerSectionUIProps {
  statusLabel: string;
  remainingDurationLabel: string;
  sessionBreakdown: TimeBreakdown[];
  nextBeepLabel: string;
  beepCount: number;
  progressDegrees: number;
  actionState: HydroTimerActionState;
  sessionControl: RangeControlProps;
  intervalControl: RangeControlProps;
}
