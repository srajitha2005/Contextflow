import React from 'react';
import { Dialog } from './Dialog';
import { Button } from './Button';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onConfirm: () => void;
  isConfirming?: boolean;
  confirmText?: string;
  cancelText?: string;
  variant?: 'destructive' | 'default';
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
  isConfirming = false,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'destructive'
}: ConfirmDialogProps) {
  return (
    <Dialog 
      open={open} 
      onOpenChange={onOpenChange} 
      title={title}
      description=""
    >
      <div className="pt-2 pb-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-full flex-shrink-0 ${variant === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="flex flex-col gap-1.5 pt-1">
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => onOpenChange(false)}
          disabled={isConfirming}
        >
          {cancelText}
        </Button>
        <Button 
          type="button" 
          variant={variant} 
          onClick={onConfirm}
          disabled={isConfirming}
        >
          {isConfirming ? (
            <div className="flex items-center gap-2">
              <span className="animate-spin inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
              Processing...
            </div>
          ) : (
            confirmText
          )}
        </Button>
      </div>
    </Dialog>
  );
}
