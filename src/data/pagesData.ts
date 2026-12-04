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

export const MODULE_DETAILS: Record<string, ModuleWorkflowDetail> = {
  'air-predictor': {
    moduleId: 'air-predictor',
    category: 'Rank AI',
    supportedTracks: ['NEET UG', 'JEE Main', 'JEE Advanced'],
    latency: 'Real-time post-scan',
    workflowSteps: [
      'Normalize Sunday test difficulty against batch anchor questions',
      'Benchmark score velocity against 4.2M+ historical NTA answer curves',
      'Publish Top-1K, GMC/AIIMS, and IIT/NIT branch probability bands',
    ],
    impactStat: '94.2% rank band accuracy across 140+ centers',
    deliverables: [
      'Batch Top-1,000 AIR watchlist',
      'Borderline ±15 mark intervention list',
      '6-test rank velocity trajectory per student',
    ],
  },
  'omr-vision': {
    moduleId: 'omr-vision',
    category: 'Ingestion',
    supportedTracks: ['NEET UG', 'JEE Main', 'Foundation IX-X'],
    latency: '18 sec / 500 sheets',
    workflowSteps: [
      'Drop raw scanner CSVs or optical bubble sheet exports from any OMR hardware',
      'Auto-reconcile duplicate roll numbers, blank bubbles, and test set codes',
      'Trigger instant scorecards, heatmaps, and parent dispatch pipelines',
    ],
    impactStat: 'Eliminates 12+ hours of Sunday Excel cleanup',
    deliverables: [
      'Zero-code scanner CSV & Excel parser',
      'Automatic answer-key grace-mark recalculation',
      'Roll-number anomaly audit log',
    ],
  },
  'ncert-graph': {
    moduleId: 'ncert-graph',
    category: 'Rank AI',
    supportedTracks: ['NEET UG', 'JEE Main', 'JEE Advanced'],
    latency: 'Instant chapter map',
    workflowSteps: [
      'Tag every mock test question to exact Class XI & XII NCERT chapters',
      'Compute weighted batch accuracy vs national benchmark cutoffs',
      'Flag sub-65% chapters directly onto each subject HOD dashboard',
    ],
    impactStat: '97 NEET & 82 JEE syllabus units tracked continuously',
    deliverables: [
      'Class XI vs XII retention balance sheet',
      'Sub-topic accuracy heatmap by batch',
      'NCERT line-reference misconception index',
    ],
  },
  'negative-drag': {
    moduleId: 'negative-drag',
    category: 'Rank AI',
    supportedTracks: ['NEET UG', 'JEE Main', 'JEE Advanced'],
    latency: 'Per-test audit',
    workflowSteps: [
      'Separate blind last-25-minute bubbling from genuine conceptual errors',
      'Quantify marks lost on multi-correct (+4/-2) and assertion-reason items',
      'Rank students by highest recoverable marks without extra syllabus load',
    ],
    impactStat: '+18 to +24.5 marks recovered in 4 mock cycles',
    deliverables: [
      'Impulsive-guess risk score per student',
      'Subject-wise negative drag breakdown',
      'Partial-marking strategy briefing for JEE Advanced',
    ],
  },
  'cbt-telemetry': {
    moduleId: 'cbt-telemetry',
    category: 'Ingestion',
    supportedTracks: ['JEE Main', 'JEE Advanced'],
    latency: '14 sec post-CBT',
    workflowSteps: [
      'Ingest NTA-pattern computer-based test logs and clickstream timestamps',
      'Detect question-level time sinks, option-flipping hesitation, and Paper 2 fatigue',
      'Recommend optimal subject-attempt sequence per student',
    ],
    impactStat: 'Cuts overtime question traps by 31% in timed mocks',
    deliverables: [
      'Time-per-question quadrant (Fast & Right vs Slow & Wrong)',
      'Sectional order efficiency audit',
      'Paper 1 vs Paper 2 stamina curve',
    ],
  },
  'batch-cutoffs': {
    moduleId: 'batch-cutoffs',
    category: 'Faculty & Parents',
    supportedTracks: ['NEET UG', 'JEE Main', 'JEE Advanced'],
    latency: 'Weekly cohort sync',
    workflowSteps: [
      'Track 3-test rolling consistency across star, achiever, and repeater batches',
      'Identify rising toppers ready for Star Batch promotion and at-risk drops',
      'Generate objective promotion/mentorship lists for academic directors',
    ],
    impactStat: '2.3x faster detection of silent score drops',
    deliverables: [
      'Objective batch reshuffling recommendations',
      'Cutoff proximity tracker (AIIMS, GMC, IIT Core)',
      'Attendance-to-score correlation ledger',
    ],
  },
  'parent-sla': {
    moduleId: 'parent-sla',
    category: 'Faculty & Parents',
    supportedTracks: ['NEET UG', 'JEE Main', 'JEE Advanced'],
    latency: '18 sec dispatch SLA',
    workflowSteps: [
      'Compile individual rank band, attendance, and top 2 weak chapters per student',
      'Format clean bilingual briefs in English, Hindi, Telugu, Marathi, or Tamil',
      'Deliver via verified academy WhatsApp Business sender with read receipts',
    ],
    impactStat: '98.4% parent read rate within 2 hours of test',
    deliverables: [
      'Bilingual automated Sunday scorecards',
      'Counselor escalation list for unread/low-score alerts',
      'Term-end parent PTM progress dossiers',
    ],
  },
  'hod-drills': {
    moduleId: 'hod-drills',
    category: 'Faculty & Parents',
    supportedTracks: ['NEET UG', 'JEE Main', 'JEE Advanced'],
    latency: 'Ready Monday 7:00 AM',
    workflowSteps: [
      'Cluster batch-wide error patterns into the 3 highest-drag chapters',
      'Assemble targeted PYQ and NCERT variant remedial sheets per subject',
      'Track accuracy lift on the exact same concepts in next Sunday’s test',
    ],
    impactStat: 'Cuts HOD test-review prep from 2 days to 20 mins',
    deliverables: [
      '1-click Monday remedial worksheet briefs',
      'Faculty-level chapter mastery attribution',
      'Week-over-week remediation closure tracking',
    ],
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'nalanda-kota',
    academyName: 'Nalanda IIT & Medical',
    city: 'Kota',
    examFocus: 'JEE Main & Adv',
    studentsCount: '1,850 students · 3 centers',
    directorName: 'Dr. Arvind Kulkarni',
    directorRole: 'Director, Nalanda IIT (Kota)',
    initials: 'AK',
    avatarTone: 'royal',
    photoUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCZDEDbNZkYXEC4g8POBzk4rX9JZMzrjKwd2ascPbVEGNxz_5Zvi8wpsXdRtagUwpYu0MdCduoGWfAs_t1NdcUYGDDBL1hlm2z3ZvIp-05WSqLojimu-GRB1WOR_sfkgFV1xP_lkA6FRx78GpQhr9zmEtKXE1Zyh6SVmccJW8vwzkW19DpwgWYgETBGQ6WUzqIGRNGyjV-Ud_dTFAItKawQDbYmPSumunM3HYhiO377SmVGapvn1cHeTU74',
    headline: 'Cut post-test faculty review from 2 days to 20 minutes across 14 batches',
    challenge:
      'Physics and Chemistry HODs spent Monday and Tuesday manually pivoting OMR spreadsheets, delaying remedial classes until mid-week.',
    outcome:
      'With Takshila IQ OMR Vision and Negative Drag Audits, HODs received student-by-student Electrostatics and Organic guessing lists by Sunday 3:00 PM.',
    metrics: [
      { label: 'Review Time', value: '48h → 20m' },
      { label: 'Top-2,500 JEE Adv', value: '+31% YoY' },
      { label: 'Neg Drag Saved', value: '+14.2 marks' },
    ],
  },
  {
    id: 'vidyasagar-hyd',
    academyName: 'VidyaSagar Medical Academy',
    city: 'Hyderabad',
    examFocus: 'NEET UG',
    studentsCount: '1,420 students · 2 centers',
    directorName: 'Meera Subramanian',
    directorRole: 'Principal, VidyaSagar Medical',
    initials: 'MS',
    avatarTone: 'royal',
    headline: '98.7% parent read rate with bilingual Telugu & English Sunday scorecards',
    challenge:
      'Branch counselors spent 14+ hours each week calling parents of repeater-batch students who were missing cutoffs due to unaddressed NCERT Biology gaps.',
    outcome:
      'Automated Sunday WhatsApp parent briefs eliminated manual reporting calls and lifted second-year repeater retention across both Hyderabad campuses.',
    metrics: [
      { label: 'Counselor Time Saved', value: '14 hrs/wk' },
      { label: 'Parent Read Rate', value: '98.7%' },
      { label: '650+ NEET Trackers', value: '142 students' },
    ],
  },
  {
    id: 'chanakya-delhi',
    academyName: 'Chanakya Prep Institute',
    city: 'Delhi NCR',
    examFocus: 'JEE Main & Adv',
    studentsCount: '960 students · 2 centers',
    directorName: 'Rajesh Verma',
    directorRole: 'Academic Head, Chanakya Prep',
    initials: 'RV',
    avatarTone: 'amber',
    headline: 'Recovered 7.5 marks/student on JEE Advanced multi-correct (+4/-2) items',
    challenge:
      'Top-batch aspirants consistently lost 25–30 marks in Paper 2 due to over-attempting partially known Electrochemistry and Calculus multi-correct options.',
    outcome:
      'Deploying the Guess-Audit Engine and Paper 1 vs Paper 2 CBT stamina curves produced a measurable +7.5 mark score lift within four Sunday mocks.',
    metrics: [
      { label: 'Multi-Correct Lift', value: '+7.5 marks' },
      { label: '99+ %ile Batch Share', value: '29.4%' },
      { label: 'CBT Sync Latency', value: '14 sec' },
    ],
  },
  {
    id: 'sankalp-pune',
    academyName: 'Sankalp Science & Med',
    city: 'Pune',
    examFocus: 'NEET + JEE',
    studentsCount: '2,600 students · 4 branches',
    directorName: 'Prof. Sanjay Deshpande',
    directorRole: 'Founder, Sankalp Science & Med',
    initials: 'SD',
    avatarTone: 'emerald',
    headline: 'Unified 4 city branches on one NCERT mastery and faculty benchmark console',
    challenge:
      'Branch heads ran separate Excel templates, making it impossible for leadership to spot why Branch 3 lagged in Rotational Motion and Ionic Equilibrium.',
    outcome:
      'Cross-branch NCERT heatmaps exposed syllabus pacing variance immediately and standardized Monday HOD remedial workshops across all four centers.',
    metrics: [
      { label: 'Branches Unified', value: '4 cities' },
      { label: 'Borderline Converts', value: '68 students' },
      { label: 'NCERT Unit Coverage', value: '97 units' },
    ],
  },
];

