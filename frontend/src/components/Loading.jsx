import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading({ message = 'Processing clinical inference...', size = 'default' }) {
  const sizeClasses = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  return (
    <div className="flex flex-col items-center justify-center p-6 gap-3 text-slate-500 dark:text-slate-400">
      <Loader2 className={`${sizeClasses} animate-spin text-sky-500`} />
      {message && <p className="text-sm font-medium animate-pulse">{message}</p>}
    </div>
  );
}
