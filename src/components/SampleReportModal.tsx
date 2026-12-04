import React, { useEffect, useState } from 'react';
import { useTakshila } from '../context/TakshilaContext';
import { SAMPLE_OMR_CSV } from '../data/takshilaData';
import { api } from '../lib/api';
import type { CohortId, ParsedOmrRow } from '../types/takshila';

interface SampleReportModalProps {
  isOpen: boolean;
  activeCohort: CohortId;
  onSelectCohort: (cohort: CohortId) => void;
  onClose: () => void;
  onBookDemo: (source: string) => void;
}

type ReportTab = 'rank-forecast' | 'ncert-heatmap' | 'whatsapp-brief' | 'omr-csv';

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

export const SampleReportModal: React.FC<SampleReportModalProps> = ({
  isOpen,
  activeCohort,
  onSelectCohort,
  onClose,
  onBookDemo,
}) => {
  const { cohorts } = useTakshila();
  const [activeTab, setActiveTab] = useState<ReportTab>('rank-forecast');
  const [csvRows, setCsvRows] = useState<ParsedOmrRow[]>(() => parseOmrCsvText(SAMPLE_OMR_CSV));
  const [csvStatus, setCsvStatus] = useState('Loaded Sankalp Sunday Grand Test OMR CSV (5 sample rows)');
  const [whatsappSent, setWhatsappSent] = useState(false);

  useEffect(() => {
    setWhatsappSent(false);
  }, [activeCohort, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cohort = cohorts[activeCohort];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const text = String(ev.target?.result ?? '');
      try {
        const res = await api.uploadOmrCsv({
          csvText: text,
          cohortId: activeCohort,
          filename: file.name,
          batchName: cohort.batchName,
        });
        setCsvRows(res.batch.rows);
        setCsvStatus(`Saved "${file.name}" to Supabase (${res.batch.totalStudents} records · Batch ${res.batch.id})`);
      } catch {
        const parsed = parseOmrCsvText(text);
        if (parsed.length > 0) {
          setCsvRows(parsed);
          setCsvStatus(`Ingested "${file.name}" (${parsed.length} student OMR records)`);
        } else {
          setCsvStatus(
            'Could not parse rows. Expected columns: roll_no,student_name,batch,correct,wrong,unattempted,weak_chapter',
          );
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink-primary/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-border-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-subtle">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-royal-vivid uppercase">
              <span>{cohort.tag}</span>
              <span aria-hidden="true">·</span>
              <span>{cohort.batchName}</span>
            </div>
            <h3 id="report-modal-title" className="text-xl font-extrabold text-ink-primary mt-0.5">
              {cohort.testName}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-white border border-border-soft">
              {(['neet', 'jee-main', 'jee-adv'] as CohortId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectCohort(id)}
                  className={`px-3 py-1 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer ${
                    activeCohort === id
                      ? 'bg-royal-vivid text-surface-white font-bold'
                      : 'text-ink-secondary hover:text-royal-primary font-semibold'
                  }`}
                >
                  {cohorts[id].tag}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close diagnostic report"
              className="w-8 h-8 rounded-full bg-surface-white border border-border-soft text-ink-secondary flex items-center justify-center hover:text-ink-primary cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-4 border-b border-border-soft flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'rank-forecast', label: 'Batch Rank Forecast' },
              { id: 'ncert-heatmap', label: 'NCERT Chapter Heatmap' },
              { id: 'whatsapp-brief', label: 'WhatsApp Parent Brief' },
              { id: 'omr-csv', label: 'OMR CSV Analyzer' },
            ] as Array<{ id: ReportTab; label: string }>
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'border-royal-vivid text-royal-primary'
                    : 'border-transparent text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-5">
          {activeTab === 'rank-forecast' && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {cohort.cards.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-md bg-surface-subtle border border-border-soft flex flex-col gap-1"
                  >
                    <span className="text-[11px] font-bold text-ink-secondary uppercase">
                      {c.eyebrow}
                    </span>
                    <span className="font-mono text-xl font-extrabold text-royal-primary tabular-nums">
                      {c.val}
                    </span>
                    <span className="text-[11px] text-ink-secondary">{c.badge}</span>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto border border-border-soft rounded-md">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-subtle border-b border-border-soft text-[11px] font-bold text-ink-secondary uppercase">
                      <th className="py-2.5 px-3.5">Roll No</th>
                      <th className="py-2.5 px-3.5">Student</th>
                      <th className="py-2.5 px-3.5 text-right">Net Score</th>
                      <th className="py-2.5 px-3.5 text-right">Neg Drag</th>
                      <th className="py-2.5 px-3.5">AIR / %ile Band</th>
                      <th className="py-2.5 px-3.5">Flagged Unit</th>
                      <th className="py-2.5 px-3.5">Diagnostic Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft text-xs">
                    {cohort.students.map((st) => (
                      <tr key={st.rollNo} className="hover:bg-surface-subtle/60">
                        <td className="py-2.5 px-3.5 font-mono text-ink-secondary tabular-nums">
                          {st.rollNo}
                        </td>
                        <td className="py-2.5 px-3.5 font-semibold text-ink-primary">{st.name}</td>
                        <td className="py-2.5 px-3.5 text-right font-mono font-bold text-royal-primary tabular-nums">
                          {st.rawScore}/{st.maxScore}
                        </td>
                        <td className="py-2.5 px-3.5 text-right font-mono font-bold text-rose-700 tabular-nums">
                          {st.negativeLoss}
                        </td>
                        <td className="py-2.5 px-3.5 font-mono text-ink-primary tabular-nums">
                          {st.predictedAir}
                        </td>
                        <td className="py-2.5 px-3.5 text-ink-secondary">{st.weakUnit}</td>
                        <td className="py-2.5 px-3.5">
                          <span
                            className={`font-semibold ${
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
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'ncert-heatmap' && (
            <div className="flex flex-col gap-3">
              <p className="text-xs text-ink-secondary">
                Unit-level mastery across Class XI &amp; XII syllabus. Chapters below 65% accuracy
                are auto-queued for Monday HOD remedial drills.
              </p>
              <div className="flex flex-col divide-y divide-border-soft border border-border-soft rounded-md">
                {cohort.chapters.map((ch) => (
                  <div
                    key={ch.chapter}
                    className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-ink-primary">{ch.chapter}</span>
                        <span className="text-ink-secondary">
                          · {ch.subject} (Class {ch.classLevel})
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-ink-secondary tabular-nums">
                        Avg Negative Drag: {ch.avgNegMarks} marks/student
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-36 h-2 rounded-full bg-surface-subtle overflow-hidden border border-border-soft">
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
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'whatsapp-brief' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="p-4 rounded-md bg-emerald-50/70 border border-emerald-200 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-pos">
                    Automated WhatsApp Scorecard
                  </span>
                  <span className="text-[11px] text-ink-secondary">
                    {cohort.whatsappSample.language}
                  </span>
                </div>
                <div className="p-3.5 rounded-md bg-surface-white border border-border-soft flex flex-col gap-2">
                  <div className="text-xs font-bold text-ink-primary">
                    To: {cohort.whatsappSample.parentName} · {cohort.whatsappSample.studentName}
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {cohort.whatsappSample.message}
                  </p>
                  <span className="text-[11px] text-ink-secondary font-mono">
                    {cohort.whatsappSample.dispatchedAt}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-md bg-surface-subtle border border-border-soft flex flex-col gap-3">
                <h4 className="text-sm font-bold text-ink-primary">Parent Briefing SLA</h4>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Every Sunday OMR scan automatically triggers personalized parent summaries in
                  English, Hindi, Marathi, Telugu, or Tamil with chapter-level action items.
                </p>
                <button
                  type="button"
                  onClick={() => setWhatsappSent(true)}
                  className="w-fit px-4 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer"
                >
                  {whatsappSent ? 'Sample Brief Dispatched ✓' : 'Simulate Instant Dispatch'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'omr-csv' && (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-md bg-royal-light/60 border border-border-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-royal-primary">
                    Instant OMR Scanner CSV Ingestion
                  </span>
                  <span className="text-xs text-ink-secondary">{csvStatus}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <label className="px-3.5 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer whitespace-nowrap">
                    Upload OMR CSV
                    <input
                      type="file"
                      accept=".csv,text/csv"
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setCsvRows(parseOmrCsvText(SAMPLE_OMR_CSV));
                      setCsvStatus('Reloaded sample Sankalp OMR CSV (5 student records)');
                    }}
                    className="px-3.5 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-semibold text-ink-primary hover:border-royal-vivid cursor-pointer whitespace-nowrap"
                  >
                    Reset Sample
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border border-border-soft rounded-md">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-subtle border-b border-border-soft text-[11px] font-bold text-ink-secondary uppercase">
                      <th className="py-2.5 px-3.5">Roll No</th>
                      <th className="py-2.5 px-3.5">Student</th>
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
                        <td className="py-2.5 px-3.5 font-semibold text-ink-primary">
                          {row.studentName}
                        </td>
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
                        <td className="py-2.5 px-3.5 font-semibold text-ink-primary">{row.band}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="px-6 py-4 border-t border-border-soft bg-surface-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-ink-secondary">
            Want to test Takshila IQ on your academy&apos;s actual Sunday OMR CSV?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookDemo(`${cohort.tag} Live Diagnostic`);
            }}
            className="px-4 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            Book 15-Min Academy Onboarding
          </button>
        </div>
      </div>
    </div>
  );
};
