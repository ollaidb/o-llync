import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'destructive';
  children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <div
        className={cn(
          'badge',
          {
            'badge-primary': variant === 'primary',
            'badge-secondary': variant === 'secondary',
            'badge-success': variant === 'success',
            'badge-warning': variant === 'warning',
            'badge-destructive': variant === 'destructive',
          },
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
