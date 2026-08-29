import { TIMELINE_END_YEAR, TIMELINE_START_YEAR, getYearProgress } from '@/data/milestones';
import { cn } from '@/lib/cn';

interface TimelineProgressProps {
  selectedYear: number;
  className?: string;
}

export function TimelineProgress({ selectedYear, className }: TimelineProgressProps) {
  const progress = getYearProgress(selectedYear);

  return (
    <div className={cn('w-full', className)} aria-label="Journey progress through timeline">
      <p className="mb-3 font-sans text-[10px] tracking-ultra text-cst-gold-400/70 uppercase sm:text-xs">
        Journey Progress
      </p>

      <div className="relative">
        {/* Track */}
        <div
          className="relative h-px w-full bg-white/10"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${progress}% through the journey`}
        >
          {/* Filled progress */}
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cst-gold-500/60 to-cst-gold-400 transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progress}%` }}
          />

          {/* Start node */}
          <span
            className="absolute top-1/2 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cst-gold-400/60 bg-cst-navy-900"
            aria-hidden="true"
          />

          {/* End node */}
          <span
            className="absolute top-1/2 right-0 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full border border-cst-gold-400/60 bg-cst-navy-900"
            aria-hidden="true"
          />

          {/* Current position indicator */}
          <span
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cst-gold-400 bg-cst-gold-400 shadow-[0_0_12px_rgba(212,175,55,0.4)] transition-[left] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ left: `${progress}%` }}
            aria-hidden="true"
          />
        </div>

        {/* Year labels */}
        <div className="mt-2 flex justify-between font-sans text-[10px] tracking-wider text-cst-ivory/35 sm:text-xs">
          <span>{TIMELINE_START_YEAR}</span>
          <span className="text-cst-gold-400/50">{progress}%</span>
          <span>{TIMELINE_END_YEAR}</span>
        </div>
      </div>
    </div>
  );
}
