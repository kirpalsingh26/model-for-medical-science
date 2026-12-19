import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Stethoscope, 
  Activity, 
  Bot, 
  Clock, 
  Sparkles, 
  LayoutDashboard, 
  Brain, 
  FileBarChart, 
  Settings as SettingsIcon,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import SystemHealthBadge from './SystemHealthBadge';
import ThemeToggle from './ThemeToggle';

export default function Sidebar({ onOpenCopilot, onOpenHistory }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Overview', path: '/', icon: Sparkles, badge: null },
    { label: 'Clinical Dashboard', path: '/dashboard', icon: LayoutDashboard, badge: null },
    { label: 'AI Workspace', path: '/predict', icon: Brain, badge: 'Active' },
    { label: 'Model Registry', path: '/model', icon: Activity, badge: null },
    { label: 'Analytics & Insights', path: '/analytics', icon: FileBarChart, badge: null },
    { label: 'System Settings', path: '/settings', icon: SettingsIcon, badge: null }
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const navContent = (
    <div className="flex flex-col h-full justify-between">
      {/* Top Brand Section */}
      <div>
        <div className="p-5 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
          <Link 
            to="/" 
            onClick={handleNavClick}
            className="flex items-center gap-3 font-bold text-lg text-slate-900 dark:text-white tracking-tight group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-cyan-600 to-teal-500 flex items-center justify-center text-white shadow-glow-cyan group-hover:scale-105 transition-transform duration-200 shrink-0">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="leading-tight text-slate-900 dark:text-white font-extrabold text-base">MedAI Platform</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-bold tracking-wider text-sky-600 dark:text-cyan-400 uppercase">Enterprise Studio</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
            </div>
          </Link>

          {/* Close button on mobile */}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="px-3 py-4">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Navigation
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleNavClick}
                  className={`group relative flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-sky-50 dark:bg-sky-950/80 text-sky-700 dark:text-cyan-300 font-bold border border-sky-200/70 dark:border-sky-800/60 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-sky-600 dark:text-cyan-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge ? (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-sky-500/10 text-sky-600 dark:text-cyan-400 border border-sky-500/20">
                      {item.badge}
                    </span>
                  ) : isActive ? (
                    <ChevronRight className="w-3.5 h-3.5 text-sky-500 dark:text-cyan-400" />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Clinical Copilot & Tools Section */}
        <div className="px-3 py-2 border-t border-slate-200/60 dark:border-slate-800/60">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Clinical Tools
          </div>
          <div className="space-y-1">
            <button
              onClick={() => {
                onOpenCopilot();
                setMobileOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1 rounded-lg bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-cyan-400">
                  <Bot className="w-4 h-4" />
                </div>
                <span>AI Clinical Copilot</span>
              </div>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 font-mono">
                Ask AI
              </span>
            </button>

            <button
              onClick={() => {
                onOpenHistory();
                setMobileOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1 rounded-lg bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                  <Clock className="w-4 h-4" />
                </div>
                <span>Case History</span>
              </div>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 font-mono">
                Logs
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Status & Actions Card */}
      <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
        {/* System Health Card */}
        <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Engine Status
            </span>
            <SystemHealthBadge />
          </div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center justify-between">
            <span>PyTorch MPS Accelerated</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">99.69% Acc</span>
          </div>
        </div>

        {/* Quick Launch & Theme Switcher */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <ThemeToggle />
          <Link
            to="/predict"
            onClick={handleNavClick}
            className="flex-1 medical-btn-primary text-xs py-2 px-3 justify-center"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Launch AI</span>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top App Bar (visible only on small screens) */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 px-4 h-16 flex items-center justify-between transition-colors no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-2 font-bold text-base text-slate-900 dark:text-white">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-600 via-cyan-600 to-teal-500 flex items-center justify-center text-white shadow-sm">
              <Stethoscope className="w-4 h-4" />
            </div>
            <span>MedAI Studio</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCopilot}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="AI Clinical Copilot"
          >
            <Bot className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* Mobile Backdrop & Slide-over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white dark:bg-slate-900 shadow-2xl z-10 border-r border-slate-200 dark:border-slate-800">
            {navContent}
          </div>
        </div>
      )}

      {/* Desktop Fixed Side Navbar */}
      <aside className="hidden lg:flex flex-col w-64 xl:w-72 bg-white/85 dark:bg-slate-900/85 backdrop-blur-2xl border-r border-slate-200/80 dark:border-slate-800/80 h-screen sticky top-0 shrink-0 z-30 transition-colors no-print">
        {navContent}
      </aside>
    </>
  );
}
