import React from 'react';
import { cn } from '../../utils';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
      <label
      ref={ref}
      className={cn(
        "text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1.5 block",
        "text-[var(--modal-label,var(--foreground))]",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = 'Label';
