export const MRI_CLASSES = {
  POSITIVE: 'Tumor Positive',
  NEGATIVE: 'Normal Negative'
};

export function getMriRiskColor(probability) {
  if (probability >= 0.75) return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800';
  if (probability >= 0.5) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800';
  return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800';
}
