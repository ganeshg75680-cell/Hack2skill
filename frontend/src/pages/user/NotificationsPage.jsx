import { useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import { fetchNotifications, markNotificationRead } from '../../services/api';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNotifications = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchNotifications();
      setNotifications(res?.notifications || []);
    } catch (err) {
      if (err.status === 404) {
        setNotifications([]);
      } else {
        setError(err.message || 'Unable to load notifications.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await markNotificationRead(id);
      setNotifications((prev) =>
        prev.map((item) => ((item.id || item._id) === id ? { ...item, isRead: true } : item))
      );
    } catch (err) {
      setError(err.message || 'Failed to mark notification as read.');
    }
  };

  const filtered = notifications.filter((n) => (filter === 'unread' ? !n.isRead : true));

  return (
    <AppShell
      title="Notifications"
      subtitle="Real-time alerts from the Notification Agent for matches, verifications, and recoveries."
    >
      <div className="max-w-4xl space-y-5">
        <div className="flex items-center gap-2">
          {['all', 'unread'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize border ${
                filter === tab
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <ErrorBanner message={error} onRetry={loadNotifications} />

        {loading ? (
          <LoadingState message="Loading your notifications..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="You are all caught up"
            description="When the Notification Agent dispatches match alerts or verification results, they will appear here."
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((n) => {
              const id = n.id || n._id;
              return (
                <div
                  key={id}
                  className={`rounded-2xl border p-5 flex items-start justify-between gap-4 transition-colors ${
                    n.isRead
                      ? 'bg-white border-slate-200'
                      : 'bg-brand-50/50 border-brand-200 shadow-card'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      {!n.isRead && <span className="h-2 w-2 rounded-full bg-brand-600" />}
                      <h3 className="text-sm font-bold text-navy-900">{n.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{n.message}</p>
                    <p className="text-[11px] text-slate-400 mt-2">
                      {n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}
                    </p>
                  </div>

                  {!n.isRead && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-navy-800 hover:bg-slate-100 shrink-0"
                    >
                      <CheckCheck className="h-3.5 w-3.5 text-brand-600" />
                      Mark read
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
