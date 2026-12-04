import { COHORT_DATA, SAMPLE_OMR_CSV } from '../src/data/takshilaData';
import type {
  ChapterHeatmapUnit,
  CohortDataset,
  CohortId,
  KpiCardData,
  LeadKind,
  LeadRecord,
  LeadStatus,
  OmrBatchRecord,
  ParsedOmrRow,
  RemedialDrillRecord,
  RemedialQuestion,
  StudentDiagnosticRow,
  WhatsappDispatchRecord,
} from '../src/types/takshila';
import { getSupabaseAdmin, isSupabaseConfigured } from './lib/supabase';
import { parseAndScoreOmrCsv } from './services/omrParser';
import { generateShortId } from './utils/crypto';

let seedPromise: Promise<void> | null = null;
let seededConfirmed = false;

export async function checkSupabaseHealth(): Promise<{
  supabaseConfigured: boolean;
  supabaseConnected: boolean;
  schemaReady: boolean;
  message?: string;
}> {
  if (!isSupabaseConfigured()) {
    return {
      supabaseConfigured: false,
      supabaseConnected: false,
      schemaReady: false,
      message:
        'Set SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in .env to connect Supabase.',
    };
  }

  try {
    const admin = getSupabaseAdmin();
    const { error } = await admin.from('cohorts').select('id', { count: 'exact', head: true });
    if (error) {
      return {
        supabaseConfigured: true,
        supabaseConnected: true,
        schemaReady: false,
        message: `Run supabase/schema.sql in Supabase SQL Editor (${error.message}).`,
      };
    }
    return {
      supabaseConfigured: true,
      supabaseConnected: true,
      schemaReady: true,
    };
  } catch (err) {
    return {
      supabaseConfigured: true,
      supabaseConnected: false,
      schemaReady: false,
      message: (err as Error).message,
    };
  }
}

