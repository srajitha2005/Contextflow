import React from 'react';
import { cn } from '../../utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <select
        className={cn(
          "flex h-12 w-full rounded-[14px] border-2 bg-input px-4 py-2 text-sm transition-all duration-200 shadow-sm",
          "border-[var(--input-border)] text-foreground placeholder:text-[var(--modal-placeholder,var(--muted-foreground))]",
          "hover:border-[var(--modal-input-hover)] hover:-translate-y-[1px] hover:shadow-md",
          "focus:outline-none focus:ring-[4px] focus:ring-[var(--ring)] focus:border-[var(--modal-input-focus)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </select>
    );
  }
);
Select.displayName = 'Select';
