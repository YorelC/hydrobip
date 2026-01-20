export interface TimeBreakdown {
  label: string;
  value: number;
}

const pad = (value: number) => value.toString().padStart(2, '0');

export const formatDuration = (ms: number): string => {
  if (ms <= 0) {
    return '00:00:00';
  }

  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};

export const breakdownMinutes = (minutes: number): TimeBreakdown[] => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  const breakdown: TimeBreakdown[] = [];

  if (hours > 0) {
    breakdown.push({ label: 'h', value: hours });
  }

  breakdown.push({ label: 'min', value: remainingMinutes });

  return breakdown;
};
