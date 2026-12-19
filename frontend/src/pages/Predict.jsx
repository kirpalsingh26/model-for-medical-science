import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { predictionApi } from '../api/predictionApi';
import { modelApi } from '../api/modelApi';
import { saveCaseToHistory } from '../components/CaseHistoryDrawer';
import { 
  Brain, HeartPulse, Upload, Image as ImageIcon, CheckCircle, 
  AlertCircle, Loader2, Play, Sparkles, Layers, Sliders, 
  User, RefreshCw, Eye, Bot, HelpCircle, Activity, Zap
} from 'lucide-react';
import MedicalDisclaimer from '../components/MedicalDisclaimer';

export default function Predict({ onOpenCopilot }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialTab = searchParams.get('tab') === 'stroke' ? 'stroke' : 'mri';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Patient metadata
  const [patientId, setPatientId] = useState(`PT-${Math.floor(100000 + Math.random() * 900000)}`);
  const [patientAge, setPatientAge] = useState(67);
  const [patientGender, setPatientGender] = useState('Male');

  // MRI Scan State
  const [mriFile, setMriFile] = useState(null);
  const [mriPreview, setMriPreview] = useState(null);
  const [selectedSampleUrl, setSelectedSampleUrl] = useState(null);
  const [samples, setSamples] = useState([]);
  const [colormap, setColormap] = useState('jet');

  // Stroke Form State
  const [strokeForm, setStrokeForm] = useState({
    age: 67,
    gender: 'Male',
    avg_glucose_level: 228.69,
    bmi: 36.6,
    hypertension: 1,
    heart_disease: 1,
    ever_married: 'Yes',
    work_type: 'Private',
    Residence_type: 'Urban',
    smoking_status: 'formerly smoked'
  });

  // UI state
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load sample images for MRI tab
    const loadSamples = async () => {
      try {
        const res = await modelApi.getSampleImages();
        setSamples(res.data?.samples || res.samples || []);
      } catch (err) {
        console.warn('Could not load samples:', err);
      }
    };
    loadSamples();
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
    setError(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file (JPG or PNG).');
        return;
      }
      setMriFile(file);
      setSelectedSampleUrl(null);
      setMriPreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleSelectSample = (sample) => {
    setMriFile(null);
    setSelectedSampleUrl(sample.url);
    setMriPreview(sample.url);
    setError(null);
  };

  const setStrokePreset = (preset) => {
    if (preset === 'healthy') {
      setStrokeForm({
        age: 32,
        gender: 'Female',
        avg_glucose_level: 88.5,
        bmi: 21.8,
        hypertension: 0,
        heart_disease: 0,
        ever_married: 'No',
        work_type: 'Private',
        Residence_type: 'Urban',
        smoking_status: 'never smoked'
      });
    } else if (preset === 'moderate') {
      setStrokeForm({
        age: 56,
        gender: 'Male',
        avg_glucose_level: 135.0,
        bmi: 28.4,
        hypertension: 1,
        heart_disease: 0,
        ever_married: 'Yes',
        work_type: 'Self-employed',
        Residence_type: 'Urban',
        smoking_status: 'formerly smoked'
      });
    } else if (preset === 'high') {
      setStrokeForm({
        age: 72,
        gender: 'Male',
        avg_glucose_level: 235.4,
        bmi: 38.2,
        hypertension: 1,
        heart_disease: 1,
        ever_married: 'Yes',
        work_type: 'Private',
        Residence_type: 'Urban',
        smoking_status: 'smokes'
      });
    }
  };

  // Handle MRI Submission with multi-step loader
  const handleMriSubmit = async (e) => {
    e.preventDefault();
    if (!mriFile && !selectedSampleUrl) {
      setError('Please select an MRI scan image file or choose a sample scan.');
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep('Pre-processing Grayscale 32×32 Tensor...');

    try {
      setTimeout(() => setLoadingStep('Executing MedResNet + SE Attention Pass...'), 400);
      setTimeout(() => setLoadingStep('Extracting Layer3 Conv2 Grad-CAM Saliency...'), 800);

      const res = await predictionApi.predictMri({
        file: mriFile,
        sampleUrl: selectedSampleUrl,
        colormap: colormap
      });

      const resultData = res.data || res;
      if (resultData) {
        const patientInfo = { patientId, age: patientAge, gender: patientGender };
        saveCaseToHistory({
          type: 'mri',
          result: resultData,
          patientInfo: patientInfo
        });

        navigate('/results', { 
          state: { 
            type: 'mri', 
            result: resultData, 
            patientInfo: patientInfo 
          } 
        });
      } else {
        setError('Failed to receive inference response.');
      }
    } catch (err) {
      setError(err.message || 'Error occurred during MRI neural inference.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Stroke Submission
  const handleStrokeSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setLoadingStep('Transforming features with fitted Imputer and Scaler...');

    try {
      setTimeout(() => setLoadingStep('Evaluating Stacking Meta-Ensemble (RF + ET + GB)...'), 400);

      const payload = {
        ...strokeForm,
        age: parseFloat(strokeForm.age),
        avg_glucose_level: parseFloat(strokeForm.avg_glucose_level),
        bmi: parseFloat(strokeForm.bmi),
        hypertension: parseInt(strokeForm.hypertension, 10),
        heart_disease: parseInt(strokeForm.heart_disease, 10)
      };

      const res = await predictionApi.predictStroke(payload);
      const resultData = res.data || res;

      if (resultData) {
        const patientInfo = { patientId, age: payload.age, gender: payload.gender };
        saveCaseToHistory({
          type: 'stroke',
          result: resultData,
          input: payload,
          patientInfo: patientInfo
        });

        navigate('/results', { 
          state: { 
            type: 'stroke', 
            result: resultData, 
            input: payload, 
            patientInfo: patientInfo 
          } 
        });
      } else {
        setError('Failed to process stroke risk prediction.');
      }
    } catch (err) {
      setError(err.message || 'Error executing stroke risk prediction.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            AI Diagnostic Workspace
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Select modality, configure patient biomarkers or scan data, and execute calibrated inference
          </p>
        </div>

        {/* Patient ID Generator Pill */}
        <div className="flex items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
          <User className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0" />
          <span className="text-slate-400">UID:</span>
          <input
            type="text"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            className="w-24 font-mono font-bold bg-transparent text-slate-900 dark:text-white focus:outline-none"
          />
          <button
            onClick={() => setPatientId(`PT-${Math.floor(100000 + Math.random() * 900000)}`)}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            title="Generate New Patient ID"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Tab Selector */}
      <div className="flex p-1.5 bg-slate-200/70 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => handleTabChange('mri')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'mri'
              ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-cyan-300 shadow-md border border-slate-200 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Brain className="w-4 h-4" />
          <span>Brain MRI Tumor Classification & Grad-CAM</span>
        </button>

        <button
          onClick={() => handleTabChange('stroke')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'stroke'
              ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-md border border-slate-200 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <HeartPulse className="w-4 h-4" />
          <span>Stroke Risk Stacking Ensemble & What-If</span>
        </button>
      </div>

      {/* Error Alert Box */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 1. BRAIN MRI TAB CONTENT */}
      {/* ------------------------------------------- */}
      {activeTab === 'mri' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Upload & Controls Form */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleMriSubmit} className="medical-card p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Upload className="w-4 h-4 text-sky-600" />
                  Input 2D Axial Brain MRI Scan
                </h3>
                <span className="text-[11px] font-mono text-slate-400">JPEG / PNG [32×32 Scale]</span>
              </div>

              {/* Upload Drop Zone */}
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-400 rounded-2xl p-8 text-center bg-slate-50/50 dark:bg-slate-800/30 transition-colors">
                <input
                  type="file"
                  id="mri-upload"
                  accept="image/jpeg,image/png"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="mri-upload" className="cursor-pointer block space-y-3">
                  <div className="w-14 h-14 bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-cyan-400 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                    <ImageIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-white block">
                      Click to upload patient scan
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      or drag & drop MRI image file here
                    </span>
                  </div>
                </label>
              </div>

              {/* XAI Colormap Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-sky-600" />
                    Grad-CAM Colormap Gradient
                  </span>
                  <p className="text-[11px] text-slate-500">Thermal spectrum for neural saliency visualization</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {['jet', 'turbo', 'viridis', 'magma'].map((cm) => (
                    <button
                      key={cm}
                      type="button"
                      onClick={() => setColormap(cm)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold capitalize transition-colors ${
                        colormap === cm
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {cm}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Scan Preview Preview Thumbnail */}
              {mriPreview && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={mriPreview}
                      alt="Selected Scan"
                      className="w-16 h-16 object-cover rounded-xl bg-black border border-slate-300 shadow-sm"
                    />
                    <div>
                      <span className="font-bold text-xs text-slate-900 dark:text-white block">
                        {mriFile ? mriFile.name : 'Dataset Sample Scan'}
                      </span>
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Ready for Neural Inference
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMriFile(null);
                      setSelectedSampleUrl(null);
                      setMriPreview(null);
                    }}
                    className="medical-btn-secondary text-xs py-1.5 px-3"
                  >
                    Clear
                  </button>
                </div>
              )}

              {/* Submit Button & Progress State */}
              <button
                type="submit"
                disabled={loading || (!mriFile && !selectedSampleUrl)}
                className="medical-btn-primary w-full py-3.5 text-sm font-bold"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{loadingStep || 'Executing Neural Analysis...'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Run MedResNet Diagnostic Inference & Grad-CAM</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Sample Gallery Sidebar */}
          <div className="space-y-4">
            <div className="medical-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Validated Test Scans
                </h3>
                <span className="text-[11px] text-slate-400">Click to load</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Instantly load benchmarked brain MRI axial slices from the test dataset:
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {samples.map((sample, idx) => {
                  const isPos = sample.label === 'Tumor Positive';
                  const isSelected = selectedSampleUrl === sample.url;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectSample(sample)}
                      className={`p-2 rounded-xl border text-left transition-all ${
                        isSelected 
                          ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 shadow-sm' 
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-300'
                      }`}
                    >
                      <div className="w-full aspect-square bg-black rounded-lg overflow-hidden mb-1.5 border border-slate-700">
                        <img 
                          src={sample.url} 
                          alt={sample.filename} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <span className={`block text-[10px] font-bold truncate ${
                        isPos ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {sample.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ------------------------------------------- */}
      {/* 2. STROKE TAB CONTENT */}
      {/* ------------------------------------------- */}
      {activeTab === 'stroke' && (
        <div className="space-y-6">
          
          {/* Quick Presets Bar */}
          <div className="medical-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Load Patient Case Presets:</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setStrokePreset('healthy')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
              >
                Young Healthy (Low Risk)
              </button>
              <button
                type="button"
                onClick={() => setStrokePreset('moderate')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-100"
              >
                Mid-Age Hypertensive (Moderate)
              </button>
              <button
                type="button"
                onClick={() => setStrokePreset('high')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-100"
              >
                Geriatric Diabetic Smoker (High Risk)
              </button>
            </div>
          </div>

          <form onSubmit={handleStrokeSubmit} className="medical-card p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-teal-600" />
                Patient Clinical Biomarker Assessment Form
              </h3>
              <span className="text-xs text-slate-500 font-mono">12 Tabular Features</span>
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
              
              {/* Age */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Patient Age (years)
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  step="1"
                  value={strokeForm.age}
                  onChange={(e) => setStrokeForm({ ...strokeForm, age: e.target.value })}
                  className="medical-input"
                  required
                />
              </div>

              {/* Gender */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Gender
                </label>
                <select
                  value={strokeForm.gender}
                  onChange={(e) => setStrokeForm({ ...strokeForm, gender: e.target.value })}
                  className="medical-input"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Avg Glucose Level */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Avg Glucose Level (mg/dL)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={strokeForm.avg_glucose_level}
                  onChange={(e) => setStrokeForm({ ...strokeForm, avg_glucose_level: e.target.value })}
                  className="medical-input"
                  required
                />
              </div>

              {/* BMI */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Body Mass Index (BMI)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={strokeForm.bmi}
                  onChange={(e) => setStrokeForm({ ...strokeForm, bmi: e.target.value })}
                  className="medical-input"
                  required
                />
              </div>

              {/* Hypertension */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Hypertension History
                </label>
                <select
                  value={strokeForm.hypertension}
                  onChange={(e) => setStrokeForm({ ...strokeForm, hypertension: parseInt(e.target.value, 10) })}
                  className="medical-input"
                >
                  <option value={0}>No (0)</option>
                  <option value={1}>Yes (1)</option>
                </select>
              </div>

              {/* Heart Disease */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Heart Disease Comorbidity
                </label>
                <select
                  value={strokeForm.heart_disease}
                  onChange={(e) => setStrokeForm({ ...strokeForm, heart_disease: parseInt(e.target.value, 10) })}
                  className="medical-input"
                >
                  <option value={0}>No (0)</option>
                  <option value={1}>Yes (1)</option>
                </select>
              </div>

              {/* Smoking Status */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Smoking Status
                </label>
                <select
                  value={strokeForm.smoking_status}
                  onChange={(e) => setStrokeForm({ ...strokeForm, smoking_status: e.target.value })}
                  className="medical-input"
                >
                  <option value="never smoked">Never Smoked</option>
                  <option value="formerly smoked">Formerly Smoked</option>
                  <option value="smokes">Smokes</option>
                </select>
              </div>

              {/* Work Type */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Work Type
                </label>
                <select
                  value={strokeForm.work_type}
                  onChange={(e) => setStrokeForm({ ...strokeForm, work_type: e.target.value })}
                  className="medical-input"
                >
                  <option value="Private">Private</option>
                  <option value="Self-employed">Self-employed</option>
                  <option value="Govt_job">Government Job</option>
                  <option value="children">Children</option>
                </select>
              </div>

              {/* Residence Type */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Residence Type
                </label>
                <select
                  value={strokeForm.Residence_type}
                  onChange={(e) => setStrokeForm({ ...strokeForm, Residence_type: e.target.value })}
                  className="medical-input"
                >
                  <option value="Urban">Urban</option>
                  <option value="Rural">Rural</option>
                </select>
              </div>

            </div>

            {/* Action Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="medical-btn-success w-full py-3.5 text-sm font-bold"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{loadingStep || 'Executing Stacking Meta-Ensemble...'}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Calculate Cardiovascular Stroke Risk</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
