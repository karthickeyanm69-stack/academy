import type { CohortId, ParsedOmrRow } from '../../src/types/takshila';

export interface OmrParseSummary {
  totalStudents: number;
  avgScore: number;
  maxScore: number;
  avgNegativeDrag: number;
  topRankersCount: number;
  topWeakChapters: Array<{ chapter: string; count: number }>;
  rows: ParsedOmrRow[];
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function getCohortMaxScore(cohortId: CohortId): number {
  switch (cohortId) {
    case 'jee-main':
      return 300;
    case 'jee-adv':
      return 360;
    default:
      return 720;
  }
}

function computeRankBand(netScore: number, maxScore: number, cohortId: CohortId): string {
  if (maxScore === 720 || cohortId === 'neet') {
    if (netScore >= 650) return 'Top 1,000 AIR';
    if (netScore >= 600) return 'Top 10,000 AIR';
    return 'Remedial Watch';
  }
  const ratio = maxScore > 0 ? netScore / maxScore : 0;
  if (cohortId === 'jee-main') {
    if (ratio >= 0.8) return '99.2+ %ile';
    if (ratio >= 0.65) return '97.5+ %ile';
    return 'Remedial Watch';
  }
  if (ratio >= 0.65) return 'Top 1,000 AIR';
  if (ratio >= 0.5) return 'Top 5,000 AIR';
  return 'Remedial Watch';
}

export function parseAndScoreOmrCsv(csvText: string, cohortId: CohortId = 'neet'): OmrParseSummary {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error(
      'CSV must include a header row and at least one student row (roll_no,student_name,batch,correct,wrong,unattempted,weak_chapter).',
    );
  }

  const headerCols = splitCsvLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9_]/g, ''));
  const hasNumericFirstData = !Number.isNaN(Number(splitCsvLine(lines[0])[3]));
  const startIndex = hasNumericFirstData ? 0 : 1;

  if (!hasNumericFirstData && headerCols.length < 5) {
    throw new Error(
      'Invalid CSV header. Expected columns: roll_no,student_name,batch,correct,wrong,unattempted,weak_chapter',
    );
  }

  const rows: ParsedOmrRow[] = [];
  let inferredMaxQuestions = 0;

  for (let i = startIndex; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    if (cols.length < 5) continue;

    const rollNo = cols[0] || `ROW-${i}`;
    const studentName = cols[1] || `Student ${i}`;
    const batch = cols[2] || 'Batch A1';
    const correct = Math.max(0, Number.parseInt(cols[3], 10) || 0);
    const wrong = Math.max(0, Number.parseInt(cols[4], 10) || 0);
    const unattempted = Math.max(0, Number.parseInt(cols[5] ?? '0', 10) || 0);
    const weakChapter = cols[6] || 'Mixed Syllabus';

    const totalQ = correct + wrong + unattempted;
    if (totalQ > inferredMaxQuestions) {
      inferredMaxQuestions = totalQ;
    }

    const netScore = correct * 4 - wrong;
    const negativeDrag = -wrong;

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
      band: '',
    });
  }

  if (rows.length === 0) {
    throw new Error(
      'No valid student OMR rows could be parsed. Expected columns: roll_no,student_name,batch,correct,wrong,unattempted,weak_chapter',
    );
  }

  const maxScore =
    inferredMaxQuestions >= 50 ? inferredMaxQuestions * 4 : getCohortMaxScore(cohortId);

  const chapterCounts = new Map<string, number>();
  let totalScore = 0;
  let totalNeg = 0;
  let topRankersCount = 0;

  for (const row of rows) {
    row.band = computeRankBand(row.netScore, maxScore, cohortId);
    totalScore += row.netScore;
    totalNeg += row.negativeDrag;
    if (row.band.startsWith('Top 1,000') || row.band.startsWith('99.2')) {
      topRankersCount++;
    }
    chapterCounts.set(row.weakChapter, (chapterCounts.get(row.weakChapter) ?? 0) + 1);
  }

  const topWeakChapters = Array.from(chapterCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([chapter, count]) => ({ chapter, count }));

  return {
    totalStudents: rows.length,
    avgScore: Math.round(totalScore / rows.length),
    maxScore,
    avgNegativeDrag: Number((totalNeg / rows.length).toFixed(1)),
    topRankersCount,
    topWeakChapters,
    rows,
  };
}

