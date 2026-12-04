export type CohortId = 'neet' | 'jee-main' | 'jee-adv';

export interface KpiCardData {
  id: number;
  eyebrow: string;
  title: string;
  val: string;
  sub: string;
  badge: string;
  footerLabel: string;
  readout: string;
  sparkline?: {
    areaPath: string;
    linePath: string;
    endX: number;
    endY: number;
  };
  dragBars?: Array<{
    label: string;
    value: string;
    widthPct: number;
    tone: 'gold' | 'primary';
  }>;
  subjectTiles?: Array<{
    score: string;
    subject: string;
    tone: 'primary' | 'gold' | 'emerald';
  }>;
  dispatchSummary?: string;
}

export interface StudentDiagnosticRow {
  rollNo: string;
  name: string;
  batch: string;
  rawScore: number;
  maxScore: number;
  negativeLoss: number;
  predictedAir: string;
  riskFlag: 'Top Ranker' | 'Borderline' | 'Guess Alert';
  weakUnit: string;
}

export interface ChapterHeatmapUnit {
  subject: string;
  chapter: string;
  classLevel: 'XI' | 'XII';
  accuracy: number;
  avgNegMarks: number;
  status: 'Mastered' | 'Watch' | 'HOD Drill';
}

export interface CohortDataset {
  id: CohortId;
  tag: string;
  batchName: string;
  testName: string;
  cards: [KpiCardData, KpiCardData, KpiCardData, KpiCardData];
  students: StudentDiagnosticRow[];
  chapters: ChapterHeatmapUnit[];
  whatsappSample: {
    parentName: string;
    studentName: string;
    language: string;
    message: string;
    dispatchedAt: string;
  };
}

export interface CoreModule {
  id: string;
  title: string;
  icon: string;
  bgClass: string;
  iconColorClass: string;
  summary: string;
  linkedKpiIndex: number;
  metricHighlight: string;
}

export interface CaseStudy {
  id: string;
  academyName: string;
  city: string;
  examFocus: 'NEET UG' | 'JEE Main & Adv' | 'NEET + JEE';
  studentsCount: string;
  directorName: string;
  directorRole: string;
  initials: string;
  avatarTone: 'royal' | 'amber' | 'emerald';
  photoUrl?: string;
  headline: string;
  challenge: string;
  outcome: string;
  metrics: Array<{ label: string; value: string }>;
}

export interface ModuleWorkflowDetail {
  moduleId: string;
  category: 'Ingestion' | 'Rank AI' | 'Faculty & Parents';
  supportedTracks: string[];
  latency: string;
  workflowSteps: [string, string, string];
  impactStat: string;
  deliverables: string[];
}

export interface PricingComparisonRow {
  feature: string;
  category: string;
  foundation: string | boolean;
  growth: string | boolean;
  network: string | boolean;
}

export interface PricingFaq {
  id: string;
  question: string;
  answer: string;
}

export interface AuthUser {
  id: string;
  academyName: string;
  directorName: string;
  email: string;
  role: string;
  plan: string;
  city: string;
}

export interface ParsedOmrRow {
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

export interface OmrBatchRecord {
  id: string;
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
  uploadedByEmail: string | null;
  createdAt: string;
}

export interface RemedialQuestion {
  qNo: number;
  topic: string;
  difficulty: 'Foundation' | 'NEET/JEE Core' | 'Rank Booster';
  question: string;
  answerHint: string;
}

export interface RemedialDrillRecord {
  id: string;
  cohortId: CohortId;
  subject: string;
  chapter: string;
  classLevel: 'XI' | 'XII';
  batchName: string;
  questionCount: number;
  questions: RemedialQuestion[];
  aiPowered: boolean;
  createdByEmail: string | null;
  createdAt: string;
}

export interface WhatsappDispatchRecord {
  id: string;
  cohortId: CohortId;
  studentName: string;
  parentName: string;
  language: string;
  recipientCount: number;
  messagePreview: string;
  status: 'Delivered' | 'Queued';
  aiPowered: boolean;
  createdByEmail: string | null;
  createdAt: string;
}

export type LeadKind = 'demo' | 'audit' | 'proposal';
export type LeadStatus = 'New' | 'Scheduled' | 'Onboarded';

export interface LeadRecord {
  id: string;
  kind: LeadKind;
  source: string;
  academyName: string;
  email: string;
  phone: string;
  studentCount: number | null;
  branchCount: number | null;
  recommendedPlan: string | null;
  notes: string;
  status: LeadStatus;
  createdAt: string;
}

export interface ConsoleDashboardData {
  user: AuthUser;
  supabaseConfigured: boolean;
  aiConfigured: boolean;
  stats: {
    omrBatchesCount: number;
    drillsCount: number;
    dispatchesCount: number;
    leadsCount: number;
    studentsIndexed: number;
  };
  omrBatches: OmrBatchRecord[];
  drills: RemedialDrillRecord[];
  dispatches: WhatsappDispatchRecord[];
  leads: LeadRecord[];
}

