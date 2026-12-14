export function money(v) {
  const n = Number(v || 0);
  return 'ETB ' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function niceDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (isNaN(d)) return v;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

const TONES = {
  success: ['active', 'paid', 'occupied', 'completed', 'approved'],
  warning: ['pending', 'in progress', 'reserved', 'draft', 'medium', 'under construction', 'high'],
  danger: ['overdue', 'inactive', 'cancelled', 'expired', 'urgent', 'moved out', 'maintenance'],
  info: ['vacant', 'low', 'archived'],
};

export function statusTone(v) {
  const s = String(v || '').toLowerCase();
  for (const [tone, words] of Object.entries(TONES)) if (words.includes(s)) return tone;
  return 'neutral';
}

export function initials(name = '') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}
