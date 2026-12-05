import express from 'express';
import { BLOG_ARTICLES } from '../../src/data/blogData';
import { CASE_STUDIES, MODULE_DETAILS, PRICING_COMPARISON, PRICING_FAQS } from '../../src/data/pagesData';
import { CORE_MODULES, SAMPLE_OMR_CSV } from '../../src/data/takshilaData';
import type { PageRoute } from '../../src/router';
import type { CohortId, LeadKind, LeadStatus } from '../../src/types/takshila';
import {
  checkSupabaseHealth,
  createLead,
  createOmrBatch,
  createRemedialDrill,
  createWhatsappDispatch,
  deleteOmrBatch,
  getAllCohorts,
  getCohortById,
  listLeads,
  listOmrBatches,
  listRemedialDrills,
  listWhatsappDispatches,
  updateLeadStatus,
} from '../db';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  generateBatchOmrInsight,
  generateParentBriefMessage,
  generateRemedialDrillPack,
  isGeminiConfigured,
} from '../services/aiDiagnostics';
import {
  AuthenticatedRequest,
  clearAuthCookies,
  getOptionalUser,
  loginDirector,
  registerDirector,
  requireAuth,
  setAuthCookies,
} from '../services/auth';
import { parseAndScoreOmrCsv } from '../services/omrParser';

const VALID_COHORTS: CohortId[] = ['neet', 'jee-main', 'jee-adv'];
const VALID_LEAD_KINDS: LeadKind[] = ['demo', 'audit', 'proposal'];
const VALID_LEAD_STATUSES: LeadStatus[] = ['New', 'Scheduled', 'Onboarded'];

function parseCohortParam(val: unknown): CohortId | undefined {
  if (typeof val === 'string' && VALID_COHORTS.includes(val as CohortId)) {
    return val as CohortId;
  }
  return undefined;
}

function ensureSupabaseReady(res: express.Response): boolean {
  if (!isSupabaseConfigured()) {
    res.status(503).json({
      error:
        'Supabase is not configured. Set SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in .env.',
    });
    return false;
  }
  return true;
}

