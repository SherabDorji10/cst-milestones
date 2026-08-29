import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface AppLayoutProps {
  children: ReactNode;
  className?: string;
}

export function AppLayout({ children, className }: AppLayoutProps) {
  return (
    <div className={cn('relative min-h-dvh overflow-hidden', className)}>
      {children}
    </div>
  );
}
