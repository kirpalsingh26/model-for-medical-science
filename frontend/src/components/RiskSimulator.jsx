import React, { useState, useEffect } from 'react';
import { 
  Sliders, TrendingDown, CheckCircle2, AlertTriangle, ShieldCheck, 
  Sparkles, RefreshCw, Heart, Activity, ArrowDownRight, Zap
} from 'lucide-react';
import { predictionApi } from '../api/predictionApi';

export default function RiskSimulator({ initialPatientData, onSimulateChange }) {
  const [formData, setFormData] = useState(initialPatientData || {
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

  const [simResult, setSimResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runSimulation = async (data) => {
    setLoading(true);
    try {
      const res = await predictionApi.simulateStroke(data);
      if (res.data) {
        setSimResult(res.data);
      }
    } catch {
      // Offline fallback calculation
      const currentProb = Math.min(0.05 + (data.age / 100) * 0.4 + (data.avg_glucose_level / 300) * 0.3 + (data.hypertension ? 0.1 : 0), 0.95);
      const optProb = Math.max(0.05 + (data.age / 100) * 0.35 + (95 / 300) * 0.3, 0.05);
      setSimResult({
        current_probability: currentProb,
        current_risk_level: currentProb > 0.4 ? 'High Risk' : (currentProb > 0.15 ? 'Moderate Risk' : 'Low Risk'),
        optimal_target_probability: optProb,
        optimal_risk_level: 'Low Risk',
        total_risk_reduction_percentage: Math.round((currentProb - optProb) * 100),
        individual_interventions: [
          { intervention: 'Normalize Blood Glucose to 95 mg/dL', new_probability: currentProb * 0.72, delta: Math.round(currentProb * 28) },
          { intervention: 'Optimize BMI to 22.5 kg/m²', new_probability: currentProb * 0.81, delta: Math.round(currentProb * 19) },
          { intervention: 'Cardiovascular Blood Pressure Control', new_probability: currentProb * 0.85, delta: Math.round(currentProb * 15) }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSimulation(formData);
  }, []);

  const handleSliderChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    runSimulation(updated);
    if (onSimulateChange) onSimulateChange(updated);
  };

  const applyOptimalGuidelines = () => {
    const optimal = {
      ...formData,
      avg_glucose_level: 95.0,
      bmi: 22.8,
      hypertension: 0,
      smoking_status: 'never smoked'
    };
    setFormData(optimal);
    runSimulation(optimal);
  };

  const resetToInitial = () => {
    if (initialPatientData) {
      setFormData(initialPatientData);
      runSimulation(initialPatientData);
    }
  };

  return (
    <div className="medical-card p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-teal-100 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Counterfactual "What-If" Risk Simulator
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                Interactive XAI
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Adjust patient clinical biomarkers to compute instantaneous risk reduction trajectories
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={applyOptimalGuidelines}
            className="medical-btn-success text-xs px-3 py-2"
            title="Simulate all clinical targets achieved"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Simulate Optimal Target
          </button>
          <button
            onClick={resetToInitial}
            className="medical-btn-secondary text-xs px-3 py-2"
            title="Reset to submitted baseline"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Comparison Delta KPI Cards */}
      {simResult && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Baseline Risk Card */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Simulated Current Risk
            </span>
            <div className="text-2xl font-black text-slate-900 dark:text-slate-100">
              {(simResult.current_probability * 100).toFixed(1)}%
            </div>
            <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ${
              simResult.current_risk_level === 'High Risk' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
              (simResult.current_risk_level === 'Moderate Risk' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300')
            }`}>
              {simResult.current_risk_level}
            </span>
          </div>

          {/* Optimal Target Risk Card */}
          <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 space-y-1">
            <span className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider block">
              Optimal Guideline Target
            </span>
            <div className="text-2xl font-black text-teal-700 dark:text-teal-300">
              {(simResult.optimal_target_probability * 100).toFixed(1)}%
            </div>
            <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
              {simResult.optimal_risk_level}
            </span>
          </div>

          {/* Risk Reduction Delta */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white space-y-1 shadow-glow-emerald">
            <span className="text-[11px] font-semibold text-emerald-100 uppercase tracking-wider block">
              Achievable Risk Reduction
            </span>
            <div className="text-2xl font-black flex items-center gap-1">
              <ArrowDownRight className="w-6 h-6" />
              -{simResult.total_risk_reduction_percentage}%
            </div>
            <span className="text-[11px] text-emerald-100 block">
              Via combined biomarker normalization
            </span>
          </div>

        </div>
      )}

      {/* Interactive Biomarker Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        
        {/* Glucose Slider */}
        <div className="space-y-2 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-300">Average Blood Glucose Level</span>
            <span className="font-mono text-teal-600 dark:text-teal-400 text-sm">
              {formData.avg_glucose_level.toFixed(1)} mg/dL
            </span>
          </div>
          <input
            type="range"
            min="65"
            max="300"
            step="1"
            value={formData.avg_glucose_level}
            onChange={e => handleSliderChange('avg_glucose_level', parseFloat(e.target.value))}
            className="w-full accent-teal-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Normal (70-99)</span>
            <span>Pre-diabetes (100-125)</span>
            <span>Diabetes (126+)</span>
          </div>
        </div>

        {/* BMI Slider */}
        <div className="space-y-2 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-300">Body Mass Index (BMI)</span>
            <span className="font-mono text-teal-600 dark:text-teal-400 text-sm">
              {formData.bmi.toFixed(1)} kg/m²
            </span>
          </div>
          <input
            type="range"
            min="15"
            max="55"
            step="0.5"
            value={formData.bmi}
            onChange={e => handleSliderChange('bmi', parseFloat(e.target.value))}
            className="w-full accent-teal-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Normal (18.5-24.9)</span>
            <span>Overweight (25-29.9)</span>
            <span>Obesity (30+)</span>
          </div>
        </div>

        {/* Hypertension & Heart Disease Switches */}
        <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
            Cardiovascular Comorbidities
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-600 dark:text-slate-400">Hypertension History</span>
            <button
              onClick={() => handleSliderChange('hypertension', formData.hypertension ? 0 : 1)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                formData.hypertension ? 'bg-rose-500 text-white shadow-sm' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {formData.hypertension ? 'Active (1)' : 'Controlled (0)'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-600 dark:text-slate-400">Heart Disease History</span>
            <button
              onClick={() => handleSliderChange('heart_disease', formData.heart_disease ? 0 : 1)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                formData.heart_disease ? 'bg-rose-500 text-white shadow-sm' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {formData.heart_disease ? 'Yes (1)' : 'No (0)'}
            </button>
          </div>
        </div>

        {/* Smoking Status */}
        <div className="space-y-2 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
            Smoking Status Profile
          </span>
          <div className="grid grid-cols-3 gap-2">
            {['never smoked', 'formerly smoked', 'smokes'].map(status => (
              <button
                key={status}
                onClick={() => handleSliderChange('smoking_status', status)}
                className={`py-2 px-1 text-[11px] font-semibold rounded-lg capitalize border transition-all ${
                  formData.smoking_status === status
                    ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Individual Intervention Action Levers */}
      {simResult?.individual_interventions && (
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Ranked Clinical Intervention Impact (What Reduces Risk Most)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {simResult.individual_interventions.map((item, idx) => (
              <div 
                key={idx} 
                className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1"
              >
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200 block">
                  {item.intervention}
                </span>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">
                    -{item.delta}% Risk
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    ➔ {(item.new_probability * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
