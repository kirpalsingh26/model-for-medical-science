import React, { useState } from 'react';
import { 
  Bot, Send, X, Sparkles, BookOpen, Copy, Check, 
  HelpCircle, MessageSquare, ChevronRight, Stethoscope 
} from 'lucide-react';
import { predictionApi } from '../api/predictionApi';

export default function ClinicalAssistant({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your **Clinical AI Assistant**. I can explain Grad-CAM neuroimaging saliency, detail cardiovascular risk factors, or summarize model architectures and medical guidelines. How can I assist you today?',
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const quickPrompts = [
    "Explain Grad-CAM Saliency",
    "Glycemic impact on Stroke Risk",
    "MedResNet SE-Attention Details",
    "Clinical Triage Protocols"
  ];

  const handleSend = async (queryText) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg = {
      role: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await predictionApi.askAssistant(textToSend);
      const reply = res.data?.response || res.response || "Inference completed.";
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          source: res.data?.source
        }
      ]);
    } catch {
      // Fallback offline responses
      let reply = "The MedAI system utilizes deep convolutional neural networks with Squeeze-and-Excitation attention for neuroimaging and multi-model stacking ensembles for cardiovascular risk assessment.";
      if (textToSend.toLowerCase().includes("gradcam") || textToSend.toLowerCase().includes("saliency")) {
        reply = "**Grad-CAM (Gradient-Weighted Class Activation Mapping)** calculates gradients of the classification score with respect to the feature activation maps of `layer3.conv2` in MedResNet, isolating the anatomical regions that exerted the greatest causal influence on the tumor prediction.";
      } else if (textToSend.toLowerCase().includes("stroke") || textToSend.toLowerCase().includes("glucose")) {
        reply = "According to AHA guidelines, glycemic dysregulation (>140 mg/dL) promotes vascular endothelial injury and arterial thrombosis. When compounded by elevated BMI (>30 kg/m²), stroke probability increases dramatically.";
      }
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          source: "AHA/ASA & RSNA Clinical Guidelines"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm flex justify-end">
      
      {/* Slide-over Drawer Panel */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800 animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 text-white flex items-center justify-center shadow">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                Clinical AI Copilot
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-bold uppercase">
                  v2.5
                </span>
              </h3>
              <p className="text-[11px] text-slate-500">Differential Insights & Guidelines</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Question Chips */}
        <div className="p-3 bg-slate-100/60 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[11px]">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-sky-400 dark:hover:border-sky-600 shrink-0 transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-sky-500" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed space-y-1.5 ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-sky-600 to-cyan-600 text-white rounded-tr-none'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.source && (
                  <div className="text-[10px] opacity-75 pt-1 border-t border-slate-200/50 dark:border-slate-700/50 flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    <span>{msg.source}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 mt-1 px-1 text-[10px] text-slate-400">
                <span>{msg.time}</span>
                {msg.role === 'assistant' && (
                  <button
                    onClick={() => handleCopy(msg.text, idx)}
                    className="hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-0.5"
                    title="Copy Answer"
                  >
                    {copiedIdx === idx ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  </button>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 p-3 text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit animate-pulse">
              <Sparkles className="w-4 h-4 text-sky-500 animate-spin" />
              <span>Analyzing clinical knowledge base...</span>
            </div>
          )}
        </div>

        {/* Message Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask medical question or explain metrics..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="medical-input text-xs py-2"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="medical-btn-primary p-2.5 rounded-xl shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
