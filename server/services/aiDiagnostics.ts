import { GoogleGenAI } from '@google/genai';
import type { CohortId, RemedialQuestion } from '../../src/types/takshila';
import type { OmrParseSummary } from './omrParser';

const GEMINI_MODEL = 'gemini-2.5-flash';

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY' && key.length > 10);
}

function getGeminiClient(): GoogleGenAI | null {
  if (!isGeminiConfigured()) return null;
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY!.trim() });
}

function stripCodeFence(text: string): string {
  return text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

export async function generateBatchOmrInsight(
  cohortId: CohortId,
  batchName: string,
  summary: OmrParseSummary,
): Promise<{ insight: string; aiPowered: boolean }> {
  const weakList = summary.topWeakChapters.map((w) => `${w.chapter} (${w.count})`).join(', ');
  const fallback = `Batch ${batchName} averaged ${summary.avgScore}/${summary.maxScore} across ${summary.totalStudents} scanned sheets with ${summary.avgNegativeDrag} marks/student average negative drag. Top intervention priorities: ${weakList || 'General Mixed Revision'} — scheduling a 45-minute Monday HOD drill can recover ~${Math.min(24, Math.abs(Math.round(summary.avgNegativeDrag * 0.75)))} marks per student.`;

  const ai = getGeminiClient();
  if (!ai) {
    return { insight: fallback, aiPowered: false };
  }

  try {
    const prompt = `You are an academic analytics advisor for an Indian NEET/JEE coaching institute.
Summarize this Sunday OMR batch scan in exactly 2 crisp, actionable sentences for the Academic Director:
- Exam track: ${cohortId.toUpperCase()}
- Batch: ${batchName}
- Students scanned: ${summary.totalStudents}
- Mean score: ${summary.avgScore}/${summary.maxScore}
- Mean negative drag: ${summary.avgNegativeDrag} marks
- Top-1K / 99+%ile trackers: ${summary.topRankersCount}
- Most flagged weak chapters: ${weakList}
Keep numbers exact and suggest one concrete Monday HOD remediation step.`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    const text = response.text?.trim();
    if (text && text.length > 20) {
      return { insight: text, aiPowered: true };
    }
  } catch (err) {
    console.warn('[aiDiagnostics] Gemini batch insight fallback:', (err as Error).message);
  }

  return { insight: fallback, aiPowered: false };
}

function buildFallbackDrillQuestions(
  cohortId: CohortId,
  subject: string,
  chapter: string,
  classLevel: 'XI' | 'XII',
): RemedialQuestion[] {
  const trackLabel =
    cohortId === 'neet' ? 'NEET UG' : cohortId === 'jee-main' ? 'JEE Main' : 'JEE Advanced';

  return [
    {
      qNo: 1,
      topic: `${chapter} — NCERT Core Concept`,
      difficulty: 'Foundation',
      question: `Verify the fundamental Class ${classLevel} ${subject} definition and sign convention in ${chapter} most frequently tested in ${trackLabel} assertion-reason items.`,
      answerHint: `Eliminate options with inverted proportionality; cross-check NCERT Class ${classLevel} summary box.`,
    },
    {
      qNo: 2,
      topic: `${chapter} — Negative-Trap Avoidance`,
      difficulty: 'NEET/JEE Core',
      question: `Solve a two-step ${chapter} numerical where boundary conditions flip between standard and limiting cases, identifying the common distractor value.`,
      answerHint: `Check dimensional consistency and limiting behavior before committing to bubble filling.`,
    },
    {
      qNo: 3,
      topic: `${chapter} — PYQ Pattern Variant`,
      difficulty: 'NEET/JEE Core',
      question: `Apply the primary conservation/reaction law of ${chapter} to a multi-stage ${trackLabel} PYQ setup without using memorized shortcut assumptions.`,
      answerHint: `Write intermediate state variables explicitly to avoid off-by-factor-of-2 errors.`,
    },
    {
      qNo: 4,
      topic: `${chapter} — Graphical & Comparative Analysis`,
      difficulty: 'NEET/JEE Core',
      question: `Compare slope, curvature, or rate order across two experimental curves from ${chapter} and rank the regimes accurately.`,
      answerHint: `Inspect axis units and intercept conditions first; avoid last-minute visual guessing.`,
    },
    {
      qNo: 5,
      topic: `${chapter} — Synthesis Rank Booster`,
      difficulty: 'Rank Booster',
      question: `Combine ${chapter} with an allied Class ${classLevel === 'XI' ? 'XII' : 'XI'} ${subject} principle in a timed 90-second ${trackLabel} challenge problem.`,
      answerHint: `Identify the coupling variable linking both sub-topics before substituting numerical constants.`,
    },
  ];
}

export async function generateRemedialDrillPack(params: {
  cohortId: CohortId;
  subject: string;
  chapter: string;
  classLevel: 'XI' | 'XII';
  batchName: string;
}): Promise<{ questions: RemedialQuestion[]; aiPowered: boolean }> {
  const fallbackQuestions = buildFallbackDrillQuestions(
    params.cohortId,
    params.subject,
    params.chapter,
    params.classLevel,
  );

  const ai = getGeminiClient();
  if (!ai) {
    return { questions: fallbackQuestions, aiPowered: false };
  }

  try {
    const prompt = `Generate exactly 5 targeted remedial practice items for an Indian ${params.cohortId.toUpperCase()} coaching batch (${params.batchName}) struggling with:
Subject: ${params.subject} (Class ${params.classLevel} NCERT/PYQ)
Chapter: ${params.chapter}

Return ONLY valid JSON array of 5 objects with exact keys:
- qNo (1 to 5)
- topic (short sub-topic string)
- difficulty ("Foundation" | "NEET/JEE Core" | "Rank Booster")
- question (concise, concrete exam-style question text under 220 chars)
- answerHint (short step-by-step solving cue under 160 chars)`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    const raw = stripCodeFence(response.text ?? '');
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length >= 3) {
      const normalized: RemedialQuestion[] = parsed.slice(0, 5).map((item, idx) => {
        const rec = item as Record<string, unknown>;
        const diff = rec.difficulty;
        const difficulty: RemedialQuestion['difficulty'] =
          diff === 'Foundation' || diff === 'Rank Booster' ? diff : 'NEET/JEE Core';
        return {
          qNo: idx + 1,
          topic: String(rec.topic ?? params.chapter).slice(0, 100),
          difficulty,
          question: String(rec.question ?? fallbackQuestions[idx]?.question ?? ''),
          answerHint: String(rec.answerHint ?? fallbackQuestions[idx]?.answerHint ?? ''),
        };
      });
      return { questions: normalized, aiPowered: true };
    }
  } catch (err) {
    console.warn('[aiDiagnostics] Gemini drill generation fallback:', (err as Error).message);
  }

  return { questions: fallbackQuestions, aiPowered: false };
}

