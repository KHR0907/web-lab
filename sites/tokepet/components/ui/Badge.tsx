import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Badge({
  children,
  variant = 'soft',
  className,
}: {
  children: ReactNode;
  variant?: 'soft' | 'outline';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-mono uppercase tracking-wider',
        variant === 'soft' && 'bg-accent-soft text-accent',
        variant === 'outline' && 'border border-border-bright text-fg-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