export const PRICING_COMPARISON: PricingComparisonRow[] = [
  {
    category: 'Ingestion & Scanning',
    feature: '18s OMR CSV & Bubble Sheet Sync',
    foundation: true,
    growth: true,
    network: true,
  },
  {
    category: 'Ingestion & Scanning',
    feature: 'NTA-Pattern CBT Clickstream Telemetry',
    foundation: 'Basic logs',
    growth: true,
    network: true,
  },
  {
    category: 'AI Diagnostics',
    feature: 'AI All-India Rank & Cutoff Predictor',
    foundation: 'Batch averages',
    growth: 'Per-student bands',
    network: 'Cross-branch + Custom',
  },
  {
    category: 'AI Diagnostics',
    feature: 'Negative-Marking & Guess-Audit Engine',
    foundation: false,
    growth: true,
    network: true,
  },
  {
    category: 'AI Diagnostics',
    feature: 'Class XI & XII NCERT Chapter Heatmaps',
    foundation: true,
    growth: true,
    network: true,
  },
  {
    category: 'Parent & Faculty Ops',
    feature: 'Automated Bilingual WhatsApp Parent Briefs',
    foundation: false,
    growth: 'Up to 2,000/test',
    network: 'Unlimited + Custom Sender',
  },
  {
    category: 'Parent & Faculty Ops',
    feature: 'Monday Morning HOD Remedial Drill Packs',
    foundation: 'Weekly PDF',
    growth: 'Auto-generated per batch',
    network: 'Branch-wide + Custom PYQ Bank',
  },
  {
    category: 'Enterprise',
    feature: 'White-Labeled Student Portal & Dedicated API',
    foundation: false,
    growth: false,
    network: true,
  },
];

export const PRICING_FAQS: PricingFaq[] = [
  {
    id: 'omr-compat',
    question: 'Does Takshila IQ work with our existing OMR scanner hardware?',
    answer:
      'Yes. Takshila IQ ingests standard CSV, XLS, and DAT exports from Addmen, Verificare, SpeedExam, Remark, and custom local OMR scanning vendors with zero hardware replacement.',
  },
  {
    id: 'whatsapp-sender',
    question: 'Are WhatsApp parent scorecards sent from our own academy name?',
    answer:
      'On Growth Academy and Multi-City Network plans, scorecards carry your institute name, logo header, and verified WhatsApp Business template in English, Hindi, Telugu, Marathi, or Tamil.',
  },
  {
    id: 'onboarding-time',
    question: 'How fast can our coaching center go live before next Sunday’s test?',
    answer:
      'Most single-branch centers go live within 24 hours. Share your current batch roll-number list and one past Sunday OMR CSV, and our onboarding team configures your syllabus tags and dashboards.',
  },
  {
    id: 'data-security',
    question: 'Who owns our student records and question paper data?',
    answer:
      'Your institute retains 100% ownership of all student records, answer keys, and OMR logs. Data is isolated per academy tenant and never shared with competing coaching centers.',
  },
];