export async function ensureSupabaseSeeded(): Promise<void> {
  if (!isSupabaseConfigured() || seededConfirmed) return;
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    const admin = getSupabaseAdmin();
    const { count, error } = await admin
      .from('cohorts')
      .select('id', { count: 'exact', head: true });

    if (error) {
      throw new Error(
        `Supabase schema missing or unreachable (${error.message}). Please run supabase/schema.sql in your Supabase SQL Editor.`,
      );
    }

    if ((count ?? 0) > 0) {
      seededConfirmed = true;
      return;
    }

    const now = new Date().toISOString();

    // Seed cohorts
    const cohortRows = (['neet', 'jee-main', 'jee-adv'] as CohortId[]).map((id) => {
      const ds = COHORT_DATA[id];
      return {
        id: ds.id,
        tag: ds.tag,
        batch_name: ds.batchName,
        test_name: ds.testName,
        cards: ds.cards,
        whatsapp_sample: ds.whatsappSample,
        updated_at: now,
      };
    });
    const { error: cohortErr } = await admin.from('cohorts').upsert(cohortRows);
    if (cohortErr) throw new Error(cohortErr.message);

    // Seed students and chapters
    const studentRows: Array<Record<string, unknown>> = [];
    const chapterRows: Array<Record<string, unknown>> = [];
    for (const id of ['neet', 'jee-main', 'jee-adv'] as CohortId[]) {
      const ds = COHORT_DATA[id];
      for (const st of ds.students) {
        studentRows.push({
          cohort_id: ds.id,
          roll_no: st.rollNo,
          name: st.name,
          batch: st.batch,
          raw_score: st.rawScore,
          max_score: st.maxScore,
          negative_loss: st.negativeLoss,
          predicted_air: st.predictedAir,
          risk_flag: st.riskFlag,
          weak_unit: st.weakUnit,
          created_at: now,
        });
      }
      for (const ch of ds.chapters) {
        chapterRows.push({
          cohort_id: ds.id,
          subject: ch.subject,
          chapter: ch.chapter,
          class_level: ch.classLevel,
          accuracy: ch.accuracy,
          avg_neg_marks: ch.avgNegMarks,
          status: ch.status,
        });
      }
    }
    const { error: stErr } = await admin.from('students').insert(studentRows);
    if (stErr) throw new Error(stErr.message);
    const { error: chErr } = await admin.from('chapters').insert(chapterRows);
    if (chErr) throw new Error(chErr.message);

    // Seed initial sample OMR batch
    const parsed = parseAndScoreOmrCsv(SAMPLE_OMR_CSV, 'neet');
    await admin.from('omr_batches').upsert({
      id: 'OMR-SANKALP14',
      cohort_id: 'neet',
      test_name: 'Grand Test 14 (Full Syllabus OMR)',
      batch_name: 'Sankalp Batch A1',
      filename: 'sankalp_grand_test_14.csv',
      total_students: parsed.totalStudents,
      avg_score: parsed.avgScore,
      max_score: parsed.maxScore,
      avg_negative_drag: parsed.avgNegativeDrag,
      top_rankers_count: parsed.topRankersCount,
      ai_summary:
        'Sankalp Batch A1 averaged 605/720 across 5 sample scanner records with -17.4 marks average negative drag. Priority HOD intervention: Aldol & Cannizzaro and Rotational Motion.',
      ai_powered: false,
      rows: parsed.rows,
      uploaded_by_email: null,
      created_at: now,
    });

    // Seed initial remedial drill
    const initialQuestions: RemedialQuestion[] = [
      {
        qNo: 1,
        topic: 'Aldol & Cannizzaro — Cross-Aldol Selectivity',
        difficulty: 'Foundation',
        question:
          'Identify the major enolate intermediate formed when acetaldehyde reacts with benzaldehyde in dilute NaOH at 293 K.',
        answerHint:
          'Benzaldehyde lacks alpha-hydrogens, forcing acetaldehyde to form the nucleophilic enolate.',
      },
      {
        qNo: 2,
        topic: 'Cannizzaro Disproportionation Trap',
        difficulty: 'NEET/JEE Core',
        question:
          'Predict the alcohol and carboxylate products when formaldehyde and 2-methylpropanal are heated with 50% KOH.',
        answerHint: 'Formaldehyde is preferentially oxidized to formate due to lower steric hindrance.',
      },
      {
        qNo: 3,
        topic: 'Intramolecular Aldol Condensation',
        difficulty: 'Rank Booster',
        question:
          'Determine the ring size formed upon base-catalyzed heating of 2,6-heptanedione followed by dehydration.',
        answerHint: 'Compare 4-membered vs 6-membered cyclic enone stability; 6-membered enone dominates.',
      },
    ];
    await admin.from('remedial_drills').upsert({
      id: 'DRL-ALDOL01',
      cohort_id: 'neet',
      subject: 'Chemistry',
      chapter: 'Aldehydes, Ketones & Carboxylic Acids',
      class_level: 'XII',
      batch_name: 'Sankalp Batch A1',
      question_count: 20,
      questions: initialQuestions,
      ai_powered: false,
      created_by_email: null,
      created_at: now,
    });

    // Seed initial WhatsApp dispatch
    await admin.from('whatsapp_dispatches').upsert({
      id: 'WA-GT14A1',
      cohort_id: 'neet',
      student_name: 'Ananya Iyer (Sankalp A1)',
      parent_name: 'Shri Rajesh Iyer',
      language: 'English + Hindi',
      recipient_count: 480,
      message_preview: COHORT_DATA.neet.whatsappSample.message,
      status: 'Delivered',
      ai_powered: false,
      created_by_email: null,
      created_at: now,
    });

    // Seed initial pipeline leads
    await admin.from('leads').upsert([
      {
        id: 'LD-8104A',
        kind: 'demo',
        source: 'Growth Academy (annual)',
        academy_name: 'Sankalp Science & Med',
        email: 'sanjay@sankalpscience.in',
        phone: '+91 98220 44120',
        student_count: 1250,
        branch_count: 3,
        recommended_plan: 'Growth Academy',
        notes: 'Sunday NEET + JEE Main OMR scanner sync walkthrough.',
        status: 'Scheduled',
        created_at: now,
      },
      {
        id: 'LD-8109B',
        kind: 'audit',
        source: 'Sunday Test Audit Request',
        academy_name: 'Pragati Science Hub',
        email: 'academic@pragatiscience.in',
        phone: '+91 99001 77812',
        student_count: 680,
        branch_count: 2,
        recommended_plan: 'Growth Academy',
        notes: 'Audit requested via footer banner for upcoming Sunday mock.',
        status: 'New',
        created_at: now,
      },
    ]);

    seededConfirmed = true;
  })();

  try {
    await seedPromise;
  } finally {
    seedPromise = null;
  }
}

