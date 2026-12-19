import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Predict from './pages/Predict';
import Results from './pages/Results';
import ModelInfo from './pages/ModelInfo';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import ClinicalAssistant from './components/ClinicalAssistant';
import CaseHistoryDrawer from './components/CaseHistoryDrawer';

export default function App() {
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 selection:bg-sky-500 selection:text-white transition-colors duration-200">
        
        {/* Side Navigation Bar */}
        <Sidebar 
          onOpenCopilot={() => setCopilotOpen(true)}
          onOpenHistory={() => setHistoryOpen(true)}
        />

        {/* Right Main Content Viewport */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen">
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Landing onOpenCopilot={() => setCopilotOpen(true)} />} />
              <Route path="/dashboard" element={<Dashboard onOpenHistory={() => setHistoryOpen(true)} />} />
              <Route path="/predict" element={<Predict onOpenCopilot={() => setCopilotOpen(true)} />} />
              <Route path="/results" element={<Results onOpenCopilot={() => setCopilotOpen(true)} />} />
              <Route path="/model" element={<ModelInfo />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>

          {/* Global Drawers */}
          <ClinicalAssistant
            isOpen={copilotOpen}
            onClose={() => setCopilotOpen(false)}
          />

          <CaseHistoryDrawer
            isOpen={historyOpen}
            onClose={() => setHistoryOpen(false)}
          />

          {/* Sleek Enterprise Footer */}
          <footer className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 py-6 text-center text-xs text-slate-500 dark:text-slate-400 no-print transition-colors mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>© 2026 Unified Medical AI Platform • Clinical Research Edition</span>
              </div>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="font-mono text-sky-600 dark:text-cyan-400 font-semibold">MedResNet v2.1.0 + SE Attention</span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="font-mono text-teal-600 dark:text-teal-400 font-semibold">Stacking Ensemble v1.0.0</span>
              </div>
            </div>
          </footer>
        </div>

      </div>
    </Router>
  );
}
