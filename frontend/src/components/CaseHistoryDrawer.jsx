import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Clock, Search, Trash2, Download, ExternalLink, 
  X, Brain, HeartPulse, CheckCircle2, AlertTriangle, Filter 
} from 'lucide-react';

export const saveCaseToHistory = (caseItem) => {
  try {
    const existing = JSON.parse(localStorage.getItem('medai_case_history') || '[]');
    const newEntry = {
      id: `CASE-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toLocaleString(),
      ...caseItem
    };
    const updated = [newEntry, ...existing].slice(0, 50); // keep last 50
    localStorage.setItem('medai_case_history', JSON.stringify(updated));
    return newEntry;
  } catch (e) {
    console.warn('Could not save case history:', e);
  }
};

export default function CaseHistoryDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const loadHistory = () => {
    try {
      const data = JSON.parse(localStorage.getItem('medai_case_history') || '[]');
      setHistory(data);
    } catch {
      setHistory([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadHistory();
    }
  }, [isOpen]);

  const handleClear = () => {
    if (window.confirm('Clear all stored patient analysis history?')) {
      localStorage.removeItem('medai_case_history');
      setHistory([]);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedAI_Case_History_${Date.now()}.json`;
    a.click();
  };

  const handleOpenCase = (item) => {
    navigate('/results', { state: { type: item.type, result: item.result, input: item.input, patientInfo: item.patientInfo } });
    onClose();
  };

  const filteredHistory = history.filter(item => {
    const matchesSearch = (item.id || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.type === 'mri' ? item.result?.diagnosis : item.result?.risk_level || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesType;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm flex justify-end">
      
      {/* Slide-over Drawer */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800 animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Patient Case History
              </h3>
              <p className="text-[11px] text-slate-500">
                {history.length} logged analyses in local storage
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-2 bg-slate-50/50 dark:bg-slate-800/30">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search case ID or diagnosis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="medical-input text-xs pl-9 py-2"
            />
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <div className="flex items-center gap-1">
              {['all', 'mri', 'stroke'].map(t => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-colors ${
                    filterType === t
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              {history.length > 0 && (
                <>
                  <button
                    onClick={handleExport}
                    className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                    title="Export JSON Logs"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleClear}
                    className="p-1 text-rose-500 hover:text-rose-700"
                    title="Clear All History"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* History Item List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-400 space-y-2">
              <Clock className="w-8 h-8 mx-auto opacity-40" />
              <p>No saved cases found.</p>
              <p className="text-[11px]">Run an analysis to log new patient records.</p>
            </div>
          ) : (
            filteredHistory.map((item) => {
              const isMri = item.type === 'mri';
              const isCritical = isMri ? item.result?.diagnosis === 'Tumor Positive' : item.result?.risk_level === 'High Risk';

              return (
                <div
                  key={item.id}
                  onClick={() => handleOpenCase(item)}
                  className="p-3.5 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700/80 hover:border-sky-400 dark:hover:border-sky-500 shadow-sm cursor-pointer transition-all hover:scale-[1.01] group space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${
                        isMri ? 'bg-sky-100 dark:bg-sky-950 text-sky-600' : 'teal-100 dark:bg-teal-950 text-teal-600'
                      }`}>
                        {isMri ? <Brain className="w-4 h-4" /> : <HeartPulse className="w-4 h-4" />}
                      </div>
                      <span className="font-mono font-bold text-xs text-slate-800 dark:text-slate-200">
                        {item.id}
                      </span>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                      isCritical
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}>
                      {isCritical ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                      {isMri ? item.result?.diagnosis : item.result?.risk_level}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{item.timestamp}</span>
                    <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                      {((item.result?.probability || 0) * 100).toFixed(1)}% prob
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
