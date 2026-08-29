import { useCallback, useEffect, useRef, useState } from 'react';
import {
  TIMELINE_END_YEAR,
  TIMELINE_START_YEAR,
  MILESTONE_YEARS,
} from '@/data/milestones';

export type TransitionDirection = 'forward' | 'backward' | 'none';

interface UseTimelineNavigationOptions {
  initialYear?: number;
  transitionDuration?: number;
}

export interface UseTimelineNavigationReturn {
  selectedYear: number;
  displayYear: number;
  isTransitioning: boolean;
  direction: TransitionDirection;
  canGoPrevious: boolean;
  canGoNext: boolean;
  goToYear: (year: number) => void;
  goPrevious: () => void;
  goNext: () => void;
  years: number[];
}

const YEAR_LIST = MILESTONE_YEARS.map((m) => m.year);

export function useTimelineNavigation({
  initialYear = TIMELINE_START_YEAR,
  transitionDuration = 400,
}: UseTimelineNavigationOptions = {}): UseTimelineNavigationReturn {
  const [selectedYear, setSelectedYear] = useState(initialYear);
  const [displayYear, setDisplayYear] = useState(initialYear);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<TransitionDirection>('none');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const canGoPrevious = selectedYear > TIMELINE_START_YEAR;
  const canGoNext = selectedYear < TIMELINE_END_YEAR;

  const clearPendingTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const goToYear = useCallback(
    (year: number) => {
      if (year < TIMELINE_START_YEAR || year > TIMELINE_END_YEAR) return;
      if (year === selectedYear || isTransitioning) return;

      clearPendingTimeout();
      setDirection(year > selectedYear ? 'forward' : 'backward');
      setIsTransitioning(true);
      setSelectedYear(year);

      timeoutRef.current = setTimeout(() => {
        setDisplayYear(year);
        setIsTransitioning(false);
        setDirection('none');
      }, transitionDuration);
    },
    [selectedYear, isTransitioning, transitionDuration, clearPendingTimeout],
  );

  const goPrevious = useCallback(() => {
    if (canGoPrevious) goToYear(selectedYear - 1);
  }, [canGoPrevious, selectedYear, goToYear]);

  const goNext = useCallback(() => {
    if (canGoNext) goToYear(selectedYear + 1);
  }, [canGoNext, selectedYear, goToYear]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.tagName === 'INPUT' ||
          event.target.tagName === 'TEXTAREA')
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrevious, goNext]);

  useEffect(() => clearPendingTimeout, [clearPendingTimeout]);

  return {
    selectedYear,
    displayYear,
    isTransitioning,
    direction,
    canGoPrevious,
    canGoNext,
    goToYear,
    goPrevious,
    goNext,
    years: YEAR_LIST,
  };
}
