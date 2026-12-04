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

export const CORE_MODULES: CoreModule[] = [
  {
    id: 'air-predictor',
    title: 'AIR Predictor',
    icon: 'emoji_events',
    bgClass: 'bg-royal-light',
    iconColorClass: 'text-royal-vivid',
    summary: 'Calibrates every batch score against 4.2M+ historical NTA rank distributions with 94.2% band accuracy.',
    linkedKpiIndex: 0,
    metricHighlight: 'Top-1K & cutoff band tracking',
  },
  {
    id: 'omr-vision',
    title: 'OMR Vision',
    icon: 'document_scanner',
    bgClass: 'bg-amber-badge/50',
    iconColorClass: 'text-royal-gold',
    summary: 'Ingests high-speed scanner CSVs and bubble sheets in 18 seconds with zero manual roll-number cleanup.',
    linkedKpiIndex: 0,
    metricHighlight: '18 sec full-center sync',
  },
  {
    id: 'ncert-graph',
    title: 'NCERT Graph',
    icon: 'menu_book',
    bgClass: 'bg-emerald-50',
    iconColorClass: 'text-emerald-pos',
    summary: 'Maps every MCQ and integer response back to exact Class XI & XII NCERT line-item concepts.',
    linkedKpiIndex: 2,
    metricHighlight: '97 syllabus units mapped',
  },
  {
    id: 'negative-drag',
    title: 'Negative Drag',
    icon: 'trending_down',
    bgClass: 'bg-rose-50',
    iconColorClass: 'text-rose-700',
    summary: 'Separates blind last-20-minute guessing from genuine conceptual misconceptions per student.',
    linkedKpiIndex: 1,
    metricHighlight: 'Recovers up to +24.5 marks',
  },
  {
    id: 'cbt-telemetry',
    title: 'CBT Telemetry',
    icon: 'computer',
    bgClass: 'bg-indigo-50',
    iconColorClass: 'text-royal-primary',
    summary: 'Captures question-level time spent, option-switching hesitation, and section order fatigue.',
    linkedKpiIndex: 1,
    metricHighlight: 'Per-question time profiling',
  },
  {
    id: 'batch-cutoffs',
    title: 'Batch Cutoffs',
    icon: 'bar_chart',
    bgClass: 'bg-sky-50',
    iconColorClass: 'text-sky-700',
    summary: 'Tracks borderline students within 15 marks of AIIMS, GMC, or NIT/IIT core branch thresholds.',
    linkedKpiIndex: 2,
    metricHighlight: 'Automated reshuffle alerts',
  },
  {
    id: 'parent-sla',
    title: 'Parent SLA',
    icon: 'mark_chat_read',
    bgClass: 'bg-teal-50',
    iconColorClass: 'text-teal-700',
    summary: 'Dispatches bilingual English/Hindi/regional WhatsApp progress briefs minutes after Sunday test scans.',
    linkedKpiIndex: 3,
    metricHighlight: '98.4% parent read rate',
  },
  {
    id: 'hod-drills',
    title: 'HOD Drills',
    icon: 'assignment',
    bgClass: 'bg-violet-50',
    iconColorClass: 'text-violet-700',
    summary: 'Generates Monday morning remedial question packs tailored to the weakest 3 chapters per batch.',
    linkedKpiIndex: 2,
    metricHighlight: '1-click Monday remedial PDFs',
  },
];

