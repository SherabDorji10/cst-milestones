import type { UseTimelineNavigationReturn } from '@/hooks/useTimelineNavigation';
import { SITE } from '@/data/site';
import { getMilestoneByYear } from '@/data/milestones';
import { TimelineNode } from '@/components/timeline/TimelineNode';
import { TimelineProgress } from '@/components/timeline/TimelineProgress';
import { TimelineNavigation } from '@/components/timeline/TimelineNavigation';
import { YearDisplay } from '@/components/timeline/YearDisplay';
import { YearCard } from '@/components/timeline/YearCard';
import { cn } from '@/lib/cn';

type TimelineProps = UseTimelineNavigationReturn & {
  className?: string;
};

export function Timeline({
  selectedYear,
  displayYear,
  isTransitioning,
  direction,
  canGoPrevious,
  canGoNext,
  goToYear,
  goPrevious,
  goNext,
  years,
  className,
}: TimelineProps) {
  const milestone = getMilestoneByYear(displayYear);

  if (!milestone) return null;

  return (
    <div className={cn('flex min-h-dvh flex-col', className)}>
      {/* Header */}
      <header className="px-[var(--section-padding)] pt-8 pb-4 text-center sm:pt-10">
        <p className="font-sans text-[10px] tracking-ultra text-cst-gold-400/90 uppercase sm:text-xs">
          {SITE.collegeShort} • A Decade of Excellence
        </p>
        <h1 className="mt-2 font-display text-2xl font-light tracking-wide text-cst-ivory sm:text-3xl md:text-4xl">
          {SITE.heroYears}
        </h1>
        <div className="dzong-line mx-auto mt-4 w-20" aria-hidden="true" />
      </header>

      {/* Horizontal timeline rail */}
      <div className="relative px-[var(--section-padding)] py-4">
        <div
          className="timeline-scroll overflow-x-auto pb-2"
          role="tablist"
          aria-label="Timeline years"
        >
          <div className="relative mx-auto flex min-w-max items-center justify-center gap-0 px-4 sm:gap-1 md:gap-2">
            {/* Connecting line */}
            <div
              className="pointer-events-none absolute top-5 right-8 left-8 h-px bg-gradient-to-r from-white/5 via-white/15 to-white/5 sm:top-[22px]"
              aria-hidden="true"
            />

            {/* Progress along the rail */}
            <div
              className="pointer-events-none absolute top-5 left-8 h-px origin-left bg-gradient-to-r from-cst-gold-400/50 to-cst-gold-400/20 transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-[22px]"
              style={{
                width: `calc((100% - 4rem) * ${(selectedYear - years[0]) / (years.length - 1)})`,
              }}
              aria-hidden="true"
            />

            {years.map((year) => (
              <TimelineNode
                key={year}
                year={year}
                isActive={year === selectedYear}
                isPast={year < selectedYear}
                onSelect={goToYear}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="px-[var(--section-padding)] pb-6">
        <TimelineProgress selectedYear={selectedYear} />
      </div>

      {/* Main year display + card */}
      <main className="flex flex-1 flex-col px-[var(--section-padding)] pb-8">
        <YearDisplay
          milestone={milestone}
          isTransitioning={isTransitioning}
          direction={direction}
        />

        <div className="mx-auto mt-8 w-full max-w-5xl">
          <YearCard
            milestone={milestone}
            isTransitioning={isTransitioning}
            direction={direction}
          />
        </div>

        <div className="mx-auto mt-8 w-full max-w-5xl">
          <TimelineNavigation
            onPrevious={goPrevious}
            onNext={goNext}
            canGoPrevious={canGoPrevious}
            canGoNext={canGoNext}
          />
        </div>
      </main>
    </div>
  );
}
