import { cn } from '@/lib/cn';

interface LandingBackgroundProps {
  className?: string;
}

export function LandingBackground({ className }: LandingBackgroundProps) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden="true"
      style={{ zIndex: 'var(--z-background)' }}
    >
      {/* Base gradient atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-cst-navy-900 via-cst-navy-950 to-cst-navy-950" />

      {/* Subtle Bhutanese diamond pattern */}
      <div className="bhutan-pattern absolute inset-0 opacity-60" />

      {/* Radial light — education / enlightenment */}
      <div
        className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 animate-pulse-slow rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Architecture-inspired vertical lines (dzong columns) */}
      <div className="absolute inset-0 flex justify-center gap-[8vw] opacity-[0.04]">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-px bg-gradient-to-b from-transparent via-cst-gold-400 to-transparent"
          />
        ))}
      </div>

      {/* Technology grid — subtle circuit/network feel */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="tech-grid"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cst-gold-400"
            />
            <circle
              cx="0"
              cy="0"
              r="1.5"
              fill="currentColor"
              className="text-cst-gold-400"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tech-grid)" />
      </svg>

      {/* Time — orbital ring elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className="h-[min(90vw,700px)] w-[min(90vw,700px)] animate-orbit rounded-full border border-cst-gold-400/5"
          style={{ animationDuration: '60s' }}
        />
        <div
          className="absolute inset-8 animate-orbit rounded-full border border-white/5"
          style={{ animationDuration: '45s', animationDirection: 'reverse' }}
        />
      </div>

      {/* Floating particles — technology nodes */}
      <div className="absolute inset-0">
        {[
          { top: '15%', left: '10%', delay: '0s', size: '4px' },
          { top: '25%', left: '85%', delay: '2s', size: '3px' },
          { top: '70%', left: '20%', delay: '4s', size: '5px' },
          { top: '60%', left: '75%', delay: '1s', size: '3px' },
          { top: '40%', left: '50%', delay: '3s', size: '2px' },
          { top: '80%', left: '60%', delay: '5s', size: '4px' },
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute animate-drift rounded-full bg-cst-gold-400/30"
            style={{
              top: particle.top,
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Mountain silhouette — Bhutan landscape hint */}
      <svg
        className="absolute right-0 bottom-0 left-0 h-32 w-full opacity-[0.06] sm:h-48"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,120 L0,80 L120,40 L240,70 L360,20 L480,55 L600,10 L720,45 L840,25 L960,60 L1080,15 L1200,50 L1320,30 L1440,65 L1440,120 Z"
          fill="currentColor"
          className="text-cst-navy-700"
        />
        <path
          d="M0,120 L0,95 L200,70 L400,90 L600,60 L800,85 L1000,55 L1200,80 L1440,65 L1440,120 Z"
          fill="currentColor"
          className="text-cst-navy-600"
        />
      </svg>

      {/* Vignette for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-cst-navy-950 via-transparent to-cst-navy-950/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-cst-navy-950/80 via-transparent to-cst-navy-950/80" />
    </div>
  );
}