export const COHORT_DATA: Record<CohortId, CohortDataset> = {
  neet: {
    id: 'neet',
    tag: 'NEET UG',
    batchName: 'Sankalp Batch A1',
    testName: 'Grand Test 14 (Full Syllabus OMR)',
    cards: [
      {
        id: 0,
        eyebrow: 'AIR Forecast',
        title: 'Top-1,000 AIR Predictor',
        val: '142',
        sub: 'Projected 650+ scorers across the last 6 OMR Grand Tests.',
        badge: '+18.4%',
        footerLabel: 'Sankalp Batch A1',
        readout:
          '142 students in Sankalp Batch A1 are tracking for Top-1,000 AIR, with 68 borderline students within 15 marks of cutoff.',
        sparkline: {
          areaPath: 'M 0 42 L 40 36 L 80 30 L 120 34 L 160 18 L 210 6 L 210 48 L 0 48 Z',
          linePath: 'M 0 42 L 40 36 L 80 30 L 120 34 L 160 18 L 210 6',
          endX: 210,
          endY: 6,
        },
      },
      {
        id: 1,
        eyebrow: 'Negative Drag',
        title: 'Negative-Marking Audit',
        val: '-24.5',
        sub: 'Isolates impulsive guesses from conceptual gaps per student.',
        badge: '64% Organic Chem',
        footerLabel: '64% Organic Chem',
        readout:
          'Impulsive guessing in Aldol & Cannizzaro and final-25-minute Physics bubbles accounts for -24.5 marks per student.',
        dragBars: [
          { label: 'Organic Chem', value: '-11.2', widthPct: 72, tone: 'gold' },
          { label: 'Electrodynamics', value: '-8.4', widthPct: 54, tone: 'primary' },
        ],
      },
      {
        id: 2,
        eyebrow: 'NCERT Mastery',
        title: 'NCERT Chapter Heatmap',
        val: '78.6%',
        sub: 'Maps every OMR question back to Class XI & XII NCERT units.',
        badge: '14 Flagged',
        footerLabel: '97 Syllabus Units',
        readout:
          '90% mastery in Human Physiology; 14 NCERT units including Rotational Motion are queued for Monday drills.',
        subjectTiles: [
          { score: '90%', subject: 'BIO', tone: 'primary' },
          { score: '84%', subject: 'CHEM', tone: 'gold' },
          { score: '79%', subject: 'PHY', tone: 'emerald' },
        ],
      },
      {
        id: 3,
        eyebrow: 'Parent Briefing SLA',
        title: 'WhatsApp Parent Briefs',
        val: '98.4%',
        sub: 'Bilingual rank & attendance reports sent post-OMR scan.',
        badge: '18 sec',
        footerLabel: 'Read Rate',
        readout: '480 bilingual WhatsApp parent scorecards dispatched in 18 seconds with 98.4% read rate.',
        dispatchSummary: '480 Scorecards Dispatched',
      },
    ],
    students: [
      {
        rollNo: 'NK-1042',
        name: 'Aarav Deshmukh',
        batch: 'Sankalp A1',
        rawScore: 676,
        maxScore: 720,
        negativeLoss: -6,
        predictedAir: 'AIR 410 - 520',
        riskFlag: 'Top Ranker',
        weakUnit: 'Ray Optics',
      },
      {
        rollNo: 'NK-1089',
        name: 'Ananya Iyer',
        batch: 'Sankalp A1',
        rawScore: 638,
        maxScore: 720,
        negativeLoss: -24,
        predictedAir: 'AIR 3,800 - 4,250',
        riskFlag: 'Guess Alert',
        weakUnit: 'Aldol & Cannizzaro',
      },
      {
        rollNo: 'NK-1114',
        name: 'Rohan Sharma',
        batch: 'Sankalp A1',
        rawScore: 612,
        maxScore: 720,
        negativeLoss: -19,
        predictedAir: 'AIR 11,400 - 12,800',
        riskFlag: 'Borderline',
        weakUnit: 'Rotational Motion',
      },
      {
        rollNo: 'NK-1158',
        name: 'Sneha Nair',
        batch: 'Sankalp A1',
        rawScore: 658,
        maxScore: 720,
        negativeLoss: -9,
        predictedAir: 'AIR 1,280 - 1,540',
        riskFlag: 'Top Ranker',
        weakUnit: 'Ionic Equilibrium',
      },
    ],
    chapters: [
      { subject: 'Biology', chapter: 'Human Physiology', classLevel: 'XI', accuracy: 91.4, avgNegMarks: -2.1, status: 'Mastered' },
      { subject: 'Biology', chapter: 'Molecular Basis of Inheritance', classLevel: 'XII', accuracy: 86.8, avgNegMarks: -3.4, status: 'Mastered' },
      { subject: 'Chemistry', chapter: 'Aldehydes, Ketones & Carboxylic Acids', classLevel: 'XII', accuracy: 61.2, avgNegMarks: -11.2, status: 'HOD Drill' },
      { subject: 'Physics', chapter: 'System of Particles & Rotational Motion', classLevel: 'XI', accuracy: 58.4, avgNegMarks: -9.8, status: 'HOD Drill' },
      { subject: 'Physics', chapter: 'Current Electricity', classLevel: 'XII', accuracy: 79.1, avgNegMarks: -4.6, status: 'Watch' },
    ],
    whatsappSample: {
      parentName: 'Shri Rajesh Iyer',
      studentName: 'Ananya Iyer (Sankalp A1)',
      language: 'English + Hindi',
      dispatchedAt: 'Sunday 2:14 PM (18s post-scan)',
      message:
        'Namaste Rajesh ji. Ananya scored 638/720 in NEET Grand Test 14 (Predicted AIR: 3,800-4,250). Biology is strong (342/360), while 24 marks were lost to negative marking in Organic Chemistry. Monday remedial drill assigned.',
    },
  },
  'jee-main': {
    id: 'jee-main',
    tag: 'JEE Main',
    batchName: 'Arjuna M1',
    testName: 'NTA CBT Mock 09 (Shift-1 Pattern)',
    cards: [
      {
        id: 0,
        eyebrow: 'AIR Forecast',
        title: 'Top-1,000 AIR Predictor',
        val: '99.2%ile',
        sub: 'Normalized NTA-pattern CBT percentile forecast.',
        badge: '+1.4%ile',
        footerLabel: 'Arjuna M1',
        readout: '94 students in Arjuna M1 are tracking above 99.0 percentile across NTA-pattern CBT mocks.',
        sparkline: {
          areaPath: 'M 0 38 L 40 34 L 80 26 L 120 28 L 160 16 L 210 8 L 210 48 L 0 48 Z',
          linePath: 'M 0 38 L 40 34 L 80 26 L 120 28 L 160 16 L 210 8',
          endX: 210,
          endY: 8,
        },
      },
      {
        id: 1,
        eyebrow: 'Negative Drag',
        title: 'Negative-Marking Audit',
        val: '-18.0',
        sub: 'Integer-type vs MCQ accuracy gap across 320 students.',
        badge: '58% Coord Geom',
        footerLabel: '58% Coord Geom',
        readout: 'Conic Sections drives the highest negative-marking drag across timed CBT sectionals.',
        dragBars: [
          { label: 'Conic Sections', value: '-9.6', widthPct: 68, tone: 'gold' },
          { label: 'Thermodynamics', value: '-6.2', widthPct: 48, tone: 'primary' },
        ],
      },
      {
        id: 2,
        eyebrow: 'NCERT Mastery',
        title: 'NCERT Chapter Heatmap',
        val: '81.2%',
        sub: 'Speed-adjusted accuracy across 82 JEE syllabus units.',
        badge: '9 Flagged',
        footerLabel: '82 Syllabus Units',
        readout: 'Vectors & 3D sits at 89.7% accuracy; Thermodynamics is flagged for a 1-hour Physics HOD workshop.',
        subjectTiles: [
          { score: '86%', subject: 'CHEM', tone: 'primary' },
          { score: '81%', subject: 'PHY', tone: 'gold' },
          { score: '76%', subject: 'MATH', tone: 'emerald' },
        ],
      },
      {
        id: 3,
        eyebrow: 'Parent Briefing SLA',
        title: 'WhatsApp Parent Briefs',
        val: '97.9%',
        sub: 'Instant CBT rank cards & time-per-subject telemetry.',
        badge: '14 sec',
        footerLabel: 'Read Rate',
        readout: '320 parent scorecards delivered in 14 seconds, highlighting speed vs syllabus gaps.',
        dispatchSummary: '320 Scorecards Dispatched',
      },
    ],
    students: [
      {
        rollNo: 'JM-2011',
        name: 'Kabir Malhotra',
        batch: 'Arjuna M1',
        rawScore: 254,
        maxScore: 300,
        negativeLoss: -8,
        predictedAir: '99.68 %ile',
        riskFlag: 'Top Ranker',
        weakUnit: 'Hyperbola Tangents',
      },
      {
        rollNo: 'JM-2045',
        name: 'Tanvi Joshi',
        batch: 'Arjuna M1',
        rawScore: 212,
        maxScore: 300,
        negativeLoss: -21,
        predictedAir: '98.85 %ile',
        riskFlag: 'Guess Alert',
        weakUnit: 'Thermodynamics',
      },
      {
        rollNo: 'JM-2093',
        name: 'Siddharth Rao',
        batch: 'Arjuna M1',
        rawScore: 186,
        maxScore: 300,
        negativeLoss: -16,
        predictedAir: '97.40 %ile',
        riskFlag: 'Borderline',
        weakUnit: 'Complex Numbers',
      },
      {
        rollNo: 'JM-2120',
        name: 'Ishita Banerjee',
        batch: 'Arjuna M1',
        rawScore: 238,
        maxScore: 300,
        negativeLoss: -7,
        predictedAir: '99.41 %ile',
        riskFlag: 'Top Ranker',
        weakUnit: 'Electrochemistry',
      },
    ],
    chapters: [
      { subject: 'Mathematics', chapter: 'Vectors & 3D Geometry', classLevel: 'XII', accuracy: 89.7, avgNegMarks: -2.4, status: 'Mastered' },
      { subject: 'Mathematics', chapter: 'Conic Sections', classLevel: 'XI', accuracy: 56.8, avgNegMarks: -9.6, status: 'HOD Drill' },
      { subject: 'Physics', chapter: 'Thermodynamics & KTG', classLevel: 'XI', accuracy: 62.5, avgNegMarks: -6.2, status: 'HOD Drill' },
      { subject: 'Chemistry', chapter: 'Coordination Compounds', classLevel: 'XII', accuracy: 85.4, avgNegMarks: -2.8, status: 'Mastered' },
      { subject: 'Physics', chapter: 'Electrostatics', classLevel: 'XII', accuracy: 77.3, avgNegMarks: -4.1, status: 'Watch' },
    ],
    whatsappSample: {
      parentName: 'Smt. Kavita Joshi',
      studentName: 'Tanvi Joshi (Arjuna M1)',
      language: 'English',
      dispatchedAt: 'Sunday 1:05 PM (14s post-CBT)',
      message:
        'Hello Kavita ji. Tanvi scored 212/300 in JEE Main CBT Mock 09 (Forecast: 98.85 %ile). Chemistry accuracy is 91%, while 21 marks were lost to negative MCQ attempts in Math & Physics.',
    },
  },
  'jee-adv': {
    id: 'jee-adv',
    tag: 'JEE Advanced',
    batchName: 'Chanakya X',
    testName: 'Paper 1 + Paper 2 Synthesis Mock 06',
    cards: [
      {
        id: 0,
        eyebrow: 'AIR Forecast',
        title: 'Top-1,000 AIR Predictor',
        val: '48',
        sub: 'Students tracking for IIT Top-7 core branch cutoffs.',
        badge: '+9 Rankers',
        footerLabel: 'Chanakya X',
        readout: '48 rankers in Chanakya X are tracking for Top-2,500 AIR across Paper 1 & Paper 2.',
        sparkline: {
          areaPath: 'M 0 40 L 40 32 L 80 35 L 120 22 L 160 15 L 210 9 L 210 48 L 0 48 Z',
          linePath: 'M 0 40 L 40 32 L 80 35 L 120 22 L 160 15 L 210 9',
          endX: 210,
          endY: 9,
        },
      },
      {
        id: 1,
        eyebrow: 'Negative Drag',
        title: 'Negative-Marking Audit',
        val: '-29.0',
        sub: 'Multi-correct (+4/-2) partial-marking penalty audit.',
        badge: '71% Electrochem',
        footerLabel: '71% Electrochem',
        readout: 'Partial-marking discipline on multi-correct questions can recover +21.0 marks per student.',
        dragBars: [
          { label: 'Multi-Correct +4/-2', value: '-16.5', widthPct: 78, tone: 'gold' },
          { label: 'Electrochemistry', value: '-9.4', widthPct: 58, tone: 'primary' },
        ],
      },
      {
        id: 2,
        eyebrow: 'NCERT Mastery',
        title: 'NCERT Chapter Heatmap',
        val: '74.5%',
        sub: 'Cross-chapter Physics & Calculus synthesis tracking.',
        badge: '11 Flagged',
        footerLabel: 'Cross-Chapter Units',
        readout: 'Definite Integration sits at 86.2% while Rigid Body + Torque synthesis is queued for 20 PYQ variants.',
        subjectTiles: [
          { score: '82%', subject: 'MATH', tone: 'primary' },
          { score: '74%', subject: 'CHEM', tone: 'gold' },
          { score: '68%', subject: 'PHY', tone: 'emerald' },
        ],
      },
      {
        id: 3,
        eyebrow: 'Parent Briefing SLA',
        title: 'WhatsApp Parent Briefs',
        val: '99.1%',
        sub: 'Paper 1 vs Paper 2 stamina reports for mentors & parents.',
        badge: '20 sec',
        footerLabel: 'Read Rate',
        readout: '180 mentor and parent briefs synced in 20 seconds, tracking afternoon Paper 2 stamina.',
        dispatchSummary: '180 Stamina Briefs Sent',
      },
    ],
    students: [
      {
        rollNo: 'JA-018',
        name: 'Pranav Kulkarni',
        batch: 'Chanakya X',
        rawScore: 248,
        maxScore: 360,
        negativeLoss: -12,
        predictedAir: 'AIR 620 - 780',
        riskFlag: 'Top Ranker',
        weakUnit: 'Rigid Body + Torque',
      },
      {
        rollNo: 'JA-034',
        name: 'Meghna Reddy',
        batch: 'Chanakya X',
        rawScore: 214,
        maxScore: 360,
        negativeLoss: -31,
        predictedAir: 'AIR 1,850 - 2,200',
        riskFlag: 'Guess Alert',
        weakUnit: 'Multi-correct Electrochem',
      },
      {
        rollNo: 'JA-051',
        name: 'Aditya Verma',
        batch: 'Chanakya X',
        rawScore: 179,
        maxScore: 360,
        negativeLoss: -26,
        predictedAir: 'AIR 4,100 - 4,700',
        riskFlag: 'Borderline',
        weakUnit: 'Paper 2 Afternoon Fatigue',
      },
      {
        rollNo: 'JA-077',
        name: 'Riya Chatterjee',
        batch: 'Chanakya X',
        rawScore: 236,
        maxScore: 360,
        negativeLoss: -14,
        predictedAir: 'AIR 940 - 1,120',
        riskFlag: 'Top Ranker',
        weakUnit: 'Matrix Match Magnetism',
      },
    ],
    chapters: [
      { subject: 'Mathematics', chapter: 'Definite Integration & Area', classLevel: 'XII', accuracy: 86.2, avgNegMarks: -3.2, status: 'Mastered' },
      { subject: 'Physics', chapter: 'Rigid Body + Torque Synthesis', classLevel: 'XI', accuracy: 54.1, avgNegMarks: -11.4, status: 'HOD Drill' },
      { subject: 'Chemistry', chapter: 'Electrochemistry Multi-Correct', classLevel: 'XII', accuracy: 59.8, avgNegMarks: -9.4, status: 'HOD Drill' },
      { subject: 'Mathematics', chapter: 'Differential Equations', classLevel: 'XII', accuracy: 80.5, avgNegMarks: -3.8, status: 'Mastered' },
      { subject: 'Physics', chapter: 'Electromagnetic Induction', classLevel: 'XII', accuracy: 71.9, avgNegMarks: -6.1, status: 'Watch' },
    ],
    whatsappSample: {
      parentName: 'Shri Vivek Reddy',
      studentName: 'Meghna Reddy (Chanakya X)',
      language: 'English',
      dispatchedAt: 'Sunday 6:10 PM (20s post-Paper 2)',
      message:
        'Dear Vivek ji, Meghna scored 214/360 across Paper 1 & 2 (Projected IIT AIR: 1,850-2,200). Paper 1 accuracy was 84%, while Paper 2 multi-correct (+4/-2) negative drag cost 31 marks.',
    },
  },
};

export const SAMPLE_OMR_CSV = `roll_no,student_name,batch,correct,wrong,unattempted,weak_chapter
NK-1201,Devansh Gupta,Sankalp A1,164,11,5,Aldol & Cannizzaro
NK-1202,Kavya Menon,Sankalp A1,158,18,4,Rotational Motion
NK-1203,Harshvardhan Joshi,Sankalp A2,146,24,10,Ionic Equilibrium
NK-1204,Nandini Krishnan,Sankalp A1,171,6,3,Ray Optics
NK-1205,Yashraj Patel,Sankalp A2,139,28,13,Electrodynamics`;
