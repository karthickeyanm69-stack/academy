import React, { useCallback, useEffect, useState } from 'react';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useTakshila } from '../context/TakshilaContext';
import { api } from '../lib/api';
import type { PageRoute } from '../router';
import type { ConsoleDashboardData, LeadStatus } from '../types/takshila';

interface ConsolePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string, mode?: 'demo' | 'login') => void;
}

type ConsoleTab = 'omr' | 'drills' | 'whatsapp' | 'leads';

export const ConsolePage: React.FC<ConsolePageProps> = ({ onNavigate, onOpenModal }) => {
  const { user, authLoading, supabaseConfigured } = useTakshila();
  const [dashboard, setDashboard] = useState<ConsoleDashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ConsoleTab>('omr');
  const [expandedDrillId, setExpandedDrillId] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getConsoleDashboard();
      setDashboard(data);
    } catch (err) {
      setError((err as Error).message || 'Unable to load console dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      void loadDashboard();
    } else {
      setDashboard(null);
    }
  }, [user, loadDashboard]);

  const handleLeadStatusChange = async (id: string, status: LeadStatus) => {
    try {
      const res = await api.updateLeadStatus(id, status);
      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              leads: prev.leads.map((l) => (l.id === id ? res.lead : l)),
            }
          : prev,
      );
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleDeleteBatch = async (id: string) => {
    try {
      await api.deleteOmrBatch(id);
      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              omrBatches: prev.omrBatches.filter((b) => b.id !== id),
              stats: {
                ...prev.stats,
                omrBatchesCount: Math.max(0, prev.stats.omrBatchesCount - 1),
              },
            }
          : prev,
      );
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-surface-subtle">
        <span className="text-sm font-semibold text-ink-secondary">
          Checking institute session...
        </span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-surface-subtle min-h-[75vh] py-16">
        <div className="max-w-lg mx-auto px-6">
          <div className="p-8 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-5 text-center">
            <div className="w-12 h-12 rounded-full bg-royal-light text-royal-vivid flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                admin_panel_settings
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="type-label-upper text-royal-vivid">
                DIRECTOR &amp; HOD ACCESS REQUIRED
              </span>
              <h1 className="type-h2 text-ink-primary">
                Sign In to Institute Console
              </h1>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Sign in with your Supabase Auth institute credentials to access saved Sunday OMR
                batches, generated HOD remedial packs, WhatsApp dispatch logs, and lead inquiries.
              </p>
            </div>

            {!supabaseConfigured && (
              <div className="p-3.5 rounded-md bg-amber-badge/50 border border-amber-200 text-left text-xs text-amber-text leading-relaxed">
                <strong>Supabase Configuration Needed:</strong> Add your{' '}
                <code>SUPABASE_URL</code>, <code>SUPABASE_ANON_KEY</code>, and{' '}
                <code>SUPABASE_SERVICE_ROLE_KEY</code> to <code>.env</code> and execute{' '}
                <code>supabase/schema.sql</code> in your Supabase SQL Editor.
              </div>
            )}

            {error && (
              <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenModal('Director Portal Login', 'login')}
                className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer"
              >
                Sign In or Register Institute Account
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/kpi-studio')}
                className="w-full py-2.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors cursor-pointer"
              >
                Explore KPI Studio
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-subtle min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <section className="hero-wash border-b border-border-soft py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 type-label-upper text-royal-vivid">
                <span>DIRECTOR COMMAND CONSOLE</span>
                <span aria-hidden="true">·</span>
                <span>{user.city}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-pos">{user.plan}</span>
              </div>
              <h1 className="type-h1 text-ink-primary">
                {user.academyName}
              </h1>
              <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
                Signed in as <strong>{user.directorName}</strong> ({user.role} · {user.email})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                  dashboard?.aiConfigured
                    ? 'bg-emerald-50 text-emerald-pos border-emerald-200'
                    : 'bg-surface-white text-royal-primary border-border-soft'
                }`}
              >
                {dashboard?.aiConfigured
                  ? 'Supabase Postgres + Gemini AI Live'
                  : 'Supabase Postgres Connected'}
              </span>
              <button
                type="button"
                onClick={() => void loadDashboard()}
                className="px-4 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-bold text-ink-primary hover:border-royal-vivid cursor-pointer"
              >
                {loading ? 'Refreshing...' : 'Refresh Data'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/kpi-studio')}
                className="px-4 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer"
              >
                Open Live KPI Studio →
              </button>
            </div>
          </div>

          {dashboard && (
            <StaggerGrid stagger={0.06} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StaggerItem y={14}>
                <div className="h-full p-4 rounded-md bg-surface-white border border-border-soft">
                  <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                    Saved OMR Batches
                  </span>
                  <span className="font-mono text-2xl font-extrabold text-royal-primary tabular-nums">
                    {dashboard.stats.omrBatchesCount}
                  </span>
                  <span className="text-[11px] text-ink-secondary block">
                    {dashboard.stats.studentsIndexed} student rows indexed
                  </span>
                </div>
              </StaggerItem>
              <StaggerItem y={14}>
                <div className="h-full p-4 rounded-md bg-surface-white border border-border-soft">
                  <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                    HOD Remedial Drills
                  </span>
                  <span className="font-mono text-2xl font-extrabold text-royal-vivid tabular-nums">
                    {dashboard.stats.drillsCount}
                  </span>
                  <span className="text-[11px] text-ink-secondary block">
                    Ready for Monday 7 AM class
                  </span>
                </div>
              </StaggerItem>
              <StaggerItem y={14}>
                <div className="h-full p-4 rounded-md bg-surface-white border border-border-soft">
                  <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                    WhatsApp Dispatches
                  </span>
                  <span className="font-mono text-2xl font-extrabold text-emerald-pos tabular-nums">
                    {dashboard.stats.dispatchesCount}
                  </span>
                  <span className="text-[11px] text-ink-secondary block">
                    Multilingual parent logs
                  </span>
                </div>
              </StaggerItem>
              <StaggerItem y={14}>
                <div className="h-full p-4 rounded-md bg-surface-white border border-border-soft">
                  <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                    Demo &amp; Audit Leads
                  </span>
                  <span className="font-mono text-2xl font-extrabold text-royal-gold tabular-nums">
                    {dashboard.stats.leadsCount}
                  </span>
                  <span className="text-[11px] text-ink-secondary block">
                    Captured institute requests
                  </span>
                </div>
              </StaggerItem>
            </StaggerGrid>
          )}
        </div>
      </section>

      {/* Main Console Workspace */}
      <section className="py-10">
        <Reveal delay={0.08} className="max-w-7xl mx-auto px-6">
          {error && (
            <div className="mb-4 p-3 rounded-md bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <div className="bg-surface-white border border-border-soft rounded-lg overflow-hidden soft-card-shadow">
            <div className="px-4 sm:px-6 pt-3 border-b border-border-soft flex items-center gap-2 overflow-x-auto no-scrollbar bg-surface-subtle/50">
              {(
                [
                  { id: 'omr', label: 'OMR Batch Archive', icon: 'upload_file' },
                  { id: 'drills', label: 'HOD Remedial Drills', icon: 'assignment' },
                  { id: 'whatsapp', label: 'WhatsApp Parent Ledger', icon: 'mark_chat_read' },
                  { id: 'leads', label: 'Demo & Audit Requests', icon: 'inbox' },
                ] as Array<{ id: ConsoleTab; label: string; icon: string }>
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'border-royal-vivid text-royal-primary'
                        : 'border-transparent text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {dashboard && (
              <div className="p-6">
                {activeTab === 'omr' && (
                  <div className="flex flex-col gap-4">
                    {dashboard.omrBatches.length === 0 ? (
                      <p className="text-xs text-ink-secondary">
                        No OMR batches archived yet. Upload a CSV in the Live KPI Studio.
                      </p>
                    ) : (
                      dashboard.omrBatches.map((batch) => (
                        <div
                          key={batch.id}
                          className="p-5 rounded-md bg-surface-subtle border border-border-soft flex flex-col gap-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-mono font-bold text-royal-vivid">
                                  {batch.id}
                                </span>
                                <span className="text-ink-secondary">· {batch.cohortId.toUpperCase()}</span>
                                <span className="text-ink-secondary">· {batch.filename}</span>
                              </div>
                              <h3 className="text-base font-extrabold text-ink-primary mt-0.5">
                                {batch.testName} — {batch.batchName}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-royal-primary bg-surface-white px-3 py-1 rounded-full border border-border-soft">
                                Mean: {batch.avgScore}/{batch.maxScore}
                              </span>
                              <button
                                type="button"
                                onClick={() => void handleDeleteBatch(batch.id)}
                                className="px-3 py-1 rounded-DEFAULT bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold hover:bg-rose-100 cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <p className="text-xs text-ink-secondary leading-relaxed">
                            {batch.aiSummary}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'drills' && (
                  <div className="flex flex-col gap-4">
                    {dashboard.drills.map((drill) => {
                      const isExpanded = expandedDrillId === drill.id;
                      return (
                        <div
                          key={drill.id}
                          className="p-5 rounded-md bg-surface-subtle border border-border-soft flex flex-col gap-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <span className="font-mono text-[11px] font-bold text-royal-vivid">
                                {drill.id} · {drill.cohortId.toUpperCase()} · {drill.batchName}
                              </span>
                              <h3 className="text-sm font-extrabold text-ink-primary">
                                {drill.chapter} ({drill.subject} · Class {drill.classLevel})
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => setExpandedDrillId(isExpanded ? null : drill.id)}
                              className="px-3 py-1.5 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-bold text-royal-primary hover:border-royal-vivid cursor-pointer"
                            >
                              {isExpanded
                                ? 'Hide Practice Items'
                                : `View ${drill.questions.length} Generated Items`}
                            </button>
                          </div>

                          {isExpanded && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                              {drill.questions.map((q) => (
                                <div
                                  key={q.qNo}
                                  className="p-3.5 rounded-md bg-surface-white border border-border-soft flex flex-col gap-1"
                                >
                                  <span className="text-[11px] font-bold text-royal-primary">
                                    Q{q.qNo}. {q.topic} ({q.difficulty})
                                  </span>
                                  <p className="text-xs text-ink-primary">{q.question}</p>
                                  <p className="text-[11px] text-emerald-pos">Hint: {q.answerHint}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'whatsapp' && (
                  <div className="divide-y divide-border-soft border border-border-soft rounded-md">
                    {dashboard.dispatches.map((d) => (
                      <div key={d.id} className="p-4 flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-ink-primary">
                            {d.id} · To: {d.parentName} ({d.studentName})
                          </span>
                          <span className="font-mono text-[11px] font-bold text-emerald-pos">
                            {d.language} · {d.recipientCount} recipients · {d.status}
                          </span>
                        </div>
                        <p className="text-xs text-ink-secondary leading-relaxed">
                          {d.messagePreview}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'leads' && (
                  <div className="overflow-x-auto border border-border-soft rounded-md">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-subtle border-b border-border-soft text-[11px] font-bold text-ink-secondary uppercase">
                          <th className="py-2.5 px-3.5">Ref ID</th>
                          <th className="py-2.5 px-3.5">Academy</th>
                          <th className="py-2.5 px-3.5">Email</th>
                          <th className="py-2.5 px-3.5">Type / Source</th>
                          <th className="py-2.5 px-3.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-soft text-xs">
                        {dashboard.leads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-surface-subtle/60">
                            <td className="py-3 px-3.5 font-mono font-bold text-royal-vivid">
                              {lead.id}
                            </td>
                            <td className="py-3 px-3.5 font-bold text-ink-primary">
                              {lead.academyName}
                            </td>
                            <td className="py-3 px-3.5 text-ink-secondary">{lead.email}</td>
                            <td className="py-3 px-3.5 text-ink-secondary">
                              <span className="uppercase font-bold text-[10px] text-royal-primary mr-1.5">
                                {lead.kind}
                              </span>
                              {lead.source}
                            </td>
                            <td className="py-3 px-3.5">
                              <select
                                aria-label={`Status for ${lead.academyName}`}
                                value={lead.status}
                                onChange={(e) =>
                                  void handleLeadStatusChange(lead.id, e.target.value as LeadStatus)
                                }
                                className="px-2.5 py-1 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-semibold text-ink-primary"
                              >
                                <option value="New">New</option>
                                <option value="Scheduled">Scheduled</option>
                                <option value="Onboarded">Onboarded</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
};

