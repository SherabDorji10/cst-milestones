import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';

interface TimelineNodeProps {
  year: number;
  isActive: boolean;
  isPast: boolean;
  onSelect: (year: number) => void;
}

export function TimelineNode({
  year,
  isActive,
  isPast,
  onSelect,
}: TimelineNodeProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isActive && buttonRef.current) {
      buttonRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [isActive]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => onSelect(year)}
      aria-label={`View year ${year}`}
      aria-current={isActive ? 'step' : undefined}
      className={cn(
        'group relative flex shrink-0 flex-col items-center gap-2 snap-center',
        'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'focus-visible:outline-offset-4',
        isActive ? 'scale-100' : 'scale-95 hover:scale-100',
      )}
    >
      {/* Node circle */}
      <span
        className={cn(
          'relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11',
          'border transition-all duration-500',
          isActive
            ? 'border-cst-gold-400 bg-cst-gold-400/15 shadow-[0_0_24px_rgba(212,175,55,0.25)]'
            : isPast
              ? 'border-cst-gold-400/40 bg-cst-gold-400/5 group-hover:border-cst-gold-400/60'
              : 'border-white/15 bg-white/5 group-hover:border-cst-gold-400/30 group-hover:bg-white/8',
        )}
        aria-hidden="true"
      >
        {isActive && (
          <span className="absolute inset-0 animate-pulse-slow rounded-full bg-cst-gold-400/10" />
        )}
        <span
          className={cn(
            'relative z-10 h-2 w-2 rounded-full transition-all duration-500',
            isActive
              ? 'h-2.5 w-2.5 bg-cst-gold-400'
              : isPast
                ? 'bg-cst-gold-400/60'
                : 'bg-white/30 group-hover:bg-cst-gold-400/50',
          )}
        />
      </span>

      {/* Year label */}
      <span
        className={cn(
          'font-sans text-xs tracking-wider transition-colors duration-500 sm:text-sm',
          isActive
            ? 'font-medium text-cst-gold-400'
            : isPast
              ? 'text-cst-ivory/60 group-hover:text-cst-ivory/80'
              : 'text-cst-ivory/40 group-hover:text-cst-ivory/60',
        )}
      >
        {year}
      </span>
    </button>
  );
}
