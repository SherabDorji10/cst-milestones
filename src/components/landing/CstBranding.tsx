import { SITE } from '@/data/site';
import { cn } from '@/lib/cn';

interface CstBrandingProps {
  className?: string;
}

export function CstBranding({ className }: CstBrandingProps) {
  return (
    <header
      className={cn(
        'flex items-center gap-4 opacity-0-start animate-fade-up',
        className,
      )}
      aria-label="College branding"
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center border border-cst-gold-400/30 bg-cst-navy-800/50 sm:h-14 sm:w-14"
        aria-hidden="true"
      >
        <span className="font-display text-lg font-semibold text-cst-gold-400 sm:text-xl">
          {SITE.collegeShort}
        </span>
      </div>

      <div className="flex flex-col gap-0.5">
        <span className="font-sans text-[10px] font-medium tracking-ultra text-cst-gold-400/80 uppercase sm:text-xs">
          Royal University of Bhutan
        </span>
        <span className="font-sans text-xs tracking-widest text-cst-ivory/50 uppercase sm:text-sm">
          {SITE.location}
        </span>
      </div>
    </header>
  );
}
