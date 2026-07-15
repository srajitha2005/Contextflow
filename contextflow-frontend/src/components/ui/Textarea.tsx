import React from 'react';
import { cn } from '../../utils';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-[14px] border-2 bg-input px-4 py-3 text-sm transition-all duration-200 shadow-sm resize-y",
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
Textarea.displayName = "Textarea";

export { Textarea };
