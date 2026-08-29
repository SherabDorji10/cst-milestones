import type { MilestoneYear } from '@/data/milestones';
import type { TransitionDirection } from '@/hooks/useTimelineNavigation';
import { cn } from '@/lib/cn';

interface YearDisplayProps {
  milestone: MilestoneYear;
  isTransitioning: boolean;
  direction: TransitionDirection;
}

export function YearDisplay({
  milestone,
  isTransitioning,
  direction,
}: YearDisplayProps) {
  return (
    <div className="text-center">
      <p
        className={cn(
          'font-sans text-[10px] tracking-ultra text-cst-gold-400/80 uppercase sm:text-xs',
          'transition-all duration-500',
          isTransitioning
            ? direction === 'forward'
              ? 'year-label-exit-forward'
              : direction === 'backward'
                ? 'year-label-exit-backward'
                : 'opacity-0'
            : 'year-label-enter',
        )}
      >
        CST&apos;s Journey
      </p>

      <h2
        className={cn(
          'mt-2 font-display text-7xl leading-none font-light tracking-wide text-cst-ivory sm:text-8xl md:text-9xl',
          'transition-all duration-500',
          isTransitioning
            ? direction === 'forward'
              ? 'year-display-exit-forward'
              : direction === 'backward'
                ? 'year-display-exit-backward'
                : 'opacity-0'
            : 'year-display-enter',
        )}
        aria-live="polite"
      >
        {milestone.year}
      </h2>
    </div>
  );
}
