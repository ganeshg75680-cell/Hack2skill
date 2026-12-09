import { useCallback, useEffect, useState } from 'react';
import { Calendar, List, Map as MapIcon, MapPin, Search, SearchCheck } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import StatusBadge from '../../components/common/StatusBadge';
import ItemsMapView from '../../components/maps/ItemsMapView';
import { CATEGORY_LABELS, ITEM_CATEGORIES } from '../../utils/constants';
import { fetchItems } from '../../services/api';

export default function BrowseItemsPage() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [reportType, setReportType] = useState('');
  const [category, setCategory] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchItems({ q: query, reportType, category });
      setItems(res?.items || []);
    } catch (err) {
      if (err.status === 404) {
        setItems([]);
      } else {
        setError(err.message || 'Unable to fetch lost & found items.');
      }
    } finally {
      setLoading(false);
    }
  }, [query, reportType, category]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  return (
    <AppShell
      title="Browse Lost & Found Items"
      subtitle="Search public item reports across campus and inspect locations on OpenStreetMap."
      actions={
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              viewMode === 'grid' ? 'bg-navy-900 text-white' : 'text-slate-600'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            Cards
          </button>
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              viewMode === 'map' ? 'bg-navy-900 text-white' : 'text-slate-600'
            }`}
          >
            <MapIcon className="h-3.5 w-3.5" />
            Map
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-card grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by item title, brand, color, or location..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">All Report Types</option>
            <option value="lost">Lost Only</option>
            <option value="found">Found Only</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">All Categories</option>
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <ErrorBanner message={error} onRetry={loadItems} />

        {loading ? (
          <LoadingState message="Searching public item registry..." />
        ) : items.length === 0 ? (
          <EmptyState
            icon={SearchCheck}
            title="No matching public items"
            description="No public lost or found reports match your current filters. Confidential verification notes are always excluded from public browsing."
          />
        ) : viewMode === 'map' ? (
          <ItemsMapView items={items} heightClass="h-[460px]" />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => (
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
                  <p className="text-xs text-slate-500 mt-0.5">
                    {CATEGORY_LABELS[item.category] || item.category}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3">{item.description}</p>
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
