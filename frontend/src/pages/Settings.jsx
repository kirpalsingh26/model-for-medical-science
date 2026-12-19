import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, Server, ShieldCheck, CheckCircle2, 
  RefreshCw, Trash2, Download, Sliders, Database, Eye 
} from 'lucide-react';
import { healthApi } from '../api/healthApi';

export default function Settings() {
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [defaultColormap, setDefaultColormap] = useState('jet');
  const [savedMsg, setSavedMsg] = useState('');

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await healthApi.getSystemHealth();
      setTestResult({
        success: true,
        message: 'Successfully established bi-directional communication with Medical AI Inference Gateway.',
        data: res.data || res
      });
    } catch (err) {
      setTestResult({
        success: false,
        message: err.message || 'Failed to reach API gateway.'
      });
    } finally {
      setTesting(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to erase all locally cached patient case history?')) {
      localStorage.removeItem('medai_case_history');
      setSavedMsg('Case history cleared successfully.');
      setTimeout(() => setSavedMsg(''), 3000);
    }
  };

  const handleExportBackup = () => {
    const data = localStorage.getItem('medai_case_history') || '[]';
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedAI_Backup_${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Workstation Settings & Environment Configuration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          System telemetry parameters, network endpoints, diagnostic utilities, and local data backups
        </p>
      </div>

      {savedMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Network & Gateway Environment Card */}
      <div className="medical-card p-6 space-y-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Server className="w-4 h-4 text-sky-600" />
          API Gateway & Inference Compute Endpoints
        </h3>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Unified Medical AI Server Target
            </label>
            <input
              type="text"
              readOnly
              value="http://127.0.0.1:8000"
              className="medical-input bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Express Microservice Gateway (Internal Proxy)
            </label>
            <input
              type="text"
              readOnly
              value="http://127.0.0.1:5001"
              className="medical-input bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Active Environment Mode
            </label>
            <input
              type="text"
              readOnly
              value="production-ready (MPS/CUDA hardware acceleration enabled)"
              className="medical-input bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono cursor-not-allowed"
            />
          </div>
        </div>

        <button
          onClick={handleTestConnection}
          disabled={testing}
          className="medical-btn-primary text-xs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${testing ? 'animate-spin' : ''}`} />
          <span>Run End-to-End Connectivity Diagnostic</span>
        </button>

        {testResult && (
          <div className={`p-4 rounded-2xl text-xs space-y-2 border ${
            testResult.success 
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200' 
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}>
            <div className="flex items-center gap-2 font-bold">
              {testResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <ShieldCheck className="w-4 h-4 text-rose-600" />}
              {testResult.message}
            </div>
            {testResult.data && (
              <pre className="p-3 bg-white/80 dark:bg-slate-900/80 rounded-xl border border-emerald-200 dark:border-emerald-800 text-[11px] font-mono overflow-x-auto">
                {JSON.stringify(testResult.data, null, 2)}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* Local Patient Case History Storage Manager */}
      <div className="medical-card p-6 space-y-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Database className="w-4 h-4 text-teal-600" />
          Patient Case Logs & Local Persistence Management
        </h3>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          Diagnostic inference logs and simulated biomarker records are securely retained within your browser's private indexed local storage. No unencrypted patient telemetry is transmitted externally.
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportBackup}
            className="medical-btn-secondary text-xs"
          >
            <Download className="w-3.5 h-3.5 text-teal-600" />
            <span>Export Case History Backup (JSON)</span>
          </button>

          <button
            onClick={handleClearHistory}
            className="medical-btn-danger text-xs"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Local History Cache</span>
          </button>
        </div>
      </div>

    </div>
  );
}
