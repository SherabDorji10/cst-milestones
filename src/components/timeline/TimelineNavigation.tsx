import { cn } from '@/lib/cn';

interface TimelineNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  className?: string;
}

export function TimelineNavigation({
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
  className,
}: TimelineNavigationProps) {
  return (
    <nav
      className={cn('flex items-center justify-between gap-4', className)}
      aria-label="Year navigation"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className={cn(
          'group flex items-center gap-2 font-sans text-xs tracking-widest uppercase transition-all duration-300 sm:text-sm',
          canGoPrevious
            ? 'text-cst-ivory/70 hover:text-cst-gold-400'
            : 'cursor-not-allowed text-cst-ivory/20',
        )}
        aria-label="Previous year"
      >
        <span
          className={cn(
            'transition-transform duration-300',
            canGoPrevious && 'group-hover:-translate-x-1',
          )}
          aria-hidden="true"
        >
          ←
        </span>
        <span className="hidden sm:inline">Previous Year</span>
        <span className="sm:hidden">Prev</span>
      </button>

      <span className="hidden font-sans text-[10px] tracking-wider text-cst-ivory/25 uppercase md:inline">
        Use ← → keys
      </span>

      <button
        type="button"
        onClick={onNext}
        disabled={!canGoNext}
        className={cn(
          'group flex items-center gap-2 font-sans text-xs tracking-widest uppercase transition-all duration-300 sm:text-sm',
          canGoNext
            ? 'text-cst-ivory/70 hover:text-cst-gold-400'
            : 'cursor-not-allowed text-cst-ivory/20',
        )}
        aria-label="Next year"
      >
        <span className="hidden sm:inline">Next Year</span>
        <span className="sm:hidden">Next</span>
        <span
          className={cn(
            'transition-transform duration-300',
            canGoNext && 'group-hover:translate-x-1',
          )}
          aria-hidden="true"
        >
          →
        </span>
      </button>
    </nav>
  );
}
