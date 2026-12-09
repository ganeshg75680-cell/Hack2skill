import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import StatusBadge from '../../components/common/StatusBadge';
import MatchBreakdownRing from '../../components/charts/MatchBreakdownRing';
import { fetchMyMatches } from '../../services/api';

export default function PotentialMatchesPage() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMatches = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchMyMatches();
      setMatches(res?.matches || []);
    } catch (err) {
      if (err.status === 404) {
        setMatches([]);
      } else {
        setError(err.message || 'Unable to load AI potential matches.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatches();
  }, []);

  return (
    <AppShell
      title="AI Potential Matches"
      subtitle="Ranked candidate pairs discovered by the Smart Matching Agent across visual, semantic, spatial, and temporal signals."
    >
      <div className="space-y-5">
        <ErrorBanner message={error} onRetry={loadMatches} />

        {loading ? (
          <LoadingState message="Loading AI potential matches..." />
        ) : matches.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No AI potential matches yet"
            description="Once lost and found reports are analyzed by the Image Intelligence and Smart Matching agents, ranked match candidates with explanations will appear here."
          />
        ) : (
          <div className="space-y-4">
            {matches.map((match) => {
              const id = match.id || match._id;
              return (
                <div
                  key={id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-5">
                    <MatchBreakdownRing score={match.overallScore} />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-navy-900">
                          {match.lostItem?.title || 'Lost Item'} ↔ {match.foundItem?.title || 'Found Item'}
                        </h3>
                        <StatusBadge status={match.status} />
                      </div>
                      <p className="text-sm text-slate-600">{match.explanation}</p>
                      <div className="flex flex-wrap gap-3 pt-1 text-xs text-slate-500">
                        {match.visualScore !== null && <span>Visual: {Math.round(match.visualScore)}%</span>}
                        {match.semanticScore !== null && <span>Text: {Math.round(match.semanticScore)}%</span>}
                        {match.locationScore !== null && <span>Location: {Math.round(match.locationScore)}%</span>}
                        {match.temporalScore !== null && <span>Time: {Math.round(match.temporalScore)}%</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      to={`/verification?matchId=${id}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-sm transition-colors"
                    >
                      Verify Ownership
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
