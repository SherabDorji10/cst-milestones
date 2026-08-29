import type { MilestoneYear } from '@/data/milestones';
import type { TransitionDirection } from '@/hooks/useTimelineNavigation';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

interface YearCardProps {
  milestone: MilestoneYear;
  isTransitioning: boolean;
  direction: TransitionDirection;
  onExplore?: (year: number) => void;
}

export function YearCard({
  milestone,
  isTransitioning,
  direction,
  onExplore,
}: YearCardProps) {
  const handleExplore = () => {
    onExplore?.(milestone.year);
  };

  return (
    <article
      className={cn(
        'glass-panel overflow-hidden rounded-sm',
        'transition-all duration-500',
        isTransitioning
          ? direction === 'forward'
            ? 'year-card-exit-forward'
            : direction === 'backward'
              ? 'year-card-exit-backward'
              : 'opacity-0'
          : 'year-card-enter',
      )}
      aria-labelledby={`year-card-title-${milestone.year}`}
    >
      <div className="grid gap-0 md:grid-cols-2">
        {/* Image placeholder — ready for real CST photographs */}
        <div
          className="relative aspect-[4/3] min-h-[200px] bg-cst-navy-800/80 md:aspect-auto md:min-h-[280px]"
          role="img"
          aria-label={`Photograph placeholder for ${milestone.year}`}
        >
          <div className="absolute inset-0 bhutan-pattern opacity-40" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-gradient-to-br from-cst-navy-700/40 via-transparent to-cst-navy-950/60"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
            <span
              className="font-display text-5xl font-light text-cst-gold-400/20"
              aria-hidden="true"
            >
              {milestone.year}
            </span>
            <span className="font-sans text-[10px] tracking-widest text-cst-ivory/30 uppercase">
              CST Archive — Coming Soon
            </span>
          </div>
          <div
            className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-cst-gold-400/20 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <span className="font-sans text-[10px] tracking-ultra text-cst-gold-400/60 uppercase">
            Placeholder Content
          </span>

          <h3
            id={`year-card-title-${milestone.year}`}
            className="mt-2 font-display text-2xl font-medium text-cst-ivory sm:text-3xl"
          >
            {milestone.title}
          </h3>

          <p className="mt-3 font-sans text-sm leading-relaxed text-cst-ivory/60 sm:text-base">
            {milestone.description}
          </p>

          {milestone.milestones.length > 0 && (
            <ul className="mt-4 space-y-1.5" aria-label="Placeholder milestones">
              {milestone.milestones.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-sans text-xs text-cst-ivory/45 sm:text-sm"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cst-gold-400/50" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6">
            <Button
              variant="outline"
              onClick={handleExplore}
              aria-label={`Explore year ${milestone.year} — coming in a future step`}
            >
              Explore Year
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
