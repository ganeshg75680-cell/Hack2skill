export default function AnalyticsBarChart({ title, subtitle, data = [] }) {
  const maxVal = Math.max(...data.map((d) => d.value || 0), 1);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-navy-900">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>

      {data.length === 0 ? (
        <div className="h-44 flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg">
          No analytics metrics recorded yet
        </div>
      ) : (
        <div className="space-y-3">
          {data.map((item) => {
            const pct = Math.round(((item.value || 0) / maxVal) * 100);
            return (
              <div key={item.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-navy-800">{item.label}</span>
                  <span className="font-semibold text-navy-900">{item.value}</span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.colorClass || 'bg-brand-600'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
