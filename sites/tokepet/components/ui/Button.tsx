import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 focus-ring disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-bg hover:shadow-glow-sm hover:scale-[1.02] active:scale-[0.98]',
  secondary:
    'bg-bg-elev text-fg border border-border hover:border-border-bright hover:bg-bg-elev-2',
  ghost: 'text-fg-muted hover:text-fg',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

type CommonProps = { variant?: Variant; size?: Size; className?: string };

type ButtonOnlyProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type AnchorOnlyProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string };

export type ButtonProps = ButtonOnlyProps | AnchorOnlyProps;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, ...props }, ref) => {
    const cls = cn(base, variants[variant], sizes[size], className);
    if ('as' in props && props.as === 'a') {
      const { as: _as, ...rest } = props;
      return (
        <a ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...rest} />
      );
    }
    const { as: _as, ...rest } = props as ButtonOnlyProps;
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...rest} />
    );
  },
);

Button.displayName = 'Button';
