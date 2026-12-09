import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = 'Loading data...' }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-10 flex flex-col items-center justify-center text-center shadow-card">
      <Loader2 className="h-7 w-7 text-brand-600 animate-spin" />
      <p className="text-sm font-medium text-slate-600 mt-3">{message}</p>
    </div>
  );
}
