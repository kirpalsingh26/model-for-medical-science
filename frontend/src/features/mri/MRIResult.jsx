import React from 'react';
import { AlertCircle, CheckCircle2, ShieldCheck, Activity } from 'lucide-react';
import ScanViewer from './ScanViewer';
import { formatPercent } from '../../utils/formatters';

export default function MRIResult({ result, onReset }) {
  if (!result) return null;

  const isTumor = result.diagnosis === 'Tumor Positive';

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${
        isTumor 
          ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-100'
          : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-100'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${isTumor ? 'bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-300' : 'bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300'}`}>
            {isTumor ? <AlertCircle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider font-mono font-semibold opacity-75">
              PyTorch MedResNet Diagnostic Result
            </span>
            <h2 className="text-xl font-bold">{result.diagnosis}</h2>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">Class Probability</span>
          <span className="text-2xl font-black font-mono">
            {formatPercent(result.probability)}
          </span>
        </div>
      </div>

      {/* Interactive Scan PACS Visualizer */}
      <ScanViewer
        previewBase64={result.preview_base64}
        heatmapBase64={result.gradcam_heatmap_base64}
        roiData={result.localization_roi}
        diagnosis={result.diagnosis}
        probability={result.probability}
        confidence={result.confidence}
      />
    </div>
  );
}