export async function generateParentBriefMessage(params: {
  cohortTag: string;
  testName: string;
  parentName: string;
  studentName: string;
  rawScore: number;
  maxScore: number;
  negativeLoss: number;
  predictedAir: string;
  weakUnit: string;
  language: string;
}): Promise<{ message: string; aiPowered: boolean }> {
  const greetingPrefix =
    params.language === 'Hindi'
      ? `नमस्ते ${params.parentName} जी — `
      : params.language === 'Telugu'
        ? `నమస్కారం ${params.parentName} గారు — `
        : params.language === 'Marathi'
          ? `नमस्कार ${params.parentName} जी — `
          : params.language === 'Tamil'
            ? `வணக்கம் ${params.parentName} — `
            : `Hello ${params.parentName}. `;

  const fallback = `${greetingPrefix}${params.studentName} scored ${params.rawScore}/${params.maxScore} in ${params.cohortTag} ${params.testName} (Forecast: ${params.predictedAir}). ${Math.abs(params.negativeLoss)} marks were lost to negative marking, primarily in ${params.weakUnit}. A targeted Monday HOD remedial drill has been assigned.`;

  const ai = getGeminiClient();
  if (!ai) {
    return { message: fallback, aiPowered: false };
  }

  try {
    const prompt = `Write a clear, respectful, encouraging 3-sentence WhatsApp parent scorecard message from an Indian coaching academy.
Language: ${params.language} (use natural ${params.language} script/greeting with English exam metrics where appropriate).
Parent: ${params.parentName}
Student: ${params.studentName}
Exam & Test: ${params.cohortTag} — ${params.testName}
Score: ${params.rawScore}/${params.maxScore}
Predicted Rank/Percentile: ${params.predictedAir}
Negative Marks Lost: ${Math.abs(params.negativeLoss)}
Priority Weak Chapter: ${params.weakUnit}
Keep under 360 characters and mention that a Monday remedial worksheet is assigned.`;

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    const text = response.text?.trim();
    if (text && text.length > 20) {
      return { message: text, aiPowered: true };
    }
  } catch (err) {
    console.warn('[aiDiagnostics] Gemini WhatsApp brief fallback:', (err as Error).message);
  }

  return { message: fallback, aiPowered: false };
}

