import { SITE } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { CstBranding } from '@/components/landing/CstBranding';
import { cn } from '@/lib/cn';

interface LandingHeroProps {
  onBeginJourney: () => void;
  className?: string;
}

export function LandingHero({ onBeginJourney, className }: LandingHeroProps) {
  return (
    <section
      className={cn(
        'relative flex min-h-dvh flex-col',
        className,
      )}
      aria-labelledby="landing-title"
    >
      <div className="flex flex-1 flex-col px-[var(--section-padding)] pt-8 pb-12 sm:pt-12">
        <CstBranding className="animate-delay-100" />

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="max-w-4xl">
            {/* Decorative top line */}
            <div
              className="dzong-line mx-auto mb-8 w-24 opacity-0-start animate-fade-in animate-delay-200 sm:mb-10 sm:w-32"
              aria-hidden="true"
            />

            {/* Main institution title */}
            <p
              className="mb-4 font-sans text-[10px] font-medium tracking-ultra text-cst-gold-400/90 uppercase opacity-0-start animate-fade-up animate-delay-300 sm:text-xs"
            >
              {SITE.collegeName}
            </p>

            {/* Hero years */}
            <h1
              id="landing-title"
              className="font-display text-5xl leading-none font-light tracking-wide text-cst-ivory opacity-0-start animate-fade-up animate-delay-400 sm:text-7xl md:text-8xl lg:text-9xl"
            >
              {SITE.heroYears}
            </h1>

            {/* Decorative divider */}
            <div
              className="mx-auto my-6 flex items-center justify-center gap-4 opacity-0-start animate-fade-in animate-delay-500 sm:my-8"
              aria-hidden="true"
            >
              <span className="h-px w-8 bg-cst-gold-400/30" />
              <span className="font-display text-lg text-cst-gold-400/60">✦</span>
              <span className="h-px w-8 bg-cst-gold-400/30" />
            </div>

            {/* Supporting tagline */}
            <p
              className="mx-auto max-w-xl font-display text-lg leading-relaxed font-light text-cst-ivory/70 italic opacity-0-start animate-fade-up animate-delay-600 sm:text-xl md:text-2xl"
            >
              {SITE.tagline}
            </p>

            {/* CTA */}
            <div className="mt-10 opacity-0-start animate-fade-up animate-delay-700 sm:mt-12">
              <Button onClick={onBeginJourney} aria-label={SITE.ctaLabel}>
                {SITE.ctaLabel}
              </Button>
            </div>

            {/* Foundation Day indicator */}
            <p
              className="mt-8 font-sans text-xs tracking-widest text-cst-ivory/40 uppercase opacity-0-start animate-fade-in animate-delay-800 sm:mt-10"
            >
              {SITE.eventLabel}
            </p>
          </div>
        </div>

        {/* Bottom accent */}
        <div
          className="mx-auto mt-auto h-16 w-px bg-gradient-to-b from-cst-gold-400/20 to-transparent opacity-0-start animate-fade-in animate-delay-800"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
