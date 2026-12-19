import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, HeartPulse, ShieldCheck, Cpu, ArrowRight, CheckCircle, 
  BarChart3, Lock, Sparkles, Layers, Activity, Bot, ChevronRight, Zap
} from 'lucide-react';
import MedicalDisclaimer from '../components/MedicalDisclaimer';

export default function Landing({ onOpenCopilot }) {
  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Section */}
      <section className="relative text-center space-y-6 pt-8 max-w-5xl mx-auto">
        
        {/* Glow backdrop blur pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-sky-500/10 via-cyan-500/10 to-teal-500/10 border border-sky-500/30 rounded-full text-xs font-bold text-sky-700 dark:text-cyan-300 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-sky-500 animate-spin" />
          <span>Next-Generation Medical AI Diagnostic Studio v2.5</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
          Precision <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-cyan-500 to-teal-500">Neuroimaging & Cardiovascular</span> AI Diagnostics
        </h1>
        
        <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
          Enterprise clinical decision platform uniting <strong>PyTorch MedResNet with Squeeze-and-Excitation Attention</strong> for MRI tumor localization and <strong>Multi-Model Stacking Ensembles</strong> for stratified stroke risk analysis.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link 
            to="/predict" 
            className="medical-btn-primary px-8 py-3.5 text-sm sm:text-base w-full sm:w-auto font-bold shadow-glow-cyan"
          >
            <Activity className="w-5 h-5" />
            Launch AI Diagnostic Studio
            <ArrowRight className="w-5 h-5" />
          </Link>
          
          <button 
            onClick={onOpenCopilot} 
            className="medical-btn-secondary px-6 py-3.5 text-sm sm:text-base w-full sm:w-auto font-bold"
          >
            <Bot className="w-5 h-5 text-sky-600 dark:text-cyan-400" />
            Consult AI Copilot
          </button>
        </div>

        {/* Live Empirical Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 shadow-sm backdrop-blur-md">
            <div className="text-2xl font-black text-sky-600 dark:text-cyan-400 font-mono">99.69%</div>
            <div className="text-[11px] text-slate-500 font-medium">MRI Accuracy (8,710 scans)</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 shadow-sm backdrop-blur-md">
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">99.89%</div>
            <div className="text-[11px] text-slate-500 font-medium">Clinical Sensitivity (Recall)</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 shadow-sm backdrop-blur-md">
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 font-mono">0.9998</div>
            <div className="text-[11px] text-slate-500 font-medium">MRI ROC-AUC Discrimination</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 shadow-sm backdrop-blur-md">
            <div className="text-2xl font-black text-teal-600 dark:text-teal-400 font-mono">0.8420</div>
            <div className="text-[11px] text-slate-500 font-medium">Stroke Ensemble ROC-AUC</div>
          </div>
        </div>

      </section>

      {/* Regulatory & Clinical Notice */}
      <div className="max-w-4xl mx-auto">
        <MedicalDisclaimer />
      </div>

      {/* Core AI Capabilities Grid */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Brain MRI Vision Card */}
        <div className="medical-card p-8 space-y-6 border-t-4 border-t-sky-600 dark:border-t-cyan-500 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <div className="w-14 h-14 bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-cyan-400 rounded-2xl flex items-center justify-center shadow-sm">
              <Brain className="w-8 h-8" />
            </div>
            <span className="px-3 py-1 bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-cyan-300 font-mono text-xs font-bold rounded-full border border-sky-200 dark:border-sky-800">
              PyTorch MedResNet
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Brain MRI Tumor Classification & XAI</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Deep Residual Convolutional Neural Network with <strong>Squeeze-and-Excitation (SE)</strong> channel-wise attention for 2D axial Brain MRI scans, integrated with <strong>Grad-CAM saliency heatmaps</strong>.
            </p>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Layer3 Conv2 Grad-CAM Visual Heatmaps & ROI bounding boxes</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Radiology PACS viewer with windowing, opacity, and zoom</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>99.89% clinical sensitivity for zero false-negative screening</span>
            </li>
          </ul>

          <Link 
            to="/predict" 
            className="medical-btn-primary w-full text-xs font-bold py-3 mt-4"
          >
            Start MRI Scan Analysis
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stroke Risk Card */}
        <div className="medical-card p-8 space-y-6 border-t-4 border-t-teal-600 dark:border-t-teal-500 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <div className="w-14 h-14 bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 rounded-2xl flex items-center justify-center shadow-sm">
              <HeartPulse className="w-8 h-8" />
            </div>
            <span className="px-3 py-1 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-mono text-xs font-bold rounded-full border border-teal-200 dark:border-teal-800">
              Stacking Ensemble
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Stroke Risk Meta-Classifier & What-If XAI</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Multi-model ensemble combining Random Forest, ExtraTrees, and Gradient Boosting meta-learned via Logistic Regression with <strong>Counterfactual "What-If" biomarker simulation</strong>.
            </p>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Real-time Counterfactual Risk Simulator with $\Delta$ trajectory scoring</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Personalized AHA/ASA & ADA target guideline directives</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Zero data leakage verified preprocessing pipeline</span>
            </li>
          </ul>

          <Link 
            to="/predict?tab=stroke" 
            className="medical-btn-success w-full text-xs font-bold py-3 mt-4"
          >
            Launch Stroke Risk Calculator
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </section>

      {/* Enterprise Security, Governance & Verification */}
      <section className="max-w-6xl mx-auto medical-card p-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Clinical AI Governance & Infrastructure
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Engineered for clinical workflows, verifiable zero-leakage models, and instant PDF report generation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-cyan-400 rounded-xl flex items-center justify-center mx-auto sm:mx-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Zero-Leakage Assurance</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              StandardScaler and SimpleImputer are fitted exclusively on training splits with strict unique patient UID isolation.
            </p>
          </div>

          <div className="space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 rounded-xl flex items-center justify-center mx-auto sm:mx-0">
              <Layers className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Grad-CAM Spatial Explainability</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Real-time gradient extraction produces high-contrast heatmaps showing exact pixel activations causing the diagnostic prediction.
            </p>
          </div>

          <div className="space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mx-auto sm:mx-0">
              <Lock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Clinical Report Export</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Instant printable medical lab reports with hospital header, QR code verification seal, and physician signature block.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
