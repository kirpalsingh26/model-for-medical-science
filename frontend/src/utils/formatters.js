export function formatPercent(value, decimals = 1) {
  if (value === null || value === undefined || isNaN(value)) return '0.0%';
  return `${(Number(value) * 100).toFixed(decimals)}%`;
}

export function formatProbability(value) {
  if (value === null || value === undefined || isNaN(value)) return '0.0000';
  return Number(value).toFixed(4);
}

export function formatDateTime(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleString();
}
