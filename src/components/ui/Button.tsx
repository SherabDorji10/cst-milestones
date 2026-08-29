import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'outline' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'group relative overflow-hidden',
    'px-8 py-4 sm:px-10 sm:py-4',
    'font-sans text-sm font-medium tracking-widest uppercase',
    'text-cst-navy-900 bg-cst-gold-400',
    'border border-cst-gold-400/80',
    'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
    'hover:bg-cst-gold-300 hover:border-cst-gold-300',
    'hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]',
    'hover:tracking-ultra',
    'active:scale-[0.98]',
    'focus-visible:outline-offset-4',
  ].join(' '),
  outline: [
    'px-6 py-3 sm:px-8',
    'font-sans text-xs font-medium tracking-widest uppercase sm:text-sm',
    'text-cst-gold-400 bg-transparent',
    'border border-cst-gold-400/40',
    'transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
    'hover:border-cst-gold-400 hover:bg-cst-gold-400/10',
    'hover:shadow-[0_0_20px_rgba(212,175,55,0.08)]',
    'active:scale-[0.98]',
    'focus-visible:outline-offset-4',
  ].join(' '),
  ghost: [
    'px-4 py-2',
    'font-sans text-xs tracking-widest uppercase',
    'text-cst-ivory/60 hover:text-cst-ivory',
    'transition-colors duration-300',
  ].join(' '),
};

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(variantStyles[variant], className)}
      {...props}
    >
      {variant === 'primary' && (
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
