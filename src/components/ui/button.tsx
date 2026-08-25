import * as React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'inverse' | 'tertiary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, iconLeft, iconRight, children, disabled, ...props }, ref) => {
    
    // Map legacy variants to new DS variants
    const resolvedVariant = variant === 'ghost' ? 'tertiary' : variant === 'danger' ? 'primary' : variant;

    // DS base classes mapping
    const baseClasses = "font-display font-medium tracking-snug rounded-sm border inline-flex items-center justify-center gap-3 cursor-pointer no-underline whitespace-nowrap leading-tight transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-38 disabled:pointer-events-none";
    
    const sizeClasses = {
      sm: 'text-sm px-[15px] py-[9px] min-h-[38px]',
      md: 'text-base px-[22px] py-[13px] min-h-[46px]',
      lg: 'text-lg px-[30px] py-[16px] min-h-[54px]',
    };

    const variantClasses = {
      primary: 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] border-transparent hover:bg-[var(--btn-primary-bg-hover)] active:bg-[var(--btn-primary-bg-active)] active:text-[var(--btn-primary-fg-active)] focus-visible:outline-[var(--focus-ring)]',
      secondary: 'bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-fg)] border-[var(--btn-secondary-border)] hover:bg-[var(--btn-secondary-bg-hover)] hover:border-[var(--btn-secondary-border-hover)] active:bg-[var(--btn-secondary-bg-active)] focus-visible:outline-[var(--focus-ring)]',
      inverse: 'bg-[var(--btn-inverse-bg)] text-[var(--btn-inverse-fg)] border-[var(--btn-inverse-border)] hover:bg-[var(--btn-inverse-bg-hover)] hover:border-[var(--btn-inverse-border-hover)] active:bg-[var(--btn-inverse-bg-active)] focus-visible:outline-[var(--focus-ring-inverse)]',
      tertiary: 'bg-transparent text-[var(--btn-tertiary-fg)] border-b border-transparent hover:border-current hover:text-[var(--btn-tertiary-fg-hover)] px-0 min-h-0 rounded-none focus-visible:outline-[var(--focus-ring)]',
      ghost: '',
      danger: ''
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={cn(
          baseClasses,
          sizeClasses[size],
          variantClasses[resolvedVariant],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {!isLoading && iconLeft}
        {children}
        {iconRight}
      </button>
    );
  }
);
Button.displayName = 'Button';