export function createApiRouter(): express.Router {
  const router = express.Router();

  // Health & runtime status
  router.get('/health', async (_req, res) => {
    const supa = await checkSupabaseHealth();
    res.json({
      ok: true,
      database: 'supabase',
      supabaseConfigured: supa.supabaseConfigured,
      supabaseConnected: supa.supabaseConnected,
      schemaReady: supa.schemaReady,
      message: supa.message,
      aiConfigured: isGeminiConfigured(),
      timestamp: new Date().toISOString(),
    });
  });

  // Catalog & platform metadata
  router.get('/catalog', async (_req, res) => {
    try {
      const [omrBatches, drills, dispatches] = await Promise.all([
        listOmrBatches(),
        listRemedialDrills(),
        listWhatsappDispatches(),
      ]);
      res.json({
        modules: CORE_MODULES,
        moduleDetails: MODULE_DETAILS,
        caseStudies: CASE_STUDIES,
        pricingComparison: PRICING_COMPARISON,
        pricingFaqs: PRICING_FAQS,
        liveCounts: {
          omrBatches: omrBatches.length,
          drills: drills.length,
          dispatches: dispatches.length,
        },
      });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  // Search across cohorts, modules, case studies, students, and chapters
  router.get('/search', async (req, res) => {
    const q = String(req.query.q ?? '').trim().toLowerCase();
    if (!q) {
      res.json({ results: [] });
      return;
    }

    const user = await getOptionalUser(req, res);
    const cohorts = await getAllCohorts();
    const results: Array<{
      id: string;
      label: string;
      category: string;
      route: PageRoute;
      cohortId?: CohortId;
      moduleId?: string;
      linkedKpiIndex?: number;
    }> = [];

    if ('jee'.includes(q) || 'engineering'.includes(q) || 'pcm'.includes(q)) {
      results.push({
        id: 'vel-jee',
        label: 'JEE Main & Advanced Coaching — Vel Academy',
        category: 'Courses',
        route: '/courses/jee-coaching',
      });
    }

    if ('neet'.includes(q) || 'medical'.includes(q) || 'doctor'.includes(q) || 'biology'.includes(q)) {
      results.push({
        id: 'vel-neet',
        label: 'NEET UG Coaching — Vel Academy',
        category: 'Courses',
        route: '/courses/neet-coaching',
      });
    }

    if ('crash'.includes(q) || 'intensive'.includes(q) || 'revision'.includes(q) || '2027'.includes(q)) {
      results.push({
        id: 'vel-jee-crash',
        label: 'JEE Crash Course 2027 — Vel Academy',
        category: 'Courses',
        route: '/courses/jee-crash-course',
      });
      results.push({
        id: 'vel-neet-crash',
        label: 'NEET Crash Course 2027 — Vel Academy',
        category: 'Courses',
        route: '/courses/neet-crash-course',
      });
    }

    if ('tuition'.includes(q) || 'school'.includes(q) || 'board'.includes(q) || 'foundation'.includes(q)) {
      results.push({
        id: 'vel-tuition',
        label: 'Academic Tuition & Board Exam Coaching — Vel Academy',
        category: 'Courses',
        route: '/courses/academic-tuitions',
      });
    }

    if ('admission'.includes(q) || 'enquire'.includes(q) || 'apply'.includes(q) || 'fee'.includes(q) || 'contact'.includes(q) || 'counsellor'.includes(q) || 'call'.includes(q)) {
      results.push({
        id: 'vel-admissions',
        label: 'Admissions & Contact Vel Academy',
        category: 'Admissions',
        route: '/admissions',
      });
    }

    if ('testimonial'.includes(q) || 'parent'.includes(q) || 'review'.includes(q)) {
      results.push({
        id: 'vel-testimonials',
        label: 'Student & Parent Testimonials — Vel Academy',
        category: 'Testimonials',
        route: '/testimonials',
      });
    }

    for (const article of BLOG_ARTICLES) {
      if (
        article.title.toLowerCase().includes(q) ||
        article.targetKeyword.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      ) {
        results.push({
          id: `blog-${article.slug}`,
          label: article.title,
          category: 'Learning Hub',
          route: `/blog/${article.slug}`,
        });
      }
    }

    for (const id of VALID_COHORTS) {
      const cohort = cohorts[id];
      if (!cohort) continue;
      if (
        cohort.tag.toLowerCase().includes(q) ||
        cohort.batchName.toLowerCase().includes(q) ||
        cohort.testName.toLowerCase().includes(q)
      ) {
        results.push({
          id: `cohort-${id}`,
          label: `${cohort.tag} — ${cohort.batchName}`,
          category: 'KPI Studio',
          route: '/kpi-studio',
          cohortId: id,
        });
      }

      for (const ch of cohort.chapters) {
        if (ch.chapter.toLowerCase().includes(q) || ch.subject.toLowerCase().includes(q)) {
          results.push({
            id: `chapter-${id}-${ch.chapter}`,
            label: `${ch.chapter} (${cohort.tag})`,
            category: 'NCERT Heatmap',
            route: '/kpi-studio',
            cohortId: id,
            linkedKpiIndex: 2,
          });
        }
      }

      for (const st of cohort.students) {
        if (
          st.name.toLowerCase().includes(q) ||
          st.rollNo.toLowerCase().includes(q) ||
          st.weakUnit.toLowerCase().includes(q)
        ) {
          results.push({
            id: `student-${st.rollNo}`,
            label: `${st.name} (${st.rollNo} · ${cohort.tag})`,
            category: 'Student Diagnostic',
            route: '/kpi-studio',
            cohortId: id,
          });
        }
      }
    }

    for (const mod of CORE_MODULES) {
      if (mod.title.toLowerCase().includes(q) || mod.summary.toLowerCase().includes(q)) {
        results.push({
          id: `mod-${mod.id}`,
          label: mod.title,
          category: 'Module',
          route: '/modules',
          moduleId: mod.id,
          linkedKpiIndex: mod.linkedKpiIndex,
        });
      }
    }

    if ('about'.includes(q) || 'legacy'.includes(q) || 'mission'.includes(q) || 'vision'.includes(q)) {
      results.push({
        id: 'nav-about',
        label: 'About Vel Academy – 25+ Years of Teaching Excellence',
        category: 'About',
        route: '/about-us',
      });
    }

    if ('course'.includes(q) || 'syllabus'.includes(q) || 'programme'.includes(q)) {
      results.push({
        id: 'nav-courses',
        label: 'JEE, NEET, Crash Courses & Tuition Programmes',
        category: 'Courses',
        route: '/courses',
      });
    }

    if ('faq'.includes(q) || 'question'.includes(q) || 'eligibility'.includes(q)) {
      results.push({
        id: 'nav-faq',
        label: 'Frequently Asked Questions — Vel Academy',
        category: 'FAQ',
        route: '/faq',
      });
    }

    if ('blog'.includes(q) || 'learning hub'.includes(q) || 'guide'.includes(q)) {
      results.push({
        id: 'nav-blog',
        label: 'Vel Academy Learning Hub — Study Guides',
        category: 'Blog',
        route: '/blog',
      });
    }

      if (
        user &&
        ('resource'.includes(q) || 'member'.includes(q) || 'template'.includes(q) || 'csv'.includes(q))
      ) {
        results.push({
          id: 'nav-resources',
          label: 'Member Study Resources — Vel Academy',
          category: 'Resources',
          route: '/resources',
        });
      }

      if ('contact'.includes(q) || 'counsellor'.includes(q) || 'support'.includes(q) || 'call'.includes(q)) {
        results.push({
          id: 'nav-contact',
          label: 'Admissions & Contact Vel Academy',
          category: 'Admissions',
          route: '/admissions',
        });
      }

      if ('pricing'.includes(q) || 'plan'.includes(q) || 'roi'.includes(q) || 'cost'.includes(q)) {
        results.push({
          id: 'nav-pricing',
          label: 'Institute Plans & ROI Calculator',
          category: 'Pricing',
          route: '/pricing',
        });
      }

      res.json({ results: results.slice(0, 8) });
    });

  // Supabase Authentication endpoints
  router.get('/auth/me', async (req, res) => {
    try {
      const user = await getOptionalUser(req, res);
      res.json({
        user,
        supabaseConfigured: isSupabaseConfigured(),
        aiConfigured: isGeminiConfigured(),
      });
    } catch {
      res.json({
        user: null,
        supabaseConfigured: isSupabaseConfigured(),
        aiConfigured: isGeminiConfigured(),
      });
    }
  });

  router.post('/auth/login', async (req, res) => {
    if (!ensureSupabaseReady(res)) return;

    const email = String(req.body?.email ?? '').trim();
    const password = String(req.body?.password ?? '');
    if (!email || !password) {
      res.status(400).json({ error: 'Institute email and access passcode are required.' });
      return;
    }

    try {
      const result = await loginDirector(email, password);
      setAuthCookies(res, result.accessToken, result.refreshToken);
      res.json({ user: result.user });
    } catch (err) {
      res.status(401).json({ error: (err as Error).message || 'Invalid institute email or passcode.' });
    }
  });

  router.post('/auth/register', async (req, res) => {
    if (!ensureSupabaseReady(res)) return;

    const academyName = String(req.body?.academyName ?? '').trim();
    const directorName = String(req.body?.directorName ?? '').trim();
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');
    const city = String(req.body?.city ?? 'Kota').trim() || 'Kota';
    const plan = String(req.body?.plan ?? 'Growth Academy').trim() || 'Growth Academy';

    if (!academyName || !directorName || !email || password.length < 6) {
      res.status(400).json({
        error: 'Academy name, director name, valid email, and passcode (6+ characters) are required.',
      });
      return;
    }

    try {
      const result = await registerDirector({
        academyName,
        directorName,
        email,
        password,
        city,
        plan,
      });
      setAuthCookies(res, result.accessToken, result.refreshToken);
      res.status(201).json({ user: result.user });
    } catch (err) {
      const msg = (err as Error).message || 'Unable to register account.';
      const status = msg.toLowerCase().includes('already') ? 409 : 400;
      res.status(status).json({ error: msg });
    }
  });

  router.post('/auth/logout', (_req, res) => {
    clearAuthCookies(res);
    res.json({ ok: true });
  });

  // Cohorts
  router.get('/cohorts', async (_req, res) => {
    const cohorts = await getAllCohorts();
    res.json({ cohorts });
  });

  router.get('/cohorts/:id', async (req, res) => {
    const cohortId = parseCohortParam(req.params.id);
    if (!cohortId) {
      res.status(404).json({ error: 'Unknown exam cohort.' });
      return;
    }
    const cohort = await getCohortById(cohortId);
    if (!cohort) {
      res.status(404).json({ error: 'Cohort not found.' });
      return;
    }
    res.json({ cohort });
  });

  // OMR Scanner CSV ingestion & batch history
  router.get('/omr/sample-csv', (_req, res) => {
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="takshila_sample_omr.csv"');
    res.send(SAMPLE_OMR_CSV);
  });

  router.get('/omr/batches', async (req, res) => {
    try {
      const cohortId = parseCohortParam(req.query.cohortId);
      const batches = await listOmrBatches(cohortId);
      res.json({ batches });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  router.post('/omr/upload', async (req, res) => {
    if (!ensureSupabaseReady(res)) return;

    try {
      const csvText = String(req.body?.csvText ?? '');
      const cohortId = parseCohortParam(req.body?.cohortId) ?? 'neet';
      const testName =
        String(req.body?.testName ?? '').trim() || `Sunday OMR Scan (${cohortId.toUpperCase()})`;
      const batchName = String(req.body?.batchName ?? '').trim() || 'Sankalp Batch A1';
      const filename = String(req.body?.filename ?? '').trim() || 'uploaded_omr.csv';

      if (!csvText.trim()) {
        res.status(400).json({ error: 'CSV content cannot be empty.' });
        return;
      }

      const parsed = parseAndScoreOmrCsv(csvText, cohortId);
      const { insight, aiPowered } = await generateBatchOmrInsight(cohortId, batchName, parsed);
      const user = await getOptionalUser(req, res);

      const batch = await createOmrBatch({
        cohortId,
        testName,
        batchName,
        filename,
        totalStudents: parsed.totalStudents,
        avgScore: parsed.avgScore,
        maxScore: parsed.maxScore,
        avgNegativeDrag: parsed.avgNegativeDrag,
        topRankersCount: parsed.topRankersCount,
        aiSummary: insight,
        aiPowered,
        rows: parsed.rows,
        uploadedByUserId: user?.id ?? null,
        uploadedByEmail: user?.email ?? null,
      });

      res.status(201).json({ batch });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message || 'Failed to parse OMR CSV.' });
    }
  });

  // Remedial Drills
  router.get('/drills', async (req, res) => {
    try {
      const cohortId = parseCohortParam(req.query.cohortId);
      const drills = await listRemedialDrills(cohortId);
      res.json({ drills });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  router.post('/drills/generate', async (req, res) => {
    if (!ensureSupabaseReady(res)) return;

    try {
      const cohortId = parseCohortParam(req.body?.cohortId) ?? 'neet';
      const subject = String(req.body?.subject ?? '').trim();
      const chapter = String(req.body?.chapter ?? '').trim();
      const classLevel: 'XI' | 'XII' = req.body?.classLevel === 'XI' ? 'XI' : 'XII';
      const batchName = String(req.body?.batchName ?? '').trim() || 'Sankalp Batch A1';

      if (!subject || !chapter) {
        res.status(400).json({ error: 'Subject and chapter are required to generate a remedial drill.' });
        return;
      }

      const generated = await generateRemedialDrillPack({
        cohortId,
        subject,
        chapter,
        classLevel,
        batchName,
      });
      const user = await getOptionalUser(req, res);

      const drill = await createRemedialDrill({
        cohortId,
        subject,
        chapter,
        classLevel,
        batchName,
        questionCount: 20,
        questions: generated.questions,
        aiPowered: generated.aiPowered,
        createdByUserId: user?.id ?? null,
        createdByEmail: user?.email ?? null,
      });

      res.status(201).json({ drill });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  // WhatsApp Parent Briefs
  router.get('/whatsapp/dispatches', async (req, res) => {
    try {
      const cohortId = parseCohortParam(req.query.cohortId);
      const dispatches = await listWhatsappDispatches(cohortId);
      res.json({ dispatches });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  router.post('/whatsapp/dispatch', async (req, res) => {
    if (!ensureSupabaseReady(res)) return;

    try {
      const cohortId = parseCohortParam(req.body?.cohortId) ?? 'neet';
      const cohort = await getCohortById(cohortId);
      const defaultStudent = cohort?.students[0];

      const studentName =
        String(req.body?.studentName ?? '').trim() || defaultStudent?.name || 'Ananya Iyer';
      const parentName =
        String(req.body?.parentName ?? '').trim() ||
        cohort?.whatsappSample.parentName ||
        'Parent Guardian';
      const language = String(req.body?.language ?? 'English').trim() || 'English';
      const rawScore = Number(req.body?.rawScore ?? defaultStudent?.rawScore ?? 638);
      const maxScore = Number(req.body?.maxScore ?? defaultStudent?.maxScore ?? 720);
      const negativeLoss = Number(req.body?.negativeLoss ?? defaultStudent?.negativeLoss ?? -24);
      const predictedAir =
        String(req.body?.predictedAir ?? defaultStudent?.predictedAir ?? 'Top 5,000 AIR').trim();
      const weakUnit =
        String(req.body?.weakUnit ?? defaultStudent?.weakUnit ?? 'Organic Chemistry').trim();
      const recipientCount = Math.max(
        1,
        Number.parseInt(String(req.body?.recipientCount ?? '1'), 10) || 1,
      );

      const brief = await generateParentBriefMessage({
        cohortTag: cohort?.tag ?? 'NEET UG',
        testName: cohort?.testName ?? 'Grand Test',
        parentName,
        studentName,
        rawScore,
        maxScore,
        negativeLoss,
        predictedAir,
        weakUnit,
        language,
      });

      const user = await getOptionalUser(req, res);
      const dispatch = await createWhatsappDispatch({
        cohortId,
        studentName,
        parentName,
        language,
        recipientCount,
        messagePreview: brief.message,
        aiPowered: brief.aiPowered,
        createdByUserId: user?.id ?? null,
        createdByEmail: user?.email ?? null,
      });

      res.status(201).json({ dispatch });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  // Demo, Audit & Pricing Lead Capture
  router.post('/leads', async (req, res) => {
    if (!ensureSupabaseReady(res)) return;

    try {
      const rawKind = String(req.body?.kind ?? 'demo');
      const kind: LeadKind = VALID_LEAD_KINDS.includes(rawKind as LeadKind)
        ? (rawKind as LeadKind)
        : 'demo';
      const source = String(req.body?.source ?? 'Book Academy Demo').trim() || 'Book Academy Demo';
      const academyName = String(req.body?.academyName ?? '').trim();
      const email = String(req.body?.email ?? '').trim();
      const phone = String(req.body?.phone ?? '').trim();
      const notes = String(req.body?.notes ?? '').trim();
      const recommendedPlan = req.body?.recommendedPlan
        ? String(req.body.recommendedPlan).trim()
        : null;

      const studentCount =
        req.body?.studentCount !== undefined && req.body?.studentCount !== null
          ? Number.parseInt(String(req.body.studentCount), 10) || null
          : null;
      const branchCount =
        req.body?.branchCount !== undefined && req.body?.branchCount !== null
          ? Number.parseInt(String(req.body.branchCount), 10) || null
          : null;

      if (!email || !email.includes('@')) {
        res.status(400).json({ error: 'Please provide a valid institute email address.' });
        return;
      }

      const resolvedAcademy =
        academyName || email.split('@')[1]?.split('.')[0] || 'Partner Academy';
      const lead = await createLead({
        kind,
        source,
        academyName: resolvedAcademy,
        email,
        phone,
        studentCount,
        branchCount,
        recommendedPlan,
        notes,
      });

      res.status(201).json({ lead });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  router.post('/events', (req, res) => {
    const event = String(req.body?.event ?? '').trim();
    const source = String(req.body?.source ?? '').trim();
    const programme = String(req.body?.programme ?? '').trim();
    const leadId = req.body?.leadId ? String(req.body.leadId) : undefined;
    if (!event) {
      res.status(400).json({ error: 'Event name is required.' });
      return;
    }
    res.status(202).json({
      recorded: true,
      event,
      source,
      programme,
      leadId,
      timestamp: new Date().toISOString(),
    });
  });

  // Protected Director & HOD Console Endpoints
  router.get('/console/dashboard', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const [omrBatches, drills, dispatches, leads] = await Promise.all([
        listOmrBatches(),
        listRemedialDrills(),
        listWhatsappDispatches(),
        listLeads(),
      ]);
      const studentsIndexed = omrBatches.reduce((sum, b) => sum + b.totalStudents, 0);

      res.json({
        user: req.user,
        supabaseConfigured: isSupabaseConfigured(),
        aiConfigured: isGeminiConfigured(),
        stats: {
          omrBatchesCount: omrBatches.length,
          drillsCount: drills.length,
          dispatchesCount: dispatches.length,
          leadsCount: leads.length,
          studentsIndexed,
        },
        omrBatches,
        drills,
        dispatches,
        leads,
      });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  router.patch('/console/leads/:id', requireAuth, async (req, res) => {
    try {
      const id = String(req.params.id);
      const status = String(req.body?.status ?? '');
      if (!VALID_LEAD_STATUSES.includes(status as LeadStatus)) {
        res.status(400).json({ error: 'Invalid status. Expected New, Scheduled, or Onboarded.' });
        return;
      }
      const updated = await updateLeadStatus(id, status as LeadStatus);
      if (!updated) {
        res.status(404).json({ error: 'Lead record not found.' });
        return;
      }
      res.json({ lead: updated });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  router.delete('/console/omr/:id', requireAuth, async (req, res) => {
    try {
      const id = String(req.params.id);
      const deleted = await deleteOmrBatch(id);
      if (!deleted) {
        res.status(404).json({ error: 'OMR batch not found.' });
        return;
      }
      res.json({ deleted: true, id });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  return router;
}