export async function getAllCohorts(): Promise<Record<CohortId, CohortDataset>> {
  if (!isSupabaseConfigured()) {
    return COHORT_DATA;
  }

  try {
    await ensureSupabaseSeeded();
    const admin = getSupabaseAdmin();

    const [{ data: cohorts, error: cErr }, { data: students, error: sErr }, { data: chapters, error: chErr }] =
      await Promise.all([
        admin.from('cohorts').select('*'),
        admin.from('students').select('*').order('id', { ascending: true }),
        admin.from('chapters').select('*').order('id', { ascending: true }),
      ]);

    if (cErr || sErr || chErr || !cohorts || cohorts.length === 0) {
      return COHORT_DATA;
    }

    const result = { ...COHORT_DATA } as Record<CohortId, CohortDataset>;
    for (const row of cohorts) {
      const id = row.id as CohortId;
      result[id] = {
        id,
        tag: String(row.tag),
        batchName: String(row.batch_name),
        testName: String(row.test_name),
        cards: row.cards as CohortDataset['cards'],
        whatsappSample: row.whatsapp_sample as CohortDataset['whatsappSample'],
        students: (students ?? [])
          .filter((s) => s.cohort_id === id)
          .map((s) => ({
            rollNo: String(s.roll_no),
            name: String(s.name),
            batch: String(s.batch),
            rawScore: Number(s.raw_score),
            maxScore: Number(s.max_score),
            negativeLoss: Number(s.negative_loss),
            predictedAir: String(s.predicted_air),
            riskFlag: s.risk_flag as StudentDiagnosticRow['riskFlag'],
            weakUnit: String(s.weak_unit),
          })),
        chapters: (chapters ?? [])
          .filter((c) => c.cohort_id === id)
          .map((c) => ({
            subject: String(c.subject),
            chapter: String(c.chapter),
            classLevel: (c.class_level === 'XI' ? 'XI' : 'XII') as 'XI' | 'XII',
            accuracy: Number(c.accuracy),
            avgNegMarks: Number(c.avg_neg_marks),
            status: c.status as ChapterHeatmapUnit['status'],
          })),
      };
    }
    return result;
  } catch {
    return COHORT_DATA;
  }
}

export async function getCohortById(id: CohortId): Promise<CohortDataset | null> {
  const all = await getAllCohorts();
  return all[id] ?? null;
}

function mapOmrBatch(r: Record<string, unknown>): OmrBatchRecord {
  return {
    id: String(r.id),
    cohortId: r.cohort_id as CohortId,
    testName: String(r.test_name),
    batchName: String(r.batch_name),
    filename: String(r.filename),
    totalStudents: Number(r.total_students),
    avgScore: Number(r.avg_score),
    maxScore: Number(r.max_score),
    avgNegativeDrag: Number(r.avg_negative_drag),
    topRankersCount: Number(r.top_rankers_count),
    aiSummary: String(r.ai_summary),
    aiPowered: Boolean(r.ai_powered),
    rows: (r.rows ?? []) as ParsedOmrRow[],
    uploadedByEmail: r.uploaded_by_email ? String(r.uploaded_by_email) : null,
    createdAt: String(r.created_at),
  };
}

export async function listOmrBatches(cohortId?: CohortId): Promise<OmrBatchRecord[]> {
  if (!isSupabaseConfigured()) return [];
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();

  let query = admin.from('omr_batches').select('*').order('created_at', { ascending: false });
  if (cohortId) query = query.eq('cohort_id', cohortId);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => mapOmrBatch(r as Record<string, unknown>));
}

