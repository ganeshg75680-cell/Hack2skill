import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, PackageCheck } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import StatusBadge from '../../components/common/StatusBadge';
import { fetchRecoveries, updateRecoveryStatus } from '../../services/api';

export default function RecoveryTrackingPage() {
  const [recoveries, setRecoveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRecoveries = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchRecoveries();
      setRecoveries(res?.recoveries || []);
    } catch (err) {
      if (err.status === 404) {
        setRecoveries([]);
      } else {
        setError(err.message || 'Unable to load recovery records.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecoveries();
  }, []);

  const handleConfirm = async (id) => {
    try {
      const res = await updateRecoveryStatus(id, { action: 'confirm_handover' });
      const updated = res?.recovery;
      if (updated) {
        setRecoveries((prev) =>
          prev.map((r) => ((r.id || r._id) === id ? updated : r))
        );
      }
    } catch (err) {
      setError(err.message || 'Unable to confirm handover.');
    }
  };

  return (
    <AppShell
      title="Recovery Tracking"
      subtitle="Coordinate safe handover locations and track dual confirmation from finder and owner."
    >
      <div className="space-y-5">
        <ErrorBanner message={error} onRetry={loadRecoveries} />

        {loading ? (
          <LoadingState message="Loading active recovery coordinations..." />
        ) : recoveries.length === 0 ? (
          <EmptyState
            icon={PackageCheck}
            title="No active recoveries yet"
            description="Once ownership verification passes, the Recovery Coordination Agent will schedule handover tracking here."
          />
        ) : (
          <div className="space-y-4">
            {recoveries.map((rec) => {
              const id = rec.id || rec._id;
              return (
                <div
                  key={id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base font-bold text-navy-900">
                        Recovery Case #{String(id).slice(-6).toUpperCase()}
                      </h3>
                      <StatusBadge status={rec.status} />
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-brand-600" />
                        {rec.handoverLocation || 'Handover point pending'}
                      </span>
                      {rec.scheduledAt && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {new Date(rec.scheduledAt).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {rec.status !== 'confirmed_received' && rec.status !== 'cancelled' && (
                    <button
                      type="button"
                      onClick={() => handleConfirm(id)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Confirm Handover
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
