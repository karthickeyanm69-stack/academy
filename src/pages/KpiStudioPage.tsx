import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useTakshila } from '../context/TakshilaContext';
import { SAMPLE_OMR_CSV } from '../data/takshilaData';
import { api } from '../lib/api';
import type {
  CohortId,
  OmrBatchRecord,
  RemedialDrillRecord,
  StudentDiagnosticRow,
  WhatsappDispatchRecord,
} from '../types/takshila';

interface KpiStudioPageProps {
  activeCohort: CohortId;
  activeKpi: number;
  onSelectCohort: (cohort: CohortId) => void;
  onSelectKpi: (idx: number) => void;
  onOpenModal: (source: string) => void;
}

type StudioTab = 'students' | 'heatmap' | 'omr-upload' | 'whatsapp';
type RiskFilter = 'All' | 'Top Ranker' | 'Borderline' | 'Guess Alert';

const LANG_OPTIONS = ['English', 'Hindi', 'Telugu', 'Marathi', 'Tamil'] as const;

export const KpiStudioPage: React.FC<KpiStudioPageProps> = ({
  activeCohort,
  activeKpi,
  onSelectCohort,
  onSelectKpi,
  onOpenModal,
}) => {
  const { cohorts, supabaseConfigured, aiConfigured, refreshCohorts } = useTakshila();
  const cohort = cohorts[activeCohort];

  const [studioTab, setStudioTab] = useState<StudioTab>('students');
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('All');
  const [selectedRollNo, setSelectedRollNo] = useState<string | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<string>('All');

  // Drill generation state (Supabase + Gemini/fallback)
  const [drills, setDrills] = useState<RemedialDrillRecord[]>([]);
  const [activeDrill, setActiveDrill] = useState<RemedialDrillRecord | null>(null);
  const [generatingChapter, setGeneratingChapter] = useState<string | null>(null);
  const [drillError, setDrillError] = useState<string | null>(null);

  // OMR CSV persisted batches state
  const [omrBatches, setOmrBatches] = useState<OmrBatchRecord[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const [omrUploading, setOmrUploading] = useState(false);
  const [omrError, setOmrError] = useState<string | null>(null);
  const [customBatchName, setCustomBatchName] = useState('');

  // WhatsApp brief state
  const [briefLang, setBriefLang] = useState<(typeof LANG_OPTIONS)[number]>('English');
  const [dispatches, setDispatches] = useState<WhatsappDispatchRecord[]>([]);
  const [dispatching, setDispatching] = useState(false);
  const [latestBriefPreview, setLatestBriefPreview] = useState<{
    parentName: string;
    studentName: string;
    message: string;
    dispatchedAt: string;
    aiPowered?: boolean;
  } | null>(null);

  const loadCohortArtifacts = useCallback(async (cohortId: CohortId) => {
    try {
      const [batchesRes, drillsRes, dispatchesRes] = await Promise.all([
        api.listOmrBatches(cohortId),
        api.listDrills(cohortId),
        api.listDispatches(cohortId),
      ]);
      setOmrBatches(batchesRes.batches);
      setSelectedBatchId((prev) =>
        batchesRes.batches.some((b) => b.id === prev) ? prev : batchesRes.batches[0]?.id ?? null,
      );
      setDrills(drillsRes.drills);
      setActiveDrill((prev) =>
        drillsRes.drills.some((d) => d.id === prev?.id) ? prev : drillsRes.drills[0] ?? null,
      );
      setDispatches(dispatchesRes.dispatches);
    } catch {
      // Keep UI functional if offline
    }
  }, []);

  useEffect(() => {
    setLatestBriefPreview(null);
    void loadCohortArtifacts(activeCohort);
  }, [activeCohort, loadCohortArtifacts]);

  const filteredStudents = useMemo(() => {
    if (riskFilter === 'All') return cohort.students;
    return cohort.students.filter((s) => s.riskFlag === riskFilter);
  }, [cohort.students, riskFilter]);

  const inspectedStudent: StudentDiagnosticRow =
    cohort.students.find((s) => s.rollNo === selectedRollNo) ?? cohort.students[0];

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(cohort.chapters.map((c) => c.subject)));
    return ['All', ...unique];
  }, [cohort.chapters]);

  const filteredChapters = useMemo(() => {
    if (subjectFilter === 'All') return cohort.chapters;
    return cohort.chapters.filter((c) => c.subject === subjectFilter);
  }, [cohort.chapters, subjectFilter]);

  const activeOmrBatch: OmrBatchRecord | null =
    omrBatches.find((b) => b.id === selectedBatchId) ?? omrBatches[0] ?? null;

  const uploadCsvToBackend = async (csvText: string, filename: string) => {
    setOmrUploading(true);
    setOmrError(null);
    try {
      const res = await api.uploadOmrCsv({
        csvText,
        cohortId: activeCohort,
        testName: `${cohort.tag} Sunday Scan (${filename})`,
        batchName: customBatchName.trim() || cohort.batchName,
        filename,
      });
      setOmrBatches((prev) => [res.batch, ...prev]);
      setSelectedBatchId(res.batch.id);
      await refreshCohorts();
    } catch (err) {
      setOmrError((err as Error).message || 'Failed to ingest OMR CSV.');
    } finally {
      setOmrUploading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result ?? '');
      void uploadCsvToBackend(text, file.name);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadSampleCsv = () => {
    window.location.href = '/api/omr/sample-csv';
  };

  const handleGenerateDrill = async (ch: (typeof cohort.chapters)[number]) => {
    setGeneratingChapter(ch.chapter);
    setDrillError(null);
    try {
      const res = await api.generateDrill({
        cohortId: activeCohort,
        subject: ch.subject,
        chapter: ch.chapter,
        classLevel: ch.classLevel,
        batchName: cohort.batchName,
      });
      setDrills((prev) => [res.drill, ...prev]);
      setActiveDrill(res.drill);
    } catch (err) {
      setDrillError((err as Error).message || 'Unable to generate remedial drill.');
    } finally {
      setGeneratingChapter(null);
    }
  };

  const handleDispatchWhatsapp = async () => {
    setDispatching(true);
    try {
      const targetStudent = inspectedStudent ?? cohort.students[0];
      const res = await api.dispatchWhatsapp({
        cohortId: activeCohort,
        studentName: `${targetStudent.name} (${targetStudent.batch})`,
        parentName: `Parent of ${targetStudent.name.split(' ')[0]}`,
        rawScore: targetStudent.rawScore,
        maxScore: targetStudent.maxScore,
        negativeLoss: targetStudent.negativeLoss,
        predictedAir: targetStudent.predictedAir,
        weakUnit: targetStudent.weakUnit,
        language: briefLang,
        recipientCount: activeOmrBatch?.totalStudents ?? 120,
      });
      setDispatches((prev) => [res.dispatch, ...prev]);
      setLatestBriefPreview({
        parentName: res.dispatch.parentName,
        studentName: res.dispatch.studentName,
        message: res.dispatch.messagePreview,
        dispatchedAt: `Dispatched ${new Date(res.dispatch.createdAt).toLocaleTimeString()}`,
        aiPowered: res.dispatch.aiPowered,
      });
    } finally {
      setDispatching(false);
    }
  };

  const currentBrief = latestBriefPreview ?? {
    parentName: cohort.whatsappSample.parentName,
    studentName: cohort.whatsappSample.studentName,
    message: cohort.whatsappSample.message,
    dispatchedAt: cohort.whatsappSample.dispatchedAt,
    aiPowered: false,
  };

  return (
    <div className="bg-surface-subtle min-h-[calc(100vh-4rem)]">
      {/* Studio Top Bar / Cohort Header */}
      <section className="hero-wash border-b border-border-soft py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 type-label-upper text-royal-vivid">
                <span>INTERACTIVE KPI STUDIO</span>
                <span aria-hidden="true">·</span>
                <span>{cohort.batchName}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-pos">
                  {aiConfigured
                    ? 'Gemini AI + Supabase Live'
                    : supabaseConfigured
                      ? 'Supabase Postgres Active'
                      : 'Supabase Keys Pending (.env)'}
                </span>
              </div>
              <h1 className="type-h1 text-ink-primary">
                {cohort.testName}
              </h1>
              <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7] max-w-2xl">
                Switch exam tracks, inspect individual student rank forecasts, generate persisted
                NCERT remedial drills, or upload a real OMR scanner CSV to the backend database.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Exam track selector"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-white border border-border-soft"
              >
                {(['neet', 'jee-main', 'jee-adv'] as CohortId[]).map((id) => {
                  const isSelected = activeCohort === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelectCohort(id);
                        setSubjectFilter('All');
                        setSelectedRollNo(null);
                      }}
                      className={`px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-royal-vivid text-surface-white font-bold'
                          : 'text-ink-secondary hover:text-royal-primary font-semibold'
                      }`}
                    >
                      {cohorts[id].tag}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(`${cohort.tag} Live Studio Walkthrough`)}
                className="px-4 py-2 rounded-DEFAULT bg-royal-primary text-surface-white text-xs font-bold hover:bg-royal-vivid transition-colors whitespace-nowrap cursor-pointer"
              >
                Connect My Academy Data
              </button>
            </div>
          </div>

          {/* 4 Interactive KPI Strip Cards */}
          <StaggerGrid stagger={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cohort.cards.map((card, idx) => {
              const isSelected = activeKpi === idx;
              return (
                <StaggerItem key={card.id} y={14}>
                  <motion.button
                    type="button"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    onClick={() => {
                      onSelectKpi(idx);
                      if (idx === 0 || idx === 1) setStudioTab('students');
                      if (idx === 2) setStudioTab('heatmap');
                      if (idx === 3) setStudioTab('whatsapp');
                    }}
                    className={`w-full h-full text-left p-4 rounded-md bg-surface-white transition-colors flex flex-col justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'border-2 border-royal-vivid soft-card-shadow'
                        : 'border border-border-soft hover:border-royal-vivid/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase text-ink-secondary">
                        {card.eyebrow}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-royal-vivid tabular-nums">
                        {card.badge}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-ink-primary">{card.title}</span>
                      <span
                        className={`font-mono text-2xl font-extrabold tabular-nums ${
                          idx === 1 ? 'text-rose-700' : idx === 2 ? 'text-emerald-pos' : 'text-royal-primary'
                        }`}
                      >
                        {card.val}
                      </span>
                    </div>
                  </motion.button>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Main Studio Workspace */}
      <section className="py-10">
        <Reveal delay={0.08} className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="bg-surface-white border border-border-soft rounded-lg overflow-hidden soft-card-shadow">
            <div className="px-4 sm:px-6 pt-3 border-b border-border-soft flex items-center justify-between gap-4 bg-surface-subtle/50">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {(
                  [
                    { id: 'students', label: 'Batch Rank & Student Diagnostics', icon: 'groups' },
                    { id: 'heatmap', label: 'NCERT Chapter Heatmap', icon: 'menu_book' },
                    { id: 'omr-upload', label: 'Live OMR CSV Analyzer', icon: 'upload_file' },
                    { id: 'whatsapp', label: 'WhatsApp Parent Briefs', icon: 'mark_chat_read' },
                  ] as Array<{ id: StudioTab; label: string; icon: string }>
                ).map((tab) => {
                  const isActive = studioTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStudioTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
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

              <span className="hidden xl:inline text-xs text-ink-secondary pb-2">
                {cohort.cards[activeKpi]?.readout}
              </span>
            </div>

            {/* Tab 1: Students & Rank Forecast */}
            {studioTab === 'students' && (
              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-base font-extrabold text-ink-primary">
                      Student Diagnostic Roster ({filteredStudents.length})
                    </h2>
                    <div className="inline-flex items-center gap-1 p-1 rounded-md bg-surface-subtle border border-border-soft">
                      {(['All', 'Top Ranker', 'Borderline', 'Guess Alert'] as RiskFilter[]).map(
                        (rf) => (
                          <button
                            key={rf}
                            type="button"
                            onClick={() => setRiskFilter(rf)}
                            className={`px-3 py-1 rounded-sm text-xs transition-colors whitespace-nowrap cursor-pointer ${
                              riskFilter === rf
                                ? 'bg-surface-white text-royal-primary font-bold shadow-sm'
                                : 'text-ink-secondary hover:text-ink-primary font-medium'
                            }`}
                          >
                            {rf}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-border-soft rounded-md">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-subtle border-b border-border-soft text-[11px] font-bold text-ink-secondary uppercase">
                          <th className="py-2.5 px-3.5">Roll No</th>
                          <th className="py-2.5 px-3.5">Student</th>
                          <th className="py-2.5 px-3.5 text-right">Score</th>
                          <th className="py-2.5 px-3.5 text-right">Neg Drag</th>
                          <th className="py-2.5 px-3.5">Forecast Band</th>
                          <th className="py-2.5 px-3.5">Flag</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-soft text-xs">
                        {filteredStudents.map((st) => {
                          const isSelected = st.rollNo === inspectedStudent.rollNo;
                          return (
                            <tr
                              key={st.rollNo}
                              onClick={() => setSelectedRollNo(st.rollNo)}
                              className={`cursor-pointer transition-colors ${
                                isSelected ? 'bg-royal-light/60' : 'hover:bg-surface-subtle/60'
                              }`}
                            >
                              <td className="py-3 px-3.5 font-mono text-ink-secondary tabular-nums">
                                {st.rollNo}
                              </td>
                              <td className="py-3 px-3.5 font-bold text-ink-primary">{st.name}</td>
                              <td className="py-3 px-3.5 text-right font-mono font-bold text-royal-primary tabular-nums">
                                {st.rawScore}/{st.maxScore}
                              </td>
                              <td className="py-3 px-3.5 text-right font-mono font-bold text-rose-700 tabular-nums">
                                {st.negativeLoss}
                              </td>
                              <td className="py-3 px-3.5 font-mono text-ink-primary tabular-nums">
                                {st.predictedAir}
                              </td>
                              <td className="py-3 px-3.5">
                                <span
                                  className={`font-bold ${
                                    st.riskFlag === 'Top Ranker'
                                      ? 'text-emerald-pos'
                                      : st.riskFlag === 'Guess Alert'
                                        ? 'text-rose-700'
                                        : 'text-amber-text'
                                  }`}
                                >
                                  {st.riskFlag}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Student Action Inspector */}
                <div className="lg:col-span-4 p-5 rounded-md bg-surface-subtle border border-border-soft flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-royal-vivid">
                        {inspectedStudent.rollNo} · {inspectedStudent.batch}
                      </span>
                      <h3 className="text-lg font-extrabold text-ink-primary">
                        {inspectedStudent.name}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-bold ${
                        inspectedStudent.riskFlag === 'Top Ranker'
                          ? 'text-emerald-pos'
                          : inspectedStudent.riskFlag === 'Guess Alert'
                            ? 'text-rose-700'
                            : 'text-amber-text'
                      }`}
                    >
                      {inspectedStudent.riskFlag}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-sm bg-surface-white border border-border-soft">
                      <span className="text-[11px] text-ink-secondary block">Current Score</span>
                      <span className="font-mono text-lg font-extrabold text-royal-primary tabular-nums">
                        {inspectedStudent.rawScore}/{inspectedStudent.maxScore}
                      </span>
                    </div>
                    <div className="p-3 rounded-sm bg-surface-white border border-border-soft">
                      <span className="text-[11px] text-ink-secondary block">Potential (0 Guess)</span>
                      <span className="font-mono text-lg font-extrabold text-emerald-pos tabular-nums">
                        {inspectedStudent.rawScore - inspectedStudent.negativeLoss}/{inspectedStudent.maxScore}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-ink-secondary flex flex-col gap-2 pt-2 border-t border-border-soft">
                    <div className="flex items-center justify-between">
                      <span>Projected Rank Band</span>
                      <span className="font-mono font-bold text-ink-primary tabular-nums">
                        {inspectedStudent.predictedAir}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Primary Drag Unit</span>
                      <span className="font-bold text-rose-700">{inspectedStudent.weakUnit}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStudioTab('whatsapp')}
                    className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer"
                  >
                    Compose Parent WhatsApp Brief →
                  </button>
                </div>
              </div>
            )}

            {/* Tab 2: NCERT Chapter Heatmap & Persisted AI Remedial Drills */}
            {studioTab === 'heatmap' && (
              <div className="p-6 flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-extrabold text-ink-primary">
                      Class XI &amp; XII NCERT Chapter Heatmap
                    </h2>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      Units below 65% accuracy are auto-flagged. Generate persisted Monday HOD
                      remedial packs directly into Supabase Postgres.
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1 p-1 rounded-md bg-surface-subtle border border-border-soft">
                    {subjects.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setSubjectFilter(sub)}
                        className={`px-3 py-1 rounded-sm text-xs transition-colors whitespace-nowrap cursor-pointer ${
                          subjectFilter === sub
                            ? 'bg-surface-white text-royal-primary font-bold shadow-sm'
                            : 'text-ink-secondary hover:text-ink-primary font-medium'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>

                {drillError && (
                  <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {drillError}
                  </div>
                )}

                <div className="flex flex-col divide-y divide-border-soft border border-border-soft rounded-md">
                  {filteredChapters.map((ch) => {
                    const isGenerating = generatingChapter === ch.chapter;
                    return (
                      <div
                        key={ch.chapter}
                        className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-subtle/50"
                      >
                        <div className="flex flex-col gap-0.5">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-bold text-ink-primary">{ch.chapter}</span>
                            <span className="text-xs text-ink-secondary">
                              · {ch.subject} (Class {ch.classLevel})
                            </span>
                          </div>
                          <span className="font-mono text-xs text-ink-secondary tabular-nums">
                            Average Negative Drag: {ch.avgNegMarks} marks/student
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="w-40 h-2.5 rounded-full bg-surface-subtle overflow-hidden border border-border-soft">
                            <div
                              className={`h-full ${
                                ch.status === 'Mastered'
                                  ? 'bg-emerald-pos'
                                  : ch.status === 'HOD Drill'
                                    ? 'bg-rose-600'
                                    : 'bg-royal-gold'
                              }`}
                              style={{ width: `${ch.accuracy}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs font-bold text-ink-primary w-12 text-right tabular-nums">
                            {ch.accuracy}%
                          </span>
                          <span
                            className={`text-xs font-bold w-20 text-right ${
                              ch.status === 'Mastered'
                                ? 'text-emerald-pos'
                                : ch.status === 'HOD Drill'
                                  ? 'text-rose-700'
                                  : 'text-amber-text'
                            }`}
                          >
                            {ch.status}
                          </span>
                          <button
                            type="button"
                            disabled={isGenerating}
                            onClick={() => void handleGenerateDrill(ch)}
                            className="px-3 py-1.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                          >
                            {isGenerating ? 'Generating...' : 'Queue Drill'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Active Generated / Saved Drill Pack */}
                {activeDrill && (
                  <div className="p-5 rounded-md bg-royal-light/40 border border-royal-vivid/30 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-lg text-emerald-pos" aria-hidden="true">
                          check_circle
                        </span>
                        <div>
                          <span className="text-xs font-bold text-ink-primary block">
                            {activeDrill.chapter} ({activeDrill.subject} · Class {activeDrill.classLevel})
                          </span>
                          <span className="font-mono text-[11px] text-ink-secondary">
                            Pack ID: {activeDrill.id} · {activeDrill.batchName} ·{' '}
                            {activeDrill.aiPowered ? 'Gemini AI Generated' : 'NCERT/PYQ Engine'}
                          </span>
                        </div>
                      </div>

                      {drills.length > 1 && (
                        <select
                          aria-label="Select saved drill pack"
                          value={activeDrill.id}
                          onChange={(e) => {
                            const found = drills.find((d) => d.id === e.target.value);
                            if (found) setActiveDrill(found);
                          }}
                          className="px-3 py-1.5 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-semibold text-ink-primary"
                        >
                          {drills.map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.id}: {d.chapter}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeDrill.questions.map((q) => (
                        <div
                          key={q.qNo}
                          className="p-3.5 rounded-md bg-surface-white border border-border-soft flex flex-col gap-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-bold text-royal-primary">
                              Q{q.qNo}. {q.topic}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-surface-subtle text-ink-secondary font-semibold">
                              {q.difficulty}
                            </span>
                          </div>
                          <p className="text-xs text-ink-primary leading-relaxed">{q.question}</p>
                          <p className="text-[11px] text-emerald-pos font-medium">
                            HOD Cue: {q.answerHint}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Live Server-Backed OMR CSV Analyzer */}
            {studioTab === 'omr-upload' && (
              <div className="p-6 flex flex-col gap-5">
                <div className="p-5 rounded-md bg-royal-light/60 border border-border-soft flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-extrabold text-royal-primary">
                      Full-Stack OMR CSV Ingestion (+4 / -1 Engine &amp; Supabase Archive)
                    </span>
                    <span className="text-xs text-ink-secondary">
                      {activeOmrBatch
                        ? `Active Batch ${activeOmrBatch.id}: "${activeOmrBatch.filename}" (${activeOmrBatch.totalStudents} student records saved)`
                        : 'Upload a scanner CSV to parse, score, and persist batch diagnostics.'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <input
                      type="text"
                      value={customBatchName}
                      onChange={(e) => setCustomBatchName(e.target.value)}
                      placeholder={cohort.batchName}
                      aria-label="Target batch name"
                      className="px-3 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs text-ink-primary w-36 focus:outline-none focus:border-royal-vivid"
                    />
                    <label className="px-4 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer whitespace-nowrap">
                      {omrUploading ? 'Ingesting...' : 'Upload OMR CSV'}
                      <input
                        type="file"
                        accept=".csv,text/csv"
                        onChange={handleFileUpload}
                        disabled={omrUploading}
                        className="sr-only"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={handleDownloadSampleCsv}
                      className="px-3.5 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-semibold text-royal-primary hover:border-royal-vivid cursor-pointer whitespace-nowrap"
                    >
                      Download Template CSV
                    </button>
                    <button
                      type="button"
                      disabled={omrUploading}
                      onClick={() => void uploadCsvToBackend(SAMPLE_OMR_CSV, 'sankalp_sample_omr.csv')}
                      className="px-3.5 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-semibold text-ink-secondary hover:text-ink-primary cursor-pointer whitespace-nowrap disabled:opacity-60"
                    >
                      Run Sample Scan
                    </button>
                  </div>
                </div>

                {omrError && (
                  <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {omrError}
                  </div>
                )}

                {/* Persisted Batch History Selector */}
                {omrBatches.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-md bg-surface-subtle border border-border-soft">
                    <span className="text-xs font-bold text-ink-primary">
                      Saved OMR Scans ({omrBatches.length})
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {omrBatches.slice(0, 5).map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setSelectedBatchId(b.id)}
                          className={`px-3 py-1 rounded-full text-[11px] transition-colors cursor-pointer ${
                            activeOmrBatch?.id === b.id
                              ? 'bg-royal-vivid text-surface-white font-bold'
                              : 'bg-surface-white border border-border-soft text-ink-secondary hover:text-ink-primary font-semibold'
                          }`}
                        >
                          {b.id} · {b.batchName} ({b.totalStudents})
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeOmrBatch && (
                  <>
                    {/* AI / Analytical Diagnostic Summary */}
                    <div className="p-4 rounded-md bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-lg text-emerald-pos shrink-0"
                        aria-hidden="true"
                      >
                        psychology
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-bold uppercase text-emerald-pos">
                          {activeOmrBatch.aiPowered
                            ? 'Gemini AI Director Summary'
                            : 'Automated OMR Batch Insight'}
                        </span>
                        <p className="text-xs text-ink-primary leading-relaxed">
                          {activeOmrBatch.aiSummary}
                        </p>
                      </div>
                    </div>

                    {/* Live Computed Summary Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-md bg-surface-subtle border border-border-soft">
                        <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                          Batch Mean Net Score
                        </span>
                        <span className="font-mono text-2xl font-extrabold text-royal-primary tabular-nums">
                          {activeOmrBatch.avgScore} / {activeOmrBatch.maxScore}
                        </span>
                      </div>
                      <div className="p-4 rounded-md bg-surface-subtle border border-border-soft">
                        <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                          Mean Negative Drag
                        </span>
                        <span className="font-mono text-2xl font-extrabold text-rose-700 tabular-nums">
                          {activeOmrBatch.avgNegativeDrag} marks
                        </span>
                      </div>
                      <div className="p-4 rounded-md bg-surface-subtle border border-border-soft">
                        <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                          Top-Band Trackers
                        </span>
                        <span className="font-mono text-2xl font-extrabold text-emerald-pos tabular-nums">
                          {activeOmrBatch.topRankersCount} / {activeOmrBatch.totalStudents}
                        </span>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-border-soft rounded-md">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-surface-subtle border-b border-border-soft text-[11px] font-bold text-ink-secondary uppercase">
                            <th className="py-2.5 px-3.5">Roll No</th>
                            <th className="py-2.5 px-3.5">Student</th>
                            <th className="py-2.5 px-3.5">Batch</th>
                            <th className="py-2.5 px-3.5 text-right">Correct</th>
                            <th className="py-2.5 px-3.5 text-right">Wrong</th>
                            <th className="py-2.5 px-3.5 text-right">Net (+4/-1)</th>
                            <th className="py-2.5 px-3.5">Weak Unit</th>
                            <th className="py-2.5 px-3.5">Projected Band</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-soft text-xs">
                          {activeOmrBatch.rows.map((row) => (
                            <tr key={`${row.rollNo}-${row.studentName}`} className="hover:bg-surface-subtle/60">
                              <td className="py-2.5 px-3.5 font-mono text-ink-secondary tabular-nums">
                                {row.rollNo}
                              </td>
                              <td className="py-2.5 px-3.5 font-bold text-ink-primary">
                                {row.studentName}
                              </td>
                              <td className="py-2.5 px-3.5 text-ink-secondary">{row.batch}</td>
                              <td className="py-2.5 px-3.5 text-right font-mono text-emerald-pos tabular-nums">
                                {row.correct}
                              </td>
                              <td className="py-2.5 px-3.5 text-right font-mono text-rose-700 tabular-nums">
                                {row.wrong}
                              </td>
                              <td className="py-2.5 px-3.5 text-right font-mono font-bold text-royal-primary tabular-nums">
                                {row.netScore}
                              </td>
                              <td className="py-2.5 px-3.5 text-ink-secondary">{row.weakChapter}</td>
                              <td className="py-2.5 px-3.5 font-bold text-ink-primary">{row.band}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Tab 4: Persisted Multilingual WhatsApp Parent Briefs */}
            {studioTab === 'whatsapp' && (
              <div className="p-6 flex flex-col gap-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-7 p-5 rounded-md bg-emerald-50/70 border border-emerald-200 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-pos uppercase tracking-wider">
                        Verified Academy WhatsApp Scorecard
                      </span>
                      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-surface-white border border-emerald-200">
                        {LANG_OPTIONS.map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => setBriefLang(lang)}
                            className={`px-2.5 py-1 rounded-sm text-[11px] transition-colors cursor-pointer ${
                              briefLang === lang
                                ? 'bg-emerald-pos text-surface-white font-bold'
                                : 'text-ink-secondary hover:text-ink-primary font-medium'
                            }`}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label htmlFor="wa-student-select" className="text-xs font-semibold text-ink-primary">
                        Student Target:
                      </label>
                      <select
                        id="wa-student-select"
                        value={inspectedStudent.rollNo}
                        onChange={(e) => setSelectedRollNo(e.target.value)}
                        className="px-3 py-1.5 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-semibold text-ink-primary"
                      >
                        {cohort.students.map((st) => (
                          <option key={st.rollNo} value={st.rollNo}>
                            {st.name} ({st.rawScore}/{st.maxScore})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="p-4 rounded-md bg-surface-white border border-border-soft flex flex-col gap-2.5">
                      <div className="flex items-center justify-between text-xs border-b border-border-soft pb-2">
                        <span className="font-bold text-ink-primary">
                          To: {currentBrief.parentName}
                        </span>
                        <span className="text-ink-secondary">{currentBrief.studentName}</span>
                      </div>
                      <p className="text-xs text-ink-primary leading-relaxed">
                        {currentBrief.message}
                      </p>
                      <div className="flex items-center justify-between text-[11px] font-mono text-ink-secondary pt-1">
                        <span>{currentBrief.dispatchedAt}</span>
                        <span className="text-emerald-pos font-bold">
                          Delivered · {currentBrief.aiPowered ? 'AI Composed' : 'Read'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-5 rounded-md bg-surface-subtle border border-border-soft flex flex-col gap-4">
                    <h3 className="text-base font-extrabold text-ink-primary">
                      Instant Batch Dispatch SLA
                    </h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      Zero manual counselor calling. Every dispatch compiles multilingual briefs
                      and logs delivery telemetry into your academy database.
                    </p>
                    <div className="flex items-center justify-between text-xs py-2 border-y border-border-soft">
                      <span className="text-ink-secondary">Avg Dispatch Speed</span>
                      <span className="font-mono font-bold text-royal-primary tabular-nums">
                        {cohort.cards[3].badge}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={dispatching}
                      onClick={() => void handleDispatchWhatsapp()}
                      className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {dispatching
                        ? 'Dispatching Brief...'
                        : `Dispatch ${briefLang} Brief (${inspectedStudent.name.split(' ')[0]})`}
                    </button>
                  </div>
                </div>

                {/* Recent Persisted WhatsApp Dispatches */}
                {dispatches.length > 0 && (
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                      Persisted Dispatch Ledger ({dispatches.length})
                    </h3>
                    <div className="divide-y divide-border-soft border border-border-soft rounded-md">
                      {dispatches.slice(0, 5).map((d) => (
                        <div
                          key={d.id}
                          className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex flex-col gap-0.5">
                            <span className="font-bold text-ink-primary">
                              {d.id} · {d.studentName} ({d.language})
                            </span>
                            <span className="text-ink-secondary line-clamp-1">{d.messagePreview}</span>
                          </div>
                          <span className="font-mono text-[11px] font-bold text-emerald-pos whitespace-nowrap">
                            {d.status} · {d.recipientCount} parents
                          </span>
                        </div>
                      ))}
                    </div>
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
