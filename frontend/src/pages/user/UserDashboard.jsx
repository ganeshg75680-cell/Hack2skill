import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  FilePlus2,
  FolderSearch,
  MapPin,
  PackageCheck,
  Sparkles,
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import StatCard from '../../components/common/StatCard';
import EmptyState from '../../components/common/EmptyState';
import LoadingState from '../../components/common/LoadingState';
import StatusBadge from '../../components/common/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import {
  fetchMyMatches,
  fetchMyReports,
  fetchNotifications,
  fetchRecoveries,
} from '../../services/api';

async function safeFetchList(fn, key) {
  try {
    const res = await fn();
    return { data: res?.[key] || res?.items || [], pendingApi: false };
  } catch (err) {
    if (err.status === 404) {
      return { data: [], pendingApi: true };
    }
    return { data: [], error: err.message };
  }
}

export default function UserDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [state, setState] = useState({
    reports: [],
    matches: [],
    notifications: [],
    recoveries: [],
    pendingApis: false,
  });

  useEffect(() => {
    let active = true;
    const loadDashboard = async () => {
      setLoading(true);
      const [reportsRes, matchesRes, notifRes, recoveryRes] = await Promise.all([
        safeFetchList(fetchMyReports, 'items'),
        safeFetchList(fetchMyMatches, 'matches'),
        safeFetchList(fetchNotifications, 'notifications'),
        safeFetchList(fetchRecoveries, 'recoveries'),
      ]);

      if (!active) return;
      setState({
        reports: reportsRes.data,
        matches: matchesRes.data,
        notifications: notifRes.data,
        recoveries: recoveryRes.data,
        pendingApis:
          reportsRes.pendingApi ||
          matchesRes.pendingApi ||
          notifRes.pendingApi ||
          recoveryRes.pendingApi,
      });
      setLoading(false);
    };

    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const unreadCount = state.notifications.filter((n) => !n.isRead).length;

  return (
    <AppShell
      title={`Welcome back, ${user?.fullName || 'Student'}`}
      subtitle="Monitor your lost & found reports, AI match alerts, and active recoveries."
      actions={
        <>
          <Link
            to="/report-lost"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            <FilePlus2 className="h-4 w-4" />
            Report Lost
          </Link>
          <Link
            to="/report-found"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            <MapPin className="h-4 w-4" />
            Report Found
          </Link>
        </>
      }
    >
      <div className="space-y-6">
        {state.pendingApis && (
          <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-xs text-brand-900">
            <strong>Phase 3 UI Ready:</strong> Item, Match, Notification, and Recovery REST endpoints will connect automatically when Phase 4 backend APIs are implemented.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="My Reports"
            value={state.reports.length}
            subtitle="Lost & found submissions"
            icon={FolderSearch}
            accent="navy"
          />
          <StatCard
            title="AI Potential Matches"
            value={state.matches.length}
            subtitle="Ranked candidate pairs"
            icon={Sparkles}
            accent="blue"
          />
          <StatCard
            title="Unread Alerts"
            value={unreadCount}
            subtitle="Notification center"
            icon={Bell}
            accent="amber"
          />
          <StatCard
            title="Active Recoveries"
            value={state.recoveries.length}
            subtitle="Handover tracking"
            icon={PackageCheck}
            accent="emerald"
          />
        </div>

        {loading ? (
          <LoadingState message="Loading your dashboard activity..." />
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-navy-900">Recent Reports</h2>
                <Link
                  to="/my-reports"
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  View all
                </Link>
              </div>

              {state.reports.length === 0 ? (
                <EmptyState
                  icon={FolderSearch}
                  title="No item reports yet"
                  description="Submit a lost or found report to trigger the Image Intelligence and Smart Matching agents."
                  action={
                    <Link
                      to="/report-lost"
                      className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold"
                    >
                      Submit First Report
                    </Link>
                  }
                />
              ) : (
                <div className="space-y-3">
                  {state.reports.slice(0, 4).map((item) => (
                    <div
                      key={item.id || item._id}
                      className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy-900 truncate">{item.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {item.reportType?.toUpperCase()} • {item.locationName}
                        </p>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-navy-900">Recent AI Matches</h2>
                <Link
                  to="/matches"
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  Open matches
                </Link>
              </div>

              {state.matches.length === 0 ? (
                <EmptyState
                  icon={Sparkles}
                  title="No AI matches detected yet"
                  description="When our Smart Matching Agent detects a strong lost-and-found candidate, it will appear here with a detailed score breakdown."
                />
              ) : (
                <div className="space-y-3">
                  {state.matches.slice(0, 4).map((match) => (
                    <div
                      key={match.id || match._id}
                      className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy-900 truncate">
                          Match Score: {Math.round(match.overallScore || 0)}%
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {match.explanation}
                        </p>
                      </div>
                      <StatusBadge status={match.status} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </AppShell>
  );
}
