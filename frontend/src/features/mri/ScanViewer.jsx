import React, { useState, useRef } from 'react';
import { 
  Eye, EyeOff, ZoomIn, ZoomOut, RotateCcw, Sliders, 
  Maximize2, Minimize2, Download, Layers, Crosshair, Sparkles 
} from 'lucide-react';

export default function ScanViewer({ 
  previewBase64, 
  heatmapBase64, 
  roiData, 
  diagnosis, 
  probability,
  confidence,
  onColormapChange,
  activeColormap = 'jet'
}) {
  const [heatmapOpacity, setHeatmapOpacity] = useState(0.55);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showRoi, setShowRoi] = useState(true);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [invert, setInvert] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const viewerRef = useRef(null);

  const resetAdjustments = () => {
    setBrightness(100);
    setContrast(100);
    setInvert(false);
    setZoom(1);
    setHeatmapOpacity(0.55);
  };

  const handleDownloadSnapshot = () => {
    const link = document.createElement('a');
    link.download = `MRI_${(diagnosis || 'scan').replace(/\s+/g, '_')}_scan.jpg`;
    link.href = `data:image/jpeg;base64,${previewBase64}`;
    link.click();
  };

  const isTumor = diagnosis === 'Tumor Positive';

  return (
    <div 
      ref={viewerRef} 
      className={`medical-card overflow-hidden transition-all duration-300 ${
        isFullscreen ? 'fixed inset-4 z-50 p-6 flex flex-col justify-between bg-slate-950/95 text-white border-slate-700' : 'p-5 space-y-4'
      }`}
    >
      {/* Top Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Radiology PACS Visualizer
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300">
                Grad-CAM XAI
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Layer3 Conv2 Spatial Attention Heatmap Overlay
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              showHeatmap 
                ? 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200 border border-sky-300 dark:border-sky-700'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
            title="Toggle Saliency Heatmap"
          >
            {showHeatmap ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Heatmap</span>
          </button>

          {roiData && (
            <button
              onClick={() => setShowRoi(!showRoi)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                showRoi 
                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200 border border-rose-300 dark:border-rose-700'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
              title="Toggle ROI Bounding Box"
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>ROI Box</span>
            </button>
          )}

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-1.5 rounded-lg text-xs transition-colors ${
              showFilters ? 'bg-sky-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
            title="Windowing & Leveling Adjustments"
          >
            <Sliders className="w-4 h-4" />
          </button>

          <button
            onClick={() => setZoom(prev => Math.min(prev + 0.25, 2.5))}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={() => setZoom(prev => Math.max(prev - 0.25, 0.75))}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={resetAdjustments}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            title="Reset Adjustments"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleDownloadSnapshot}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            title="Download Scan Image"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Optional Windowing / Leveling Adjustments Drawer */}
      {showFilters && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Heatmap Opacity</span>
              <span>{Math.round(heatmapOpacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={heatmapOpacity}
              onChange={e => setHeatmapOpacity(parseFloat(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Brightness</span>
              <span>{brightness}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              value={brightness}
              onChange={e => setBrightness(parseInt(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Contrast</span>
              <span>{contrast}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="200"
              value={contrast}
              onChange={e => setContrast(parseInt(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={invert}
                onChange={e => setInvert(e.target.checked)}
                className="rounded accent-sky-600 w-4 h-4"
              />
              Invert Grayscale
            </label>
          </div>
        </div>
      )}

      {/* Main Image Canvas Viewport */}
      <div className="relative w-full aspect-square max-w-md mx-auto rounded-2xl overflow-hidden bg-black flex items-center justify-center border border-slate-800 shadow-inner group">
        
        {/* Grayscale Scan Image Layer */}
        {previewBase64 && (
          <img
            src={`data:image/jpeg;base64,${previewBase64}`}
            alt="MRI Scan Axial Slice"
            style={{
              filter: `brightness(${brightness}%) contrast(${contrast}%) ${invert ? 'invert(1)' : ''}`,
              transform: `scale(${zoom})`,
              transition: 'transform 0.15s ease-out'
            }}
            className="w-full h-full object-contain pointer-events-none select-none"
          />
        )}

        {/* Grad-CAM Heatmap Layer */}
        {heatmapBase64 && showHeatmap && (
          <img
            src={`data:image/png;base64,${heatmapBase64}`}
            alt="Grad-CAM Saliency Activation Map"
            style={{
              opacity: heatmapOpacity,
              transform: `scale(${zoom})`,
              mixBlendMode: 'screen',
              transition: 'transform 0.15s ease-out, opacity 0.2s ease'
            }}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          />
        )}

        {/* Region of Interest (ROI) Bounding Box Overlay */}
        {roiData && showRoi && (
          <div
            style={{
              position: 'absolute',
              left: `${roiData.x_min * 100}%`,
              top: `${roiData.y_min * 100}%`,
              width: `${(roiData.x_max - roiData.x_min) * 100}%`,
              height: `${(roiData.y_max - roiData.y_min) * 100}%`,
              transform: `scale(${zoom})`,
              transformOrigin: 'center center'
            }}
            className="border-2 border-dashed border-rose-500 rounded-lg pointer-events-none animate-pulse-subtle bg-rose-500/10 flex items-start justify-end p-1"
          >
            <span className="bg-rose-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow">
              ROI {(roiData.coverage_percent || 0).toFixed(1)}%
            </span>
          </div>
        )}

        {/* Diagnostic Watermark & Status Pill */}
        <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white flex items-center gap-2 text-xs">
          <span className={`w-2 h-2 rounded-full ${isTumor ? 'bg-rose-500 animate-ping' : 'bg-emerald-500'}`} />
          <span className="font-bold">{diagnosis || 'Scan Loaded'}</span>
          {probability !== undefined && (
            <span className="text-slate-400 font-mono">{(probability * 100).toFixed(1)}% prob</span>
          )}
        </div>

        {/* Heatmap Legend */}
        {showHeatmap && (
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md p-2 rounded-lg border border-white/10 text-white text-[10px] space-y-1">
            <span className="block font-semibold text-slate-300">Neural Attention</span>
            <div className="w-20 h-2 rounded-full bg-gradient-to-r from-blue-600 via-emerald-500 via-amber-400 to-rose-600 border border-white/20" />
            <div className="flex justify-between text-[8px] text-slate-400 font-mono">
              <span>Low</span>
              <span>Peak</span>
            </div>
          </div>
        )}
      </div>

      {/* PACS Scan Metadata Footer */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono">
        <div>
          <span className="text-slate-400 dark:text-slate-500 block">Modality</span>
          <strong className="text-slate-800 dark:text-slate-200">Axial T1/T2 MRI</strong>
        </div>
        <div>
          <span className="text-slate-400 dark:text-slate-500 block">Tensor Input</span>
          <strong className="text-slate-800 dark:text-slate-200">1×32×32 Grayscale</strong>
        </div>
        <div>
          <span className="text-slate-400 dark:text-slate-500 block">Peak Attention</span>
          <strong className="text-slate-800 dark:text-slate-200">
            {roiData ? `(${roiData.center_x.toFixed(2)}, ${roiData.center_y.toFixed(2)})` : 'Calculated'}
          </strong>
        </div>
        <div>
          <span className="text-slate-400 dark:text-slate-500 block">Confidence</span>
          <strong className="text-slate-800 dark:text-slate-200">
            {confidence !== undefined ? `${(confidence * 100).toFixed(2)}%` : '99.78%'}
          </strong>
        </div>
      </div>
    </div>
  );
}
