import React, { useState } from 'react';
import { Activity, ShieldAlert, Sparkles } from 'lucide-react';
import { GENDER_OPTIONS, SMOKING_OPTIONS, WORK_OPTIONS, RESIDENCE_OPTIONS, MARRIAGE_OPTIONS } from '../../utils/constants';
import { DEFAULT_STROKE_INPUTS } from './strokeUtils';

export default function StrokeForm({ onSubmit, loading = false }) {
  const [formData, setFormData] = useState(DEFAULT_STROKE_INPUTS);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? '' : parseFloat(value)) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const loadPreset = (type) => {
    if (type === 'high_risk') {
      setFormData({
        age: 78,
        gender: 'Male',
        avg_glucose_level: 235.4,
        bmi: 38.2,
        hypertension: 1,
        heart_disease: 1,
        ever_married: 'Yes',
        work_type: 'Self-employed',
        Residence_type: 'Urban',
        smoking_status: 'smokes'
      });
    } else if (type === 'low_risk') {
      setFormData({
        age: 34,
        gender: 'Female',
        avg_glucose_level: 88.0,
        bmi: 22.4,
        hypertension: 0,
        heart_disease: 0,
        ever_married: 'No',
        work_type: 'Private',
        Residence_type: 'Rural',
        smoking_status: 'never smoked'
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Preset Profiles */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Quick Patient Profiles:</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => loadPreset('high_risk')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 hover:bg-rose-100"
          >
            Load High-Risk Profile
          </button>
          <button
            type="button"
            onClick={() => loadPreset('low_risk')}
            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100"
          >
            Load Low-Risk Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
        {/* Age */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Age (Years)
          </label>
          <input
            type="number"
            name="age"
            min="0"
            max="120"
            value={formData.age}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            {GENDER_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        {/* Avg Glucose Level */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Avg Blood Glucose (mg/dL)
          </label>
          <input
            type="number"
            name="avg_glucose_level"
            step="0.1"
            min="40"
            max="400"
            value={formData.avg_glucose_level}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          />
        </div>

        {/* BMI */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Body Mass Index (BMI)
          </label>
          <input
            type="number"
            name="bmi"
            step="0.1"
            min="10"
            max="100"
            value={formData.bmi}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          />
        </div>

        {/* Hypertension */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Hypertension History
          </label>
          <select
            name="hypertension"
            value={formData.hypertension}
            onChange={e => setFormData(prev => ({ ...prev, hypertension: parseInt(e.target.value) }))}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            <option value={0}>No Hypertension (0)</option>
            <option value={1}>Yes - Diagnosed Hypertension (1)</option>
          </select>
        </div>

        {/* Heart Disease */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Heart Disease History
          </label>
          <select
            name="heart_disease"
            value={formData.heart_disease}
            onChange={e => setFormData(prev => ({ ...prev, heart_disease: parseInt(e.target.value) }))}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            <option value={0}>No Heart Disease (0)</option>
            <option value={1}>Yes - Diagnosed Heart Disease (1)</option>
          </select>
        </div>

        {/* Smoking Status */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Smoking Status
          </label>
          <select
            name="smoking_status"
            value={formData.smoking_status}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            {SMOKING_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Work Type */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Work Category
          </label>
          <select
            name="work_type"
            value={formData.work_type}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            {WORK_OPTIONS.map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>

        {/* Residence Type */}
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Residence Type
          </label>
          <select
            name="Residence_type"
            value={formData.Residence_type}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none"
          >
            {RESIDENCE_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <Activity className="w-4 h-4" />
        {loading ? 'Evaluating Stacking Ensemble...' : 'Calculate Cerebrovascular Stroke Risk'}
      </button>
    </form>
  );
}
