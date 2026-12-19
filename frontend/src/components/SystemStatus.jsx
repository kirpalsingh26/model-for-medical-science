import React from 'react';
import { Activity, CheckCircle2, AlertCircle } from 'lucide-react';
import { useHealth } from '../hooks/useHealth';

export default function SystemStatus() {
  const { health, loading } = useHealth(15000);

  if (loading) {
    return (
      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-[11px] text-slate-500">
        <Activity className="w-3 h-3 animate-spin text-sky-500" />
        <span className="hidden sm:inline">Checking AI Engine...</span>
      </div>
    );
  }

  const isHealthy = health?.system_status === 'HEALTHY' || health?.status === 'online' || health?.status === 'READY';

  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 border rounded-full text-[11px] font-semibold transition-colors ${
      isHealthy 
        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-700 dark:text-emerald-300' 
        : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80 text-rose-700 dark:text-rose-300'
    }`}>
      {isHealthy ? (
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
      ) : (
        <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
      )}
      <span className="hidden sm:inline">{isHealthy ? 'AI Engine Ready' : 'Inference Standby'}</span>
    </div>
  );
}
