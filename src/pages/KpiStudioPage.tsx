import React, { useMemo, useState } from 'react';
import {
  COHORT_DATA,
  CohortId,
  SAMPLE_OMR_CSV,
  StudentDiagnosticRow,
} from '../data/takshilaData';

interface KpiStudioPageProps {
  activeCohort: CohortId;
  activeKpi: number;
  onSelectCohort: (cohort: CohortId) => void;
  onSelectKpi: (idx: number) => void;
  onOpenModal: (source: string) => void;
}

type StudioTab = 'students' | 'heatmap' | 'omr-upload' | 'whatsapp';
type RiskFilter = 'All' | 'Top Ranker' | 'Borderline' | 'Guess Alert';

interface ParsedOmrRow {
  rollNo: string;
  studentName: string;
  batch: string;
  correct: number;
  wrong: number;
  unattempted: number;
  netScore: number;
  negativeDrag: number;
  weakChapter: string;
  band: string;
}

function parseOmrCsvText(csvText: string): ParsedOmrRow[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const rows: ParsedOmrRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim());
    if (cols.length < 6) continue;
    const rollNo = cols[0] || `ROW-${i}`;
    const studentName = cols[1] || `Student ${i}`;
    const batch = cols[2] || 'Batch A1';
    const correct = Math.max(0, Number.parseInt(cols[3], 10) || 0);
    const wrong = Math.max(0, Number.parseInt(cols[4], 10) || 0);
    const unattempted = Math.max(0, Number.parseInt(cols[5], 10) || 0);
    const weakChapter = cols[6] || 'Mixed Syllabus';
    const netScore = correct * 4 - wrong;
    const negativeDrag = -wrong;
    const band =
      netScore >= 650
        ? 'Top 1,000 AIR'
        : netScore >= 600
          ? 'Top 10,000 AIR'
          : 'Remedial Watch';

    rows.push({
      rollNo,
      studentName,
      batch,
      correct,
      wrong,
      unattempted,
      netScore,
      negativeDrag,
      weakChapter,
      band,
    });
  }
  return rows;
}

const LANG_OPTIONS = ['English', 'Hindi', 'Telugu', 'Marathi'] as const;