export async function createOmrBatch(input: {
  cohortId: CohortId;
  testName: string;
  batchName: string;
  filename: string;
  totalStudents: number;
  avgScore: number;
  maxScore: number;
  avgNegativeDrag: number;
  topRankersCount: number;
  aiSummary: string;
  aiPowered: boolean;
  rows: ParsedOmrRow[];
  uploadedByUserId: string | null;
  uploadedByEmail: string | null;
}): Promise<OmrBatchRecord> {
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();
  const id = generateShortId('OMR');
  const createdAt = new Date().toISOString();

  const { data, error } = await admin
    .from('omr_batches')
    .insert({
      id,
      cohort_id: input.cohortId,
      test_name: input.testName,
      batch_name: input.batchName,
      filename: input.filename,
      total_students: input.totalStudents,
      avg_score: input.avgScore,
      max_score: input.maxScore,
      avg_negative_drag: input.avgNegativeDrag,
      top_rankers_count: input.topRankersCount,
      ai_summary: input.aiSummary,
      ai_powered: input.aiPowered,
      rows: input.rows,
      uploaded_by_user_id: input.uploadedByUserId,
      uploaded_by_email: input.uploadedByEmail,
      created_at: createdAt,
    })
    .select('*')
    .single();

  if (error || !data) throw new Error(error?.message || 'Failed to save OMR batch.');

  // Update cohort KPI card footer label with latest batch name
  const { data: cohortRow } = await admin
    .from('cohorts')
    .select('cards')
    .eq('id', input.cohortId)
    .maybeSingle();

  if (cohortRow?.cards && Array.isArray(cohortRow.cards)) {
    const cards = cohortRow.cards as KpiCardData[];
    if (cards[0]) {
      cards[0].footerLabel = input.batchName;
      await admin
        .from('cohorts')
        .update({ cards, updated_at: createdAt })
        .eq('id', input.cohortId);
    }
  }

  return mapOmrBatch(data as Record<string, unknown>);
}

export async function deleteOmrBatch(id: string): Promise<boolean> {
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();
  const { error, count } = await admin
    .from('omr_batches')
    .delete({ count: 'exact' })
    .eq('id', id);
  if (error) throw new Error(error.message);
  return (count ?? 0) > 0;
}

function mapDrill(r: Record<string, unknown>): RemedialDrillRecord {
  return {
    id: String(r.id),
    cohortId: r.cohort_id as CohortId,
    subject: String(r.subject),
    chapter: String(r.chapter),
    classLevel: (r.class_level === 'XI' ? 'XI' : 'XII') as 'XI' | 'XII',
    batchName: String(r.batch_name),
    questionCount: Number(r.question_count),
    questions: (r.questions ?? []) as RemedialQuestion[],
    aiPowered: Boolean(r.ai_powered),
    createdByEmail: r.created_by_email ? String(r.created_by_email) : null,
    createdAt: String(r.created_at),
  };
}

export async function listRemedialDrills(cohortId?: CohortId): Promise<RemedialDrillRecord[]> {
  if (!isSupabaseConfigured()) return [];
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();

  let query = admin.from('remedial_drills').select('*').order('created_at', { ascending: false });
  if (cohortId) query = query.eq('cohort_id', cohortId);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => mapDrill(r as Record<string, unknown>));
}

export async function createRemedialDrill(input: {
  cohortId: CohortId;
  subject: string;
  chapter: string;
  classLevel: 'XI' | 'XII';
  batchName: string;
  questionCount: number;
  questions: RemedialQuestion[];
  aiPowered: boolean;
  createdByUserId: string | null;
  createdByEmail: string | null;
}): Promise<RemedialDrillRecord> {
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();
  const id = generateShortId('DRL');
  const createdAt = new Date().toISOString();

  const { data, error } = await admin
    .from('remedial_drills')
    .insert({
      id,
      cohort_id: input.cohortId,
      subject: input.subject,
      chapter: input.chapter,
      class_level: input.classLevel,
      batch_name: input.batchName,
      question_count: input.questionCount,
      questions: input.questions,
      ai_powered: input.aiPowered,
      created_by_user_id: input.createdByUserId,
      created_by_email: input.createdByEmail,
      created_at: createdAt,
    })
    .select('*')
    .single();

  if (error || !data) throw new Error(error?.message || 'Failed to save remedial drill.');
  return mapDrill(data as Record<string, unknown>);
}

