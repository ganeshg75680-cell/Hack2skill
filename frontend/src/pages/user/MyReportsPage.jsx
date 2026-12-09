import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FilePlus2, FolderSearch, MapPin } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import StatusBadge from '../../components/common/StatusBadge';
import { CATEGORY_LABELS } from '../../utils/constants';
import { fetchMyReports } from '../../services/api';

export default function MyReportsPage() {
  const [items, setItems] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadReports = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchMyReports();
      setItems(res?.items || []);
    } catch (err) {
      if (err.status === 404) {
        setItems([]);
      } else {
        setError(err.message || 'Unable to load your reports.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const filtered = items.filter((item) =>
    filterType === 'all' ? true : item.reportType === filterType
  );

  return (
    <AppShell
      title="My Reports"
      subtitle="Track every lost and found item you have submitted."
      actions={
        <Link
          to="/report-lost"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold"
        >
          <FilePlus2 className="h-4 w-4" />
          New Report
        </Link>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          {['all', 'lost', 'found'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilterType(type)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-colors ${
                filterType === type
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {type === 'all' ? 'All Reports' : `${type} Items`}
            </button>
          ))}
        </div>

        <ErrorBanner message={error} onRetry={loadReports} />

        {loading ? (
          <LoadingState message="Fetching your submitted reports..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={FolderSearch}
            title="No reports found"
            description="Your submitted lost and found item reports will appear here with real-time matching and recovery statuses."
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <div
                key={item.id || item._id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        item.reportType === 'lost'
                          ? 'bg-brand-50 text-brand-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {item.reportType}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <h3 className="text-base font-bold text-navy-900 mt-3">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {CATEGORY_LABELS[item.category] || item.category}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2">{item.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-brand-600 shrink-0" />
                    <span className="truncate">{item.locationName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>
                      {item.eventDate ? new Date(item.eventDate).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
