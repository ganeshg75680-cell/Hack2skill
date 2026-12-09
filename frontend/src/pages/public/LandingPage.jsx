import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  Bot,
  Camera,
  CheckCircle2,
  Cpu,
  EyeOff,
  Lock,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import PublicNavbar from '../../components/layout/PublicNavbar';
import PublicFooter from '../../components/layout/PublicFooter';
import { AI_AGENTS } from '../../utils/constants';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Report & Pin Location',
    description:
      'Submit lost or found details with photographs, OpenStreetMap coordinates, timestamps, and private verification clues.',
    icon: MapPin,
  },
  {
    step: '02',
    title: 'Vision & Smart Matching',
    description:
      'Image Intelligence extracts traits via Gemini Vision while Smart Matching ranks candidates across visual, text, time, and location signals.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Private Ownership Verification',
    description:
      'Ownership Verification generates safe, item-specific questions from confidential notes without exposing secrets or requesting passwords.',
    icon: UserCheck,
  },
  {
    step: '04',
    title: 'Coordinated Safe Recovery',
    description:
      'Notification & Recovery agents guide both parties to an agreed handover spot with dual confirmation and admin oversight for disputes.',
    icon: PackageCheck,
  },
];

const SECURITY_PILLARS = [
  {
    title: 'Confidential Details Stay Private',
    description:
      'Hidden serial numbers, internal bag contents, and secret marks are stored separately from public item listings.',
    icon: EyeOff,
  },
  {
    title: 'Protected Image Storage',
    description:
      'Uploaded photographs are validated for MIME type and file size and stored in private authenticated storage.',
    icon: Lock,
  },
  {
    title: 'Human Review on Disputes',
    description:
      'Uncertain verification answers, duplicate submissions, and contested recoveries escalate automatically to administrators.',
    icon: ShieldCheck,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-400/30 text-brand-200 text-xs font-semibold">
              <Bot className="h-4 w-4 text-brand-400" />
              <span>Multi-Agent Lost &amp; Found Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Reuniting Lost Belongings with{' '}
              <span className="text-brand-400">Autonomous AI Precision</span>
            </h1>

            <p className="text-base sm:text-lg text-navy-200 max-w-2xl leading-relaxed">
              FindIt AI coordinates six specialized AI agents to analyze item photos, rank
              cross-modal matches across location and time, verify true ownership privately,
              and track safe recovery from report to handover.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-elevated transition-all"
              >
                Create Student Account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-all"
              >
                Sign In to Workspace
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-navy-800/80 max-w-lg">
              <div>
                <p className="text-2xl font-bold text-white">6 Agents</p>
                <p className="text-xs text-navy-300 mt-0.5">Orchestrated Pipeline</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Gemini AI</p>
                <p className="text-xs text-navy-300 mt-0.5">Vision &amp; Verification</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Zero Leaks</p>
                <p className="text-xs text-navy-300 mt-0.5">Isolated Secrets</p>
              </div>
            </div>
          </div>

          {/* Agent Pipeline Visual Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-navy-900/90 border border-navy-700/80 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-navy-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-5 w-5 text-brand-400" />
                  <span className="text-sm font-semibold text-white">
                    Central Agent Orchestrator
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Structured JSON
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { icon: Camera, label: 'Image Intelligence Agent', tag: 'Vision Extract' },
                  { icon: Sparkles, label: 'Smart Matching Agent', tag: 'Ranked Score' },
                  { icon: UserCheck, label: 'Ownership Verification Agent', tag: 'Private Q&A' },
                  { icon: BellRing, label: 'Notification & Recovery Agents', tag: 'Handover' },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-navy-950/80 border border-navy-800"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-brand-600/20 text-brand-300 flex items-center justify-center">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-navy-100">
                          {row.label}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-brand-300 bg-brand-500/10 px-2 py-0.5 rounded-md">
                        {row.tag}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section id="problem" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
              Problem &amp; Solution
            </p>
            <h2 className="text-3xl font-bold text-navy-900 mt-2">
              Why Traditional Lost &amp; Found Fails — and How FindIt AI Fixes It
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-card">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                The Problem
              </span>
              <h3 className="text-xl font-bold text-navy-900 mt-4">
                Fragmented Reports &amp; Unverified Claims
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  <span>
                    Students scroll endlessly through chat groups and spreadsheets with inconsistent descriptions.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  <span>
                    Posting full item photos publicly allows bad actors to claim items they do not own.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  <span>
                    No structured audit trail exists for disputed handovers or duplicate reports.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-navy-900 text-white rounded-2xl border border-navy-800 p-8 shadow-elevated">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/20 text-brand-200 border border-brand-400/30">
                The FindIt AI Solution
              </span>
              <h3 className="text-xl font-bold mt-4">
                Autonomous Matching with Confidential Verification
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-navy-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>
                    Gemini Vision automatically extracts colors, brand, visible text, and distinctive wear marks.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>
                    Multi-signal scoring explains why a lost and found report match across space, time, and visuals.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>
                    Private verification records remain isolated so only true owners can pass AI verification challenges.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Specialized AI Agents */}
      <section id="agents" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
              Multi-Agent Architecture
            </p>
            <h2 className="text-3xl font-bold text-navy-900 mt-2">
              Six Specialized AI Agents Coordinated End-to-End
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              Each agent executes an independent, auditable step via structured JSON payloads logged by the central orchestrator.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI_AGENTS.map((agent, idx) => (
              <div
                key={agent.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:shadow-elevated p-6 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="h-9 w-9 rounded-xl bg-navy-900 text-white text-xs font-bold flex items-center justify-center">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold text-brand-700 bg-brand-50 border border-brand-200 px-2.5 py-0.5 rounded-full">
                    {agent.role}
                  </span>
                </div>
                <h3 className="text-base font-bold text-navy-900">{agent.name}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{agent.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-400">
              How To Use FindIt AI
            </p>
            <h2 className="text-3xl font-bold mt-2">From Report to Recovery in Four Clear Stages</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-navy-900/90 border border-navy-800 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-10 w-10 rounded-xl bg-brand-600/20 text-brand-300 border border-brand-500/30 flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-navy-400">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-navy-200 mt-2 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security & Features */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
              Enterprise-Grade Safeguards
            </p>
            <h2 className="text-3xl font-bold text-navy-900 mt-2">
              Privacy-First Verification &amp; Human Accountability
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card"
                >
                  <div className="h-11 w-11 rounded-xl bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-navy-900">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