function mapDispatch(r: Record<string, unknown>): WhatsappDispatchRecord {
  return {
    id: String(r.id),
    cohortId: r.cohort_id as CohortId,
    studentName: String(r.student_name),
    parentName: String(r.parent_name),
    language: String(r.language),
    recipientCount: Number(r.recipient_count),
    messagePreview: String(r.message_preview),
    status: (r.status === 'Queued' ? 'Queued' : 'Delivered') as 'Delivered' | 'Queued',
    aiPowered: Boolean(r.ai_powered),
    createdByEmail: r.created_by_email ? String(r.created_by_email) : null,
    createdAt: String(r.created_at),
  };
}

export async function listWhatsappDispatches(
  cohortId?: CohortId,
): Promise<WhatsappDispatchRecord[]> {
  if (!isSupabaseConfigured()) return [];
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();

  let query = admin
    .from('whatsapp_dispatches')
    .select('*')
    .order('created_at', { ascending: false });
  if (cohortId) query = query.eq('cohort_id', cohortId);
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => mapDispatch(r as Record<string, unknown>));
}

export async function createWhatsappDispatch(input: {
  cohortId: CohortId;
  studentName: string;
  parentName: string;
  language: string;
  recipientCount: number;
  messagePreview: string;
  aiPowered: boolean;
  createdByUserId: string | null;
  createdByEmail: string | null;
}): Promise<WhatsappDispatchRecord> {
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();
  const id = generateShortId('WA');
  const createdAt = new Date().toISOString();

  const { data, error } = await admin
    .from('whatsapp_dispatches')
    .insert({
      id,
      cohort_id: input.cohortId,
      student_name: input.studentName,
      parent_name: input.parentName,
      language: input.language,
      recipient_count: input.recipientCount,
      message_preview: input.messagePreview,
      status: 'Delivered',
      ai_powered: input.aiPowered,
      created_by_user_id: input.createdByUserId,
      created_by_email: input.createdByEmail,
      created_at: createdAt,
    })
    .select('*')
    .single();

  if (error || !data) throw new Error(error?.message || 'Failed to log WhatsApp dispatch.');
  return mapDispatch(data as Record<string, unknown>);
}

function mapLead(r: Record<string, unknown>): LeadRecord {
  return {
    id: String(r.id),
    kind: r.kind as LeadKind,
    source: String(r.source),
    academyName: String(r.academy_name),
    email: String(r.email),
    phone: String(r.phone ?? ''),
    studentCount: r.student_count !== null && r.student_count !== undefined ? Number(r.student_count) : null,
    branchCount: r.branch_count !== null && r.branch_count !== undefined ? Number(r.branch_count) : null,
    recommendedPlan: r.recommended_plan ? String(r.recommended_plan) : null,
    notes: String(r.notes ?? ''),
    status: r.status as LeadStatus,
    createdAt: String(r.created_at),
  };
}

export async function listLeads(): Promise<LeadRecord[]> {
  if (!isSupabaseConfigured()) return [];
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => mapLead(r as Record<string, unknown>));
}

export async function createLead(input: {
  kind: LeadKind;
  source: string;
  academyName: string;
  email: string;
  phone?: string;
  studentCount?: number | null;
  branchCount?: number | null;
  recommendedPlan?: string | null;
  notes?: string;
}): Promise<LeadRecord> {
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();
  const id = generateShortId('LD');
  const createdAt = new Date().toISOString();

  const { data, error } = await admin
    .from('leads')
    .insert({
      id,
      kind: input.kind,
      source: input.source,
      academy_name: input.academyName,
      email: input.email,
      phone: input.phone ?? '',
      student_count: input.studentCount ?? null,
      branch_count: input.branchCount ?? null,
      recommended_plan: input.recommendedPlan ?? null,
      notes: input.notes ?? '',
      status: 'New',
      created_at: createdAt,
    })
    .select('*')
    .single();

  if (error || !data) throw new Error(error?.message || 'Failed to save lead.');
  return mapLead(data as Record<string, unknown>);
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<LeadRecord | null> {
  await ensureSupabaseSeeded();
  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from('leads')
    .update({ status })
    .eq('id', id)
    .select('*')
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;
  return mapLead(data as Record<string, unknown>);
}
