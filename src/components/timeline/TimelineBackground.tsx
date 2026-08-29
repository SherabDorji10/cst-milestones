import { getMilestoneByYear } from '@/data/milestones';
import { cn } from '@/lib/cn';

interface TimelineBackgroundProps {
  selectedYear: number;
  className?: string;
}

export function TimelineBackground({ selectedYear, className }: TimelineBackgroundProps) {
  const milestone = getMilestoneByYear(selectedYear);
  const hue = milestone?.themeHue ?? 220;

  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden="true"
      style={{ zIndex: 'var(--z-background)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cst-navy-900 via-cst-navy-950 to-cst-navy-950" />

      {/* Year-aware atmospheric tint */}
      <div
        className="absolute inset-0 transition-[background] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 30%, hsla(${hue}, 45%, 25%, 0.35) 0%, transparent 70%)`,
        }}
      />

      <div className="bhutan-pattern absolute inset-0 opacity-50" />

      {/* Subtle vertical depth lines */}
      <div className="absolute inset-0 flex justify-center gap-[12vw] opacity-[0.03]">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="w-px bg-gradient-to-b from-transparent via-cst-gold-400 to-transparent"
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-cst-navy-950 via-transparent to-cst-navy-950/60" />
    </div>
  );
}
