import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

export default function MedicalDisclaimer() {
  return (
    <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/50 rounded-2xl p-4 flex items-start gap-3.5 text-amber-900 dark:text-amber-200 text-xs sm:text-sm backdrop-blur-md shadow-sm">
      <div className="p-1 rounded-lg bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5">
        <ShieldAlert className="w-4 h-4" />
      </div>
      <div className="space-y-0.5">
        <span className="font-bold text-amber-950 dark:text-amber-100 block">
          Clinical & Regulatory Research Notice
        </span>
        <p className="text-amber-800/90 dark:text-amber-300/80 leading-relaxed text-[11px] sm:text-xs">
          This system is intended for research, development, and AI diagnostic demonstration. Model predictions represent probabilistic inferences and must not be treated as a substitute for certified clinical judgment, formal pathology review, or physician-directed patient care decisions.
        </p>
      </div>
    </div>
  );
}
