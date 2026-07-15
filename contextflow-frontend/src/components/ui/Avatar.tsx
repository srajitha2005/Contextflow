import React from 'react';
import { cn } from '../../utils';

interface AvatarProps {
  name?: string;
  url?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isOnline?: boolean;
  showStatus?: boolean;
  className?: string;
}

export function Avatar({ 
  name, 
  url, 
  size = 'md', 
  isOnline = false, 
  showStatus = false,
  className 
}: AvatarProps) {
  
  const sizeClasses = {
    sm: 'h-6 w-6 text-[10px]',
    md: 'h-8 w-8 text-xs',
    lg: 'h-12 w-12 text-sm',
    xl: 'h-24 w-24 text-3xl border-4'
  };

  const statusSizeClasses = {
    sm: 'h-1.5 w-1.5',
    md: 'h-2 w-2',
    lg: 'h-3 w-3',
    xl: 'h-5 w-5 border-2'
  };

  const getInitials = (name?: string) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className={cn("relative inline-block", className)}>
      <div 
        className={cn(
          "rounded-full flex items-center justify-center font-bold text-white shadow-sm border border-card overflow-hidden",
          !url && "bg-gradient-to-br from-primary to-accent",
          sizeClasses[size]
        )}
      >
        {url ? (
          <img src={url} alt={name || 'Avatar'} className="h-full w-full object-cover" />
        ) : (
          <span>{getInitials(name)}</span>
        )}
      </div>
      
      {showStatus && (
        <span 
          className={cn(
            "absolute bottom-0 right-0 rounded-full ring-2 ring-card block",
            isOnline ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-500",
            statusSizeClasses[size]
          )} 
          title={isOnline ? "Online" : "Offline"}
        />
      )}
    </div>
  );
}
