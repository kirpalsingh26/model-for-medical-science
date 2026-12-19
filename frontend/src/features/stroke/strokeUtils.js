export const DEFAULT_STROKE_INPUTS = {
  age: 62,
  gender: 'Female',
  avg_glucose_level: 145.5,
  bmi: 29.8,
  hypertension: 1,
  heart_disease: 0,
  ever_married: 'Yes',
  work_type: 'Private',
  Residence_type: 'Urban',
  smoking_status: 'never smoked'
};

export function getStrokeRiskColor(probability) {
  if (probability >= 0.5) return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800';
  if (probability >= 0.25) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800';
  return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800';
}
