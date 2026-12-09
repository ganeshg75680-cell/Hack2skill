import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  FolderSearch,
  PackageCheck,
  ShieldAlert,
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import StatCard from '../../components/common/StatCard';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import StatusBadge from '../../components/common/StatusBadge';
import AnalyticsBarChart from '../../components/charts/AnalyticsBarChart';
import { fetchAdminOverview, resolveAdminReview } from '../../services/api';

export default function AdminDashboard() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadOverview = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchAdminOverview();
      setOverview(res);
    } catch (err) {
      if (err.status === 404) {
        setOverview({
          stats: { totalItems: 0, activeMatches: 0, disputedCases: 0, recoveredCount: 0 },
          categoryBreakdown: [],
          reviewQueue: [],
          pendingApi: true,
        });
      } else {
        setError(err.message || 'Unable to load administrator overview.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleDecision = async (matchId, decision) => {
    try {
      await resolveAdminReview(matchId, decision, 'Reviewed via Admin Dashboard');
      await loadOverview();
    } catch (err) {
      setError(err.message || 'Unable to submit review decision.');
    }
  };

  const stats = overview?.stats || {};
  const reviewQueue = overview?.reviewQueue || [];

  return (
    <AppShell
      title="Administrator Dashboard"
      subtitle="Oversee reports, disputed verifications, flagged items, and platform recovery analytics."
      actions={
        <Link
          to="/admin/agents"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold"
        >
          <Activity className="h-4 w-4" />
          Agent Monitoring
        </Link>
      }
    >
      <div className="space-y-6">
        {overview?.pendingApi && (
          <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-xs text-brand-900">
            <strong>Phase 3 Admin UI Ready:</strong> Live analytics and dispute review actions will activate as soon as Phase 4 &amp; Phase 7 admin endpoints are added.
          </div>
        )}

        <ErrorBanner message={error} onRetry={loadOverview} />

        {loading ? (
          <LoadingState message="Loading administrator telemetry..." />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Total Reports"
                value={stats.totalItems || 0}
                subtitle="Lost & found items"
                icon={FolderSearch}
                accent="navy"
              />
              <StatCard
                title="Active Matches"
                value={stats.activeMatches || 0}
                subtitle="Pending or verifying"
                icon={Activity}
                accent="blue"
              />
              <StatCard
                title="Human Review Queue"
                value={stats.disputedCases || 0}
                subtitle="Uncertain or disputed"
                icon={AlertTriangle}
                accent="amber"
              />
              <StatCard
                title="Recovered Items"
                value={stats.recoveredCount || 0}
                subtitle="Confirmed handovers"
                icon={PackageCheck}
                accent="emerald"
              />
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5">
                <AnalyticsBarChart
                  title="Reports by Category"
                  subtitle="Distribution across item classifications"
                  data={overview?.categoryBreakdown || []}
                />
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-navy-900">
                      Human Review &amp; Dispute Queue
                    </h2>
                    <p className="text-xs text-slate-500">
                      Uncertain verifications and flagged reports escalated by AdminMonitoringAgent
                    </p>
                  </div>
                  <ShieldAlert className="h-5 w-5 text-amber-600" />
                </div>

                {reviewQueue.length === 0 ? (
                  <EmptyState
                    icon={CheckCircle2}
                    title="No cases waiting for human review"
                    description="Disputed recoveries, duplicate submissions, and uncertain verification matches will appear here for administrator approval."
                  />
                ) : (
                  <div className="space-y-3">
                    {reviewQueue.map((item) => {
                      const id = item.id || item._id;
                      return (
                        <div
                          key={id}
                          className="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-navy-900">
                                Match #{String(id).slice(-6).toUpperCase()}
                              </span>
                              <StatusBadge status={item.status} />
                            </div>
                            <p className="text-xs text-slate-600 mt-1">{item.explanation}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDecision(id, 'approve')}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDecision(id, 'reject')}
                              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
