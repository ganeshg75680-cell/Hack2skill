import { Inbox } from 'lucide-react';

export default function EmptyState({
  icon,
  title,
  description,
  action = null,
}) {
  const IconComponent = icon || Inbox;
  return (
    <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center animate-fade-up">
      <div className="mx-auto h-12 w-12 rounded-xl bg-navy-50 text-navy-700 flex items-center justify-center border border-navy-100">
        <IconComponent className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-navy-900 mt-4">{title}</h3>
      {description && (
        <p className="text-sm text-slate-500 max-w-md mx-auto mt-1.5 leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
