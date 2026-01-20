'use client';

import { HydroTimerSectionDefaults } from '@/shared/types';

import HydroTimerSectionUI from './HydroTimerSection.ui';
import { useHydroTimerSectionLogic } from './useHydroTimerSectionLogic';

export default function HydroTimerSectionClient({
  defaultSessionMinutes,
  defaultIntervalMinutes
}: HydroTimerSectionDefaults) {
  const uiProps = useHydroTimerSectionLogic({
    defaultSessionMinutes,
    defaultIntervalMinutes
  });

  return <HydroTimerSectionUI {...uiProps} />;
}
