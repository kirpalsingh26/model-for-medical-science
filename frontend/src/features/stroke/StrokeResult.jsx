import React from 'react';
import { AlertCircle, CheckCircle2, TrendingUp, Info } from 'lucide-react';
import { formatPercent } from '../../utils/formatters';

export default function StrokeResult({ result }) {
  if (!result) return null;

  const isHighRisk = result.risk_level === 'High Risk';

  return (
    <div className="space-y-6">
      {/* Risk Banner */}
      <div className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${
        isHighRisk 
          ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-100'
          : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-100'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${isHighRisk ? 'bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-300' : 'bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300'}`}>
            {isHighRisk ? <AlertCircle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider font-mono font-semibold opacity-75">
              Cerebrovascular Event Risk Level
            </span>
            <h2 className="text-xl font-bold">{result.risk_level}</h2>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">Calculated Probability</span>
          <span className="text-2xl font-black font-mono">
            {formatPercent(result.probability)}
          </span>
        </div>
      </div>

      {/* Feature Contributions Chart */}
      {result.feature_contributions && (
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-500" />
              Primary Risk Factor Contributions
            </h3>
            <span className="text-xs text-slate-500 font-mono">Stacking Ensemble Weights</span>
          </div>

          <div className="space-y-3">
            {result.feature_contributions.map((feat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>{feat.feature}</span>
                  <span className="font-mono">{(feat.importance * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full"
                    style={{ width: `${Math.min(feat.importance * 100 * 2, 100)}%` }}
                  />
                </div>
                {feat.description && (
                  <p className="text-[10px] text-slate-400 dark:text-slate-500">{feat.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
