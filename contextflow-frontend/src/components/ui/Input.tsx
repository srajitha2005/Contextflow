import React from 'react';
import { cn } from '../../utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-[14px] border-2 bg-input px-4 py-2 text-sm transition-all duration-200 shadow-sm",
          "border-[var(--input-border)] text-foreground placeholder:text-[var(--modal-placeholder,var(--muted-foreground))]",
          "hover:border-[var(--modal-input-hover)] hover:-translate-y-[1px] hover:shadow-md",
          "focus-visible:outline-none focus-visible:ring-[4px] focus-visible:ring-[var(--ring)] focus-visible:border-[var(--modal-input-focus)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
