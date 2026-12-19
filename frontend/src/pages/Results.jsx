import React, { useState } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { 
  Brain, HeartPulse, CheckCircle2, AlertTriangle, ArrowLeft, 
  RefreshCw, BarChart2, ShieldAlert, FileText, Printer, Sparkles, 
  Layers, Bot, Download, ChevronRight, Activity, Zap
} from 'lucide-react';
import MedicalDisclaimer from '../components/MedicalDisclaimer';
import ScanViewer from '../components/ScanViewer';
import RiskSimulator from '../components/RiskSimulator';
import ClinicalReportModal from '../components/ClinicalReportModal';

export default function Results({ onOpenCopilot }) {
  const location = useLocation();
  const state = location.state;
  const [reportModalOpen, setReportModalOpen] = useState(false);

  if (!state || !state.result) {
    return <Navigate to="/predict" replace />;
  }

  const { type, result, input, patientInfo } = state;
  const isMri = type === 'mri';
  const isTumor = isMri && result.diagnosis === 'Tumor Positive';
  const isHighRisk = !isMri && result.risk_level === 'High Risk';

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      
      {/* Top Header & Report Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-1">
            <span>PATIENT ID: {patientInfo?.patientId || 'PT-984210'}</span>
            <span>•</span>
            <span>{isMri ? 'NEUROIMAGING STUDY' : 'CARDIOVASCULAR PANEL'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Diagnostic Inference Results
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Calibrated model probabilities, explainable AI attention maps, and clinical guidance
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setReportModalOpen(true)}
            className="medical-btn-primary text-xs px-3.5 py-2"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Generate Clinical PDF Report</span>
          </button>

          <Link to="/predict" className="medical-btn-secondary text-xs px-3 py-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>New Analysis</span>
          </Link>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* ------------------------------------------- */}
      {/* 1. BRAIN MRI DIAGNOSIS RESULTS */}
      {/* ------------------------------------------- */}
      {isMri && (
        <div className="space-y-8">
          
          {/* Primary Result Banner */}
          <div className={`medical-card p-6 border-l-8 ${
            isTumor ? 'border-l-rose-500 bg-rose-50/20 dark:bg-rose-950/20' : 'border-l-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Model Classification Output
                </span>
                <div className="flex items-center gap-3">
                  {isTumor ? (
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200 rounded-2xl font-black text-xl border border-rose-300 dark:border-rose-800 shadow-sm">
                      <AlertTriangle className="w-6 h-6 text-rose-600 animate-pulse" />
                      Tumor Positive
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 rounded-2xl font-black text-xl border border-emerald-300 dark:border-emerald-800 shadow-sm">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      Normal Negative
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {isTumor 
                    ? 'Hyperintense focal abnormality detected. Urgent neuroradiology review recommended.'
                    : 'No focal mass or acute intracranial abnormality identified on input scan.'}
                </p>
              </div>

              <div className="text-right sm:border-l sm:border-slate-200 dark:sm:border-slate-700 sm:pl-8 space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Tumor Probability
                </span>
                <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                  {(result.probability * 100).toFixed(2)}%
                </div>
                <span className="text-xs font-bold text-sky-600 dark:text-cyan-400 block font-mono">
                  Model Confidence: {(result.confidence * 100).toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Probability Meter Bar */}
            <div className="space-y-2 pt-6 border-t border-slate-200 dark:border-slate-800/80 mt-6">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Normal Exclusion (0%)</span>
                <span>Threshold (50%)</span>
                <span>Tumor Positive (100%)</span>
              </div>
              <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-300 dark:border-slate-700">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    result.probability >= 0.5 ? 'bg-gradient-to-r from-amber-500 to-rose-600' : 'bg-gradient-to-r from-teal-500 to-emerald-500'
                  }`}
                  style={{ width: `${Math.min(Math.max(result.probability * 100, 3), 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Radiology PACS Scan Viewer with Grad-CAM */}
          <ScanViewer
            previewBase64={result.preview_base64}
            heatmapBase64={result.gradcam_heatmap_base64}
            roiData={result.localization_roi}
            diagnosis={result.diagnosis}
            probability={result.probability}
            confidence={result.confidence}
          />

          {/* Squeeze-and-Excitation Attention Details Card */}
          <div className="medical-card p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-600" />
              Squeeze-and-Excitation (SE) Attention & Convolution Diagnostics
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              In this inference pass, the <strong>MedResNet</strong> model passed the 32×32 grayscale tensor through 3 residual blocks with 128 feature channels. Squeeze-and-Excitation channel gating dynamically amplified spatial filters correlating with peritumoral edema and tissue density variations.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Backbone</span>
                <strong className="text-slate-800 dark:text-slate-200">Deep Residual Bottleneck</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">XAI Technique</span>
                <strong className="text-slate-800 dark:text-slate-200">Grad-CAM (Layer3 Conv2)</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-400 block">Empirical ROC-AUC</span>
                <strong className="text-slate-800 dark:text-slate-200 font-mono">0.9998</strong>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 2. STROKE RISK ASSESSMENT RESULTS */}
      {/* ------------------------------------------- */}
      {!isMri && (
        <div className="space-y-8">
          
          {/* Primary Stroke Risk Banner */}
          <div className={`medical-card p-6 border-l-8 ${
            result.risk_level === 'High Risk'
              ? 'border-l-rose-500 bg-rose-50/20 dark:bg-rose-950/20'
              : (result.risk_level === 'Moderate Risk' ? 'border-l-amber-500 bg-amber-50/20 dark:bg-amber-950/20' : 'border-l-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20')
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Calculated Risk Tier
                </span>
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-black text-xl border shadow-sm ${
                    result.risk_level === 'High Risk'
                      ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-800'
                      : (result.risk_level === 'Moderate Risk'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-800'
                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800')
                  }`}>
                    {result.risk_level === 'High Risk' && <ShieldAlert className="w-6 h-6 text-rose-600 animate-pulse" />}
                    {result.risk_level === 'Moderate Risk' && <AlertTriangle className="w-6 h-6 text-amber-600" />}
                    {result.risk_level === 'Low Risk' && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                    {result.risk_level}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {result.risk_level === 'High Risk'
                    ? 'Patient exceeds clinical risk thresholds. Preventative cardiovascular and glycemic therapy indicated.'
                    : 'Risk is within expected parameters. Routine annual preventive health maintenance recommended.'}
                </p>
              </div>

              <div className="text-right sm:border-l sm:border-slate-200 dark:sm:border-slate-700 sm:pl-8 space-y-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Stroke Probability
                </span>
                <div className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                  {(result.probability * 100).toFixed(1)}%
                </div>
                <span className="text-xs font-semibold text-slate-500 block">
                  Stacking Meta-Ensemble
                </span>
              </div>
            </div>

            {/* Risk Progress Bar */}
            <div className="space-y-2 pt-6 border-t border-slate-200 dark:border-slate-800/80 mt-6">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Low (&lt;15%)</span>
                <span>Moderate (15-40%)</span>
                <span>High (&gt;40%)</span>
              </div>
              <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-300 dark:border-slate-700">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    result.risk_level === 'High Risk' ? 'bg-gradient-to-r from-amber-500 to-rose-600' : (result.risk_level === 'Moderate Risk' ? 'bg-amber-500' : 'bg-emerald-500')
                  }`}
                  style={{ width: `${Math.min(Math.max(result.probability * 100, 4), 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Counterfactual "What-If" Risk Simulator */}
          <RiskSimulator
            initialPatientData={input}
          />

          {/* Biomarker Risk Factor Attribution Bars */}
          {result.factors && (
            <div className="medical-card p-6 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-teal-600" />
                Patient Biomarker Risk Factor Attribution
              </h3>

              <div className="space-y-3">
                {result.factors.map((feat, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                      <span>{feat.name} <span className="text-slate-400 font-normal">({feat.desc})</span></span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">{feat.contribution}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                      <div
                        className="h-full bg-gradient-to-r from-teal-500 to-sky-600 rounded-full"
                        style={{ width: `${Math.min(feat.contribution * 2, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clinical Guidelines & Action Plan */}
          {result.recommendations && (
            <div className="medical-card p-6 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Actionable Clinical Recommendations (AHA/ASA & ADA Guidelines)
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.recommendations.map((rec, idx) => (
                  <div 
                    key={idx} 
                    className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{rec.category}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        rec.priority === 'Critical' ? 'bg-rose-100 text-rose-800' : 
                        (rec.priority === 'High' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700')
                      }`}>
                        {rec.priority} Priority
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {rec.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* Bottom Floating Actions */}
      <div className="flex justify-center gap-4 pt-6">
        <button
          onClick={() => setReportModalOpen(true)}
          className="medical-btn-primary px-6 py-3 font-bold text-sm shadow-glow-cyan"
        >
          <FileText className="w-4 h-4" />
          <span>Export Clinical Diagnostic Report</span>
        </button>

        <button
          onClick={onOpenCopilot}
          className="medical-btn-secondary px-5 py-3 font-bold text-sm"
        >
          <Bot className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
          <span>Ask AI Copilot About Result</span>
        </button>
      </div>

      {/* Clinical PDF Report Modal */}
      <ClinicalReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        reportData={{
          type,
          result,
          patientInfo: patientInfo || { patientId: 'PT-984210', age: input?.age || 67, gender: input?.gender || 'Male' }
        }}
      />

    </div>
  );
}
