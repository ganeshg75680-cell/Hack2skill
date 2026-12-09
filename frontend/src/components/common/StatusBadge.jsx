import { STATUS_META } from '../../utils/constants';

const TONE_CLASSES = {
  blue: 'bg-brand-50 text-brand-700 border-brand-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  purple: 'bg-purple-50 text-purple-700 border-purple-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  red: 'bg-red-50 text-red-700 border-red-200',
};

export default function StatusBadge({ status, className = '' }) {
  const meta = STATUS_META[status] || {
    label: status ? String(status).replace(/_/g, ' ') : 'Unknown',
    tone: 'slate',
  };
  const toneClass = TONE_CLASSES[meta.tone] || TONE_CLASSES.slate;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${toneClass} ${className}`}
    >
      {meta.label}
    </span>
  );
}
