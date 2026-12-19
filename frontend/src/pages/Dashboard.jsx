import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { healthApi } from '../api/healthApi';
import { 
  Server, Cpu, Brain, HeartPulse, Activity, CheckCircle2, 
  AlertCircle, RefreshCw, ArrowUpRight, Clock, ShieldCheck, 
  Sparkles, Layers, Zap, Play, FileText, ChevronRight
} from 'lucide-react';
import MedicalDisclaimer from '../components/MedicalDisclaimer';

export default function Dashboard({ onOpenHistory }) {
  const navigate = useNavigate();
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [recentCases, setRecentCases] = useState([]);

  const loadHealth = async () => {
    setRefreshing(true);
    try {
      const res = await healthApi.getSystemHealth();
      setHealthData(res.data || res);
    } catch {
      setHealthData(null);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const loadRecentCases = () => {
    try {
      const history = JSON.parse(localStorage.getItem('medai_case_history') || '[]');
      setRecentCases(history.slice(0, 5));
    } catch {
      setRecentCases([]);
    }
  };

  useEffect(() => {
    loadHealth();
    loadRecentCases();
  }, []);

  const handleOpenCase = (item) => {
    navigate('/results', { state: { type: item.type, result: item.result, input: item.input, patientInfo: item.patientInfo } });
  };

  const aiService = healthData?.ai_service || healthData;
  const models = aiService?.models;
  const isAiReady = aiService?.status === 'online' || aiService?.status === 'READY';

  return (
    <div className="space-y-8 pb-16">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            AI Operational Control Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Real-time inference subsystem status, hardware acceleration, and recent patient triage logs
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenHistory}
            className="medical-btn-secondary text-xs px-3.5 py-2"
          >
            <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>View All Cases</span>
          </button>

          <button
            onClick={loadHealth}
            disabled={refreshing}
            className="medical-btn-secondary text-xs px-3.5 py-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-sky-500' : ''}`} />
            <span>Refresh Telemetry</span>
          </button>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Primary Subsystem Status Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Node Backend / API Gateway */}
        <div className="medical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gateway Proxy</span>
            <Server className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span className="text-lg font-bold text-slate-900 dark:text-white">Active</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Port 8000 / 5001 • Fast REST Router</p>
        </div>

        {/* Python AI Engine */}
        <div className="medical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">AI Compute Engine</span>
            <Cpu className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-center gap-2">
            {isAiReady ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-lg font-bold text-slate-900 dark:text-white">Engine Ready</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-lg font-bold text-slate-900 dark:text-white">Standby</span>
              </>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            PyTorch MPS/CUDA • Hardware: <span className="font-mono text-sky-600 dark:text-cyan-400 font-bold">{aiService?.device || 'MPS/CPU'}</span>
          </p>
        </div>

        {/* Brain MRI Model Status */}
        <div className="medical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Brain MRI Model</span>
            <Brain className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span className="text-lg font-bold text-slate-900 dark:text-white">MedResNet + SE</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Grad-CAM Saliency • Accuracy: <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">99.69%</span>
          </p>
        </div>

        {/* Stroke Risk Model Status */}
        <div className="medical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stroke Risk Model</span>
            <HeartPulse className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span className="text-lg font-bold text-slate-900 dark:text-white">Stacking Ensemble</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            RF + ExtraTrees + GradBoost • What-If XAI
          </p>
        </div>

      </div>

      {/* Quick Launch Action Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <Link 
          to="/predict" 
          className="medical-card p-6 flex items-center justify-between hover:border-sky-400 dark:hover:border-sky-500 group transition-all"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
              <Brain className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-cyan-400 transition-colors">
                Launch Brain MRI Diagnostic Workspace
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload 2D axial MRI scans or select sample slices with real-time Grad-CAM saliency heatmaps.
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-cyan-400 shrink-0 transition-colors" />
        </Link>

        <Link 
          to="/predict?tab=stroke" 
          className="medical-card p-6 flex items-center justify-between hover:border-teal-400 dark:hover:border-teal-500 group transition-all"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 group-hover:scale-105 transition-transform">
              <HeartPulse className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                Launch Stroke Risk & What-If Simulator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Input clinical biomarkers with counterfactual slider recalculation and AHA/ASA targets.
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 shrink-0 transition-colors" />
        </Link>

      </div>

      {/* Recent Patient Triage Activity Log */}
      <div className="medical-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-sky-600 dark:text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Recent Clinical Triage Sessions
            </h3>
          </div>
          <span className="text-xs text-slate-500">
            {recentCases.length} recent cases
          </span>
        </div>

        {recentCases.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400 space-y-2">
            <p>No recent triage cases logged yet.</p>
            <Link to="/predict" className="medical-btn-primary text-xs inline-flex py-2 px-3.5">
              Run Initial Diagnostic Scan
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentCases.map((item) => {
              const isMri = item.type === 'mri';
              const isCritical = isMri ? item.result?.diagnosis === 'Tumor Positive' : item.result?.risk_level === 'High Risk';

              return (
                <div 
                  key={item.id}
                  onClick={() => handleOpenCase(item)}
                  className="py-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 px-3 rounded-xl cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${
                      isMri ? 'bg-sky-100 dark:bg-sky-950 text-sky-600' : 'bg-teal-100 dark:bg-teal-950 text-teal-600'
                    }`}>
                      {isMri ? <Brain className="w-4 h-4" /> : <HeartPulse className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{item.id}</span>
                        <span className="text-slate-400 font-normal">• {item.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {isMri ? 'Axial Brain MRI Study' : 'Stroke Biomarker Panel'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      isCritical
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}>
                      {isMri ? item.result?.diagnosis : item.result?.risk_level} ({(item.result?.probability * 100).toFixed(1)}%)
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