export const KpiStudioPage: React.FC<KpiStudioPageProps> = ({
  activeCohort,
  activeKpi,
  onSelectCohort,
  onSelectKpi,
  onOpenModal,
}) => {
  const cohort = COHORT_DATA[activeCohort];
  const [studioTab, setStudioTab] = useState<StudioTab>('students');
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('All');
  const [selectedRollNo, setSelectedRollNo] = useState<string | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [drillGenerated, setDrillGenerated] = useState<string | null>(null);

  // OMR CSV state
  const [csvRows, setCsvRows] = useState<ParsedOmrRow[]>(() => parseOmrCsvText(SAMPLE_OMR_CSV));
  const [csvStatus, setCsvStatus] = useState(
    'Loaded Sankalp Sunday Grand Test OMR CSV (5 sample student records)',
  );

  // WhatsApp brief state
  const [briefLang, setBriefLang] = useState<(typeof LANG_OPTIONS)[number]>('English');
  const [dispatchCount, setDispatchCount] = useState(0);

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

  const csvSummary = useMemo(() => {
    if (csvRows.length === 0) {
      return { avgScore: 0, avgNeg: 0, topRankers: 0 };
    }
    const totalScore = csvRows.reduce((acc, r) => acc + r.netScore, 0);
    const totalNeg = csvRows.reduce((acc, r) => acc + r.negativeDrag, 0);
    const topRankers = csvRows.filter((r) => r.netScore >= 650).length;
    return {
      avgScore: Math.round(totalScore / csvRows.length),
      avgNeg: (totalNeg / csvRows.length).toFixed(1),
      topRankers,
    };
  }, [csvRows]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result ?? '');
      const parsed = parseOmrCsvText(text);
      if (parsed.length > 0) {
        setCsvRows(parsed);
        setCsvStatus(`Ingested "${file.name}" (${parsed.length} OMR records) in 0.14s`);
      } else {
        setCsvStatus(
          'Invalid CSV format. Expected: roll_no,student_name,batch,correct,wrong,unattempted,weak_chapter',
        );
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadSampleCsv = () => {
    const blob = new Blob([SAMPLE_OMR_CSV], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'takshila_sample_omr.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getLocalizedGreeting = () => {
    switch (briefLang) {
      case 'Hindi':
        return `नमस्ते ${cohort.whatsappSample.parentName} जी — `;
      case 'Telugu':
        return `నమస్కారం ${cohort.whatsappSample.parentName} గారు — `;
      case 'Marathi':
        return `नमस्कार ${cohort.whatsappSample.parentName} जी — `;
      default:
        return '';
    }
  };

  return (
    <div className="bg-surface-subtle min-h-[calc(100vh-4rem)]">
      {/* Studio Top Bar / Cohort Header */}
      <section className="hero-wash border-b border-border-soft py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-royal-vivid uppercase">
                <span>INTERACTIVE KPI STUDIO</span>
                <span aria-hidden="true">·</span>
                <span>{cohort.batchName}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-primary">
                {cohort.testName}
              </h1>
              <p className="text-sm text-ink-secondary max-w-2xl">
                Switch exam tracks, inspect individual student rank forecasts, audit NCERT chapter
                drag, or upload a real OMR scanner CSV directly in your browser.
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
                      {COHORT_DATA[id].tag}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cohort.cards.map((card, idx) => {
              const isSelected = activeKpi === idx;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    onSelectKpi(idx);
                    if (idx === 0 || idx === 1) setStudioTab('students');
                    if (idx === 2) setStudioTab('heatmap');
                    if (idx === 3) setStudioTab('whatsapp');
                  }}
                  className={`text-left p-4 rounded-md bg-surface-white transition-all flex flex-col justify-between gap-2 cursor-pointer ${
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
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Studio Workspace */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          {/* Workspace Tab Switcher */}
          <div className="bg-surface-white border border-border-soft rounded-lg overflow-hidden soft-card-shadow">
            <div className="px-6 pt-3 border-b border-border-soft flex flex-wrap items-center justify-between gap-4 bg-surface-subtle/50">
              <div className="flex flex-wrap items-center gap-2">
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
                    Preview Parent WhatsApp Brief
                  </button>
                </div>
              </div>
            )}

            {/* Tab 2: NCERT Chapter Heatmap */}
            {studioTab === 'heatmap' && (
              <div className="p-6 flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-extrabold text-ink-primary">
                      Class XI &amp; XII NCERT Chapter Heatmap
                    </h2>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      Units below 65% accuracy are auto-flagged for Monday HOD remedial worksheets.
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

                <div className="flex flex-col divide-y divide-border-soft border border-border-soft rounded-md">
                  {filteredChapters.map((ch) => (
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
                          onClick={() =>
                            setDrillGenerated(
                              `Monday Remedial Pack ready for "${ch.chapter}" (20 NCERT + PYQ variants for ${cohort.batchName}).`,
                            )
                          }
                          className="px-3 py-1.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Queue Drill
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {drillGenerated && (
                  <div className="p-4 rounded-md bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-ink-primary">
                      <span
                        className="material-symbols-outlined text-lg text-emerald-pos"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{drillGenerated}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDrillGenerated(null)}
                      className="text-xs font-bold text-emerald-pos hover:underline cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Live OMR CSV Analyzer */}
            {studioTab === 'omr-upload' && (
              <div className="p-6 flex flex-col gap-5">
                <div className="p-5 rounded-md bg-royal-light/60 border border-border-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-extrabold text-royal-primary">
                      Browser-Local OMR CSV Analyzer (+4 / -1 Scoring Engine)
                    </span>
                    <span className="text-xs text-ink-secondary">{csvStatus}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <label className="px-4 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer whitespace-nowrap">
                      Upload Your OMR CSV
                      <input
                        type="file"
                        accept=".csv,text/csv"
                        onChange={handleFileUpload}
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
                      onClick={() => {
                        setCsvRows(parseOmrCsvText(SAMPLE_OMR_CSV));
                        setCsvStatus('Reloaded Sankalp Sunday Grand Test OMR CSV (5 sample rows)');
                      }}
                      className="px-3.5 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-semibold text-ink-secondary hover:text-ink-primary cursor-pointer whitespace-nowrap"
                    >
                      Reset Sample
                    </button>
                  </div>
                </div>

                {/* Live Computed Summary Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-md bg-surface-subtle border border-border-soft">
                    <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                      Batch Mean Net Score
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-royal-primary tabular-nums">
                      {csvSummary.avgScore} / 720
                    </span>
                  </div>
                  <div className="p-4 rounded-md bg-surface-subtle border border-border-soft">
                    <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                      Mean Negative Drag
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-rose-700 tabular-nums">
                      {csvSummary.avgNeg} marks
                    </span>
                  </div>
                  <div className="p-4 rounded-md bg-surface-subtle border border-border-soft">
                    <span className="text-[11px] font-bold uppercase text-ink-secondary block">
                      650+ Top-1K Trackers
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-emerald-pos tabular-nums">
                      {csvSummary.topRankers} / {csvRows.length}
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
                      {csvRows.map((row) => (
                        <tr key={row.rollNo} className="hover:bg-surface-subtle/60">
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
              </div>
            )}

            {/* Tab 4: WhatsApp Parent Briefs */}
            {studioTab === 'whatsapp' && (
              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 p-5 rounded-md bg-emerald-50/70 border border-emerald-200 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-pos uppercase tracking-wider">
                      Verified Academy WhatsApp Scorecard
                    </span>
                    <div className="inline-flex items-center gap-1 p-1 rounded-md bg-surface-white border border-emerald-200">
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

                  <div className="p-4 rounded-md bg-surface-white border border-border-soft flex flex-col gap-2.5">
                    <div className="flex items-center justify-between text-xs border-b border-border-soft pb-2">
                      <span className="font-bold text-ink-primary">
                        To: {cohort.whatsappSample.parentName}
                      </span>
                      <span className="text-ink-secondary">{cohort.whatsappSample.studentName}</span>
                    </div>
                    <p className="text-xs text-ink-primary leading-relaxed">
                      {getLocalizedGreeting()}
                      {cohort.whatsappSample.message}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-ink-secondary pt-1">
                      <span>{cohort.whatsappSample.dispatchedAt}</span>
                      <span className="text-emerald-pos font-bold">Delivered · Read</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-5 rounded-md bg-surface-subtle border border-border-soft flex flex-col gap-4">
                  <h3 className="text-base font-extrabold text-ink-primary">
                    Instant Batch Dispatch SLA
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Zero manual counselor calling. Every Sunday OMR or CBT scan generates clean
                    multilingual briefs with rank trajectory, attendance, and Monday remedial focus.
                  </p>
                  <div className="flex items-center justify-between text-xs py-2 border-y border-border-soft">
                    <span className="text-ink-secondary">Avg Dispatch Speed</span>
                    <span className="font-mono font-bold text-royal-primary tabular-nums">
                      {cohort.cards[3].badge}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDispatchCount((c) => c + 1)}
                    className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer"
                  >
                    {dispatchCount > 0
                      ? `Simulated Dispatch #${dispatchCount} (${cohort.cards[3].dispatchSummary}) ✓`
                      : `Simulate Batch Dispatch (${cohort.cards[3].dispatchSummary})`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
