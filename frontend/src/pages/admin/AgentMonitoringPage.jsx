import { useEffect, useState } from 'react';
import { Activity, Bot, RefreshCw } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import StatusBadge from '../../components/common/StatusBadge';
import { AI_AGENTS } from '../../utils/constants';
import { fetchAgentLogs } from '../../services/api';

export default function AgentMonitoringPage() {
  const [logs, setLogs] = useState([]);
  const [agentFilter, setAgentFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadLogs = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchAgentLogs({ agentName: agentFilter });
      setLogs(res?.logs || []);
    } catch (err) {
      if (err.status === 404) {
        setLogs([]);
      } else {
        setError(err.message || 'Unable to load agent execution logs.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agentFilter]);

  return (
    <AppShell
      title="Agent Activity Monitoring"
      subtitle="Inspect execution history, durations, and structured payloads across all 6 AI agents and the Central Orchestrator."
      actions={
        <button
          type="button"
          onClick={loadLogs}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-navy-900 hover:bg-slate-100"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh Logs
        </button>
      }
    >
      <div className="space-y-6">
        {/* Specialized Agent Registry */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AI_AGENTS.map((agent) => (
            <button
              key={agent.id}
              type="button"
              onClick={() =>
                setAgentFilter((prev) => (prev === agent.id ? '' : agent.id))
              }
              className={`text-left rounded-2xl border p-4 transition-all ${
                agentFilter === agent.id
                  ? 'bg-navy-900 text-white border-navy-900 shadow-elevated'
                  : 'bg-white border-slate-200 hover:border-brand-300 shadow-card'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold">{agent.name}</span>
                <Bot
                  className={`h-4 w-4 ${
                    agentFilter === agent.id ? 'text-brand-300' : 'text-brand-600'
                  }`}
                />
              </div>
              <p
                className={`text-xs mt-1 ${
                  agentFilter === agent.id ? 'text-navy-200' : 'text-slate-500'
                }`}
              >
                {agent.role}
              </p>
            </button>
          ))}
        </div>

        <ErrorBanner message={error} onRetry={loadLogs} />

        {loading ? (
          <LoadingState message="Fetching multi-agent execution logs..." />
        ) : logs.length === 0 ? (
          <EmptyState
            icon={Activity}
            title="No agent execution logs recorded yet"
            description="Once the Central Orchestrator runs Vision, Matching, Verification, Notification, Recovery, and Monitoring agents in Phases 5–7, structured execution logs will appear here."
          />
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-3 px-4 font-semibold">Agent</th>
                    <th className="py-3 px-4 font-semibold">Action</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold">Duration</th>
                    <th className="py-3 px-4 font-semibold">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {logs.map((log) => (
                    <tr key={log.id || log._id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-semibold text-navy-900">{log.agentName}</td>
                      <td className="py-3 px-4 text-slate-600">{log.action}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={log.status} />
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-500">
                        {log.durationMs !== null && log.durationMs !== undefined
                          ? `${log.durationMs} ms`
                          : '—'}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-500">
                        {log.createdAt ? new Date(log.createdAt).toLocaleString() : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
