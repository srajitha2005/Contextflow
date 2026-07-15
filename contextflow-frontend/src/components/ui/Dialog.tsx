import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, title, description, children }: DialogProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" style={{ isolation: 'isolate' }}>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0" 
            style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
            onClick={() => onOpenChange(false)} 
          />
          
          {/* Dialog Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-[101] w-full max-w-2xl max-h-[90vh] flex flex-col rounded-[24px] shadow-2xl ring-1 overflow-hidden"
            style={{ 
              backgroundColor: 'var(--modal-bg)',
              borderColor: 'var(--modal-border)',
            }}
          >
            <div className="flex-shrink-0 flex items-start justify-between p-6 pb-4 border-b" style={{ borderColor: 'var(--modal-border)' }}>
              <div className="pr-6">
                <h2 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--modal-heading)' }}>{title}</h2>
                {description && (
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--modal-text-muted)' }}>{description}</p>
                )}
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="rounded-full p-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2"
                style={{ backgroundColor: 'var(--modal-surface)', color: 'var(--modal-text-muted)' }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-hidden flex flex-col">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
