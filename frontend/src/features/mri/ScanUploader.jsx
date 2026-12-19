import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, Sparkles, FolderCheck } from 'lucide-react';

export default function ScanUploader({ onImageSelected, onSampleSelected, samples = [], loading = false }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFileName(file.name);
      onImageSelected(file);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFileName(file.name);
      onImageSelected(file);
    }
  };

  return (
    <div className="space-y-4">
      {/* Drag and Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
          dragActive
            ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 scale-[1.01]'
            : 'border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
          disabled={loading}
        />
        <div className="w-14 h-14 rounded-2xl bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-3 shadow-inner">
          <UploadCloud className="w-7 h-7" />
        </div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          Upload Brain MRI Scan (.jpg, .png, .dcm)
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Drag and drop axial MRI slice image or click to browse
        </p>
        {selectedFileName && (
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200 rounded-full text-xs font-mono font-medium">
            <FolderCheck className="w-3.5 h-3.5" />
            {selectedFileName}
          </div>
        )}
      </div>

      {/* Preset Clinical Benchmark Samples */}
      {samples.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Pre-loaded Clinical Test Benchmark Scans
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {samples.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedFileName(sample.filename);
                  onSampleSelected(sample.url);
                }}
                className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-500 dark:hover:border-sky-500 text-left transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-4 h-4 text-slate-500 group-hover:text-sky-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {sample.label}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono truncate">{sample.filename}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
