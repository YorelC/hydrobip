import HydroTimerSectionClient from './HydroTimerSection.client';
import { HydroTimerSectionDefaults } from '@/shared/types';

const DEFAULT_TIMER_VALUES: HydroTimerSectionDefaults = {
  defaultSessionMinutes: 120,
  defaultIntervalMinutes: 20
};

export default async function HydroTimerSectionServer() {
  return <HydroTimerSectionClient {...DEFAULT_TIMER_VALUES} />;
}
