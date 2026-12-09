import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Loader2, ShieldCheck, UserCheck } from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import EmptyState from '../../components/common/EmptyState';
import ErrorBanner from '../../components/common/ErrorBanner';
import LoadingState from '../../components/common/LoadingState';
import {
  fetchMyMatches,
  fetchVerificationQuestions,
  submitVerificationAnswers,
} from '../../services/api';

export default function OwnershipVerificationPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const matchId = searchParams.get('matchId') || '';

  const [matches, setMatches] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [resultMsg, setResultMsg] = useState('');

  const loadVerificationContext = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const matchRes = await fetchMyMatches();
      const availableMatches = matchRes?.matches || [];
      setMatches(availableMatches);

      const activeId = matchId || availableMatches[0]?.id || availableMatches[0]?._id;
      if (activeId) {
        if (!matchId) setSearchParams({ matchId: activeId }, { replace: true });
        const qRes = await fetchVerificationQuestions(activeId);
        setQuestions(qRes?.questions || []);
      } else {
        setQuestions([]);
      }
    } catch (err) {
      if (err.status === 404) {
        setMatches([]);
        setQuestions([]);
      } else {
        setError(err.message || 'Unable to load verification challenge.');
      }
    } finally {
      setLoading(false);
    }
  }, [matchId, setSearchParams]);

  useEffect(() => {
    loadVerificationContext();
  }, [loadVerificationContext]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!matchId) return;

    setSubmitting(true);
    setError('');
    setResultMsg('');
    try {
      const formatted = questions.map((q) => ({
        questionId: q.id || q._id,
        answerText: answers[q.id || q._id] || '',
      }));
      const res = await submitVerificationAnswers(matchId, formatted);
      setResultMsg(
        res?.message || 'Answers submitted to the Ownership Verification Agent for evaluation.'
      );
    } catch (err) {
      setError(err.message || 'Failed to submit verification answers.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell
      title="Ownership Verification"
      subtitle="Answer AI-generated ownership questions derived from confidential item details."
    >
      <div className="max-w-3xl space-y-5">
        <div className="flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-xs text-brand-900">
          <ShieldCheck className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Zero Passwords or OTP Policy</p>
            <p className="mt-0.5">
              FindIt AI only asks about physical item attributes, markings, or contents. Uncertain evaluations automatically route to administrator review.
            </p>
          </div>
        </div>

        <ErrorBanner message={error} onRetry={loadVerificationContext} />

        {resultMsg && (
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{resultMsg}</span>
          </div>
        )}

        {loading ? (
          <LoadingState message="Loading ownership verification questions..." />
        ) : matches.length === 0 || questions.length === 0 ? (
          <EmptyState
            icon={UserCheck}
            title="No active verification challenges"
            description="When a potential match requires ownership confirmation, our Ownership Verification Agent will generate item-specific questions here."
          />
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-5"
          >
            {questions.map((q, idx) => {
              const qId = q.id || q._id;
              return (
                <div key={qId} className="space-y-2">
                  <label className="block text-sm font-semibold text-navy-900">
                    {idx + 1}. {q.questionText}
                  </label>
                  {q.questionType === 'multiple_choice' && Array.isArray(q.options) ? (
                    <div className="space-y-2">
                      {q.options.map((option) => (
                        <label
                          key={option}
                          className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer text-sm"
                        >
                          <input
                            type="radio"
                            name={`q-${qId}`}
                            value={option}
                            required
                            checked={answers[qId] === option}
                            onChange={(e) =>
                              setAnswers((prev) => ({ ...prev, [qId]: e.target.value }))
                            }
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <textarea
                      rows={2}
                      required
                      value={answers[qId] || ''}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [qId]: e.target.value }))
                      }
                      placeholder="Enter your answer..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  )}
                </div>
              );
            })}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? 'Evaluating...' : 'Submit Verification Answers'}
              </button>
            </div>
          </form>
        )}
      </div>
    </AppShell>
  );
}
