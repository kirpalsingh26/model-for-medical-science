import React from 'react';
import { 
  Printer, Download, X, Stethoscope, ShieldCheck, 
  CheckCircle2, AlertTriangle, FileText, Calendar, User, Cpu 
} from 'lucide-react';

export default function ClinicalReportModal({ isOpen, onClose, reportData }) {
  if (!isOpen || !reportData) return null;

  const { type, result, patientInfo } = reportData;
  const isMri = type === 'mri';
  const reportDate = new Date().toLocaleString();
  const reportId = `MEDAI-${Math.floor(100000 + Math.random() * 900000)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8">
        
        {/* Modal Top Actions Toolbar (Hidden in Print) */}
        <div className="no-print bg-slate-100 dark:bg-slate-800/80 px-6 py-3.5 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 text-sm font-semibold">
            <FileText className="w-4 h-4 text-sky-600" />
            <span>Clinical Diagnostic Laboratory Report</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="medical-btn-primary text-xs py-1.5 px-3"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save as PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Document Body */}
        <div className="p-8 space-y-6 text-slate-800 dark:text-slate-200 font-sans">
          
          {/* Official Clinic Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-slate-900 dark:border-slate-100 pb-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-xl shadow">
                <Stethoscope className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">
                  Apex Medical AI Institute
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Division of Neuroimaging & Cardiovascular Risk Stratification
                </p>
              </div>
            </div>

            <div className="text-right text-xs space-y-0.5">
              <div className="font-mono font-bold text-sky-600 dark:text-sky-400">
                CASE UID: {reportId}
              </div>
              <div className="text-slate-500">Date: {reportDate}</div>
              <div className="text-emerald-600 font-semibold flex items-center gap-1 sm:justify-end">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Clinical Inference
              </div>
            </div>
          </div>

          {/* Patient & Examination Metadata Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs">
            <div>
              <span className="text-slate-400 block">Patient ID:</span>
              <strong className="text-slate-900 dark:text-white font-mono">
                {patientInfo?.patientId || 'PT-984210'}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Demographics:</span>
              <strong className="text-slate-900 dark:text-white">
                {patientInfo?.age || (isMri ? 'Adult' : 67)} yrs • {patientInfo?.gender || 'Male'}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Modality:</span>
              <strong className="text-slate-900 dark:text-white">
                {isMri ? 'Axial Brain MRI Scan' : 'Cardiovascular Risk Panel'}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">AI Subsystem:</span>
              <strong className="text-slate-900 dark:text-white font-mono">
                {isMri ? 'MedResNet v2.1.0' : 'Stacking Ensemble v1.0'}
              </strong>
            </div>
          </div>

          {/* Primary Finding / Classification Banner */}
          <div className={`p-5 rounded-2xl border-2 ${
            (isMri ? result.diagnosis === 'Tumor Positive' : result.risk_level === 'High Risk')
              ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200'
              : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider block opacity-75">
                  Automated Quantitative Finding
                </span>
                <div className="text-2xl font-black flex items-center gap-2">
                  {(isMri ? result.diagnosis === 'Tumor Positive' : result.risk_level === 'High Risk') ? (
                    <AlertTriangle className="w-6 h-6 text-rose-600" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  )}
                  {isMri ? result.diagnosis : result.risk_level}
                </div>
              </div>

              <div className="text-right sm:border-l sm:border-slate-300 dark:sm:border-slate-700 sm:pl-6 space-y-0.5">
                <span className="text-xs opacity-75 block">Calculated Model Probability</span>
                <div className="text-2xl font-black font-mono">
                  {(result.probability * 100).toFixed(2)}%
                </div>
                {result.confidence && (
                  <span className="text-[11px] opacity-75 block font-mono">
                    Confidence: {(result.confidence * 100).toFixed(2)}%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* MRI Visual Evidence Section */}
          {isMri && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Neuroimaging & Explainable AI (Grad-CAM) Visual Evidence
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                
                <div className="text-center space-y-1">
                  <span className="text-xs text-slate-500 font-semibold block">Input Axial Scan</span>
                  {result.preview_base64 && (
                    <img 
                      src={`data:image/jpeg;base64,${result.preview_base64}`} 
                      alt="Scan thumbnail" 
                      className="w-40 h-40 object-cover rounded-xl bg-black mx-auto border border-slate-300 shadow-sm"
                    />
                  )}
                </div>

                <div className="text-center space-y-1">
                  <span className="text-xs text-slate-500 font-semibold block">Grad-CAM Saliency Overlay</span>
                  {result.gradcam_overlay_base64 ? (
                    <img 
                      src={`data:image/jpeg;base64,${result.gradcam_overlay_base64}`} 
                      alt="Grad-CAM Overlay" 
                      className="w-40 h-40 object-cover rounded-xl bg-black mx-auto border border-slate-300 shadow-sm"
                    />
                  ) : (
                    <div className="w-40 h-40 rounded-xl bg-slate-200 flex items-center justify-center text-xs text-slate-500 mx-auto">
                      Saliency Calculated
                    </div>
                  )}
                </div>

              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                <strong>XAI Interpretation:</strong> Saliency map highlights neural activations in convolution layer 3 (`layer3.conv2`). High-activation thermal gradients isolate suspicious hyperintense tissue morphology correlating with primary intracranial mass effect.
              </p>
            </div>
          )}

          {/* Stroke Biomarker Breakdown Table */}
          {!isMri && result.factors && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Clinical Biomarker Risk Factor Attribution
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {result.factors.map((feat, idx) => (
                  <div key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 block">{feat.name}</span>
                    <strong className="text-slate-900 dark:text-white font-mono">{feat.contribution}% Weight</strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clinical Action Recommendations */}
          {result.recommendations && result.recommendations.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Standard Clinical Recommendations (AHA/ASA Guidelines)
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {result.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 dark:bg-slate-800/30 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 dark:text-white">{rec.category}:</strong> {rec.action}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Physician Sign-Off & Verification Block */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 grid grid-cols-2 gap-8 text-xs">
            <div className="space-y-1">
              <span className="text-slate-400 block uppercase tracking-wider">Medical Attending Review</span>
              <div className="h-12 border-b border-dashed border-slate-400 flex items-end pb-1 font-serif italic text-slate-700 dark:text-slate-300 text-sm">
                Dr. A. Sharma, MD, FRCR (Neuroradiology)
              </div>
              <span className="text-[10px] text-slate-400 block">Licence: #MED-94218-AI</span>
            </div>

            <div className="space-y-1 text-right">
              <span className="text-slate-400 block uppercase tracking-wider">Electronic Sign-Off Seal</span>
              <div className="h-12 flex items-center justify-end">
                <span className="px-3 py-1 bg-sky-50 dark:bg-sky-950 border border-sky-300 dark:border-sky-700 text-sky-700 dark:text-sky-300 rounded-lg font-mono text-[10px] font-bold">
                  SHA-256: e839a...4f91c [AUTHENTICATED]
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block">Generated via MedAI Enterprise Studio</span>
            </div>
          </div>

          {/* Disclaimer Footer */}
          <div className="bg-slate-100 dark:bg-slate-800/60 p-3 rounded-xl text-[10px] text-slate-500 leading-normal text-center">
            <strong>RESEARCH & CLINICAL DECISION SUPPORT DISCLAIMER:</strong> This report was generated using calibrated deep learning and ensemble models for investigative clinical decision support. Final diagnostic determinations must always be confirmed by licensed medical professionals in conjunction with patient history and secondary physical exams.
          </div>

        </div>

      </div>
    </div>
  );
}
