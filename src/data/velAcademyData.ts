import aaravImg from '../assets/images/student-aarav.jpg';
import ananyaImg from '../assets/images/student-ananya.jpg';
import kabirImg from '../assets/images/student-kabir.jpg';
import meghnaImg from '../assets/images/student-meghna.jpg';
import type { PageRoute } from '../router';

export interface ProgrammeSummary {
  id: 'jee' | 'neet' | 'crash' | 'tuition';
  icon: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  route: PageRoute;
}

export const COACHING_PROGRAMMES: ProgrammeSummary[] = [
  {
    id: 'jee',
    icon: 'calculate',
    badge: 'Engineering',
    title: 'JEE Main & Advanced Coaching',
    description:
      'Strengthen your Physics, Chemistry and Mathematics skills through structured preparation, problem-solving practice and examination-oriented learning.',
    ctaLabel: 'Explore JEE Coaching',
    route: '/courses/jee-coaching',
  },
  {
    id: 'neet',
    icon: 'biotech',
    badge: 'Medical',
    title: 'NEET UG Coaching',
    description:
      'Take the next step towards your medical career with focused preparation in Physics, Chemistry and Biology.',
    ctaLabel: 'Explore NEET Coaching',
    route: '/courses/neet-coaching',
  },
  {
    id: 'crash',
    icon: 'bolt',
    badge: 'Intensive',
    title: 'JEE & NEET Crash Courses',
    description:
      'Make every day of your preparation count with intensive revision, important concepts, practice questions and mock examinations.',
    ctaLabel: 'Explore Crash Courses',
    route: '/courses/jee-crash-course',
  },
  {
    id: 'tuition',
    icon: 'menu_book',
    badge: 'Foundation',
    title: 'Academic Tuition Programmes',
    description:
      'Build strong academic fundamentals, improve subject understanding and prepare confidently for school and board examinations.',
    ctaLabel: 'Explore Academic Tuitions',
    route: '/courses/academic-tuitions',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    icon: 'workspace_premium',
    title: '25+ Years of Teaching Excellence',
    description: 'A longstanding commitment to quality education and student development.',
  },
  {
    icon: 'lightbulb',
    title: 'Concept-Oriented Teaching',
    description: 'Understand the fundamentals rather than simply memorising answers.',
  },
  {
    icon: 'school',
    title: 'Experienced Academic Guidance',
    description: 'Learn with a structured and student-focused approach.',
  },
  {
    icon: 'target',
    title: 'Competitive Exam Preparation',
    description: 'Focused learning aligned with JEE and NEET requirements.',
  },
  {
    icon: 'fact_check',
    title: 'Regular Assessments',
    description: 'Identify strengths and areas requiring improvement.',
  },
  {
    icon: 'forum',
    title: 'Doubt Clarification',
    description: 'Strengthen understanding and overcome difficult concepts.',
  },
  {
    icon: 'view_timeline',
    title: 'Structured Learning',
    description: 'Follow a systematic approach to syllabus completion and revision.',
  },
  {
    icon: 'diversity_3',
    title: 'Student-Centric Environment',
    description: 'Develop confidence, discipline and independent learning skills.',
  },
];

export const TEACHING_METHODOLOGY_STEPS = [
  {
    step: '01',
    icon: 'menu_book',
    title: 'Learn',
    description: 'Build a strong understanding of fundamental concepts.',
  },
  {
    step: '02',
    icon: 'edit_note',
    title: 'Practice',
    description: 'Apply knowledge through problems, exercises and examination-oriented questions.',
  },
  {
    step: '03',
    icon: 'assignment_turned_in',
    title: 'Assess',
    description: 'Evaluate subject knowledge through periodic assessments.',
  },
  {
    step: '04',
    icon: 'query_stats',
    title: 'Analyse',
    description: 'Identify learning gaps and areas requiring additional attention.',
  },
  {
    step: '05',
    icon: 'trending_up',
    title: 'Improve',
    description: 'Strengthen weak areas through revision and academic guidance.',
  },
  {
    step: '06',
    icon: 'emoji_events',
    title: 'Achieve',
    description: 'Approach examinations with greater confidence and preparation.',
  },
];

export const CORE_VALUES = [
  {
    icon: 'workspace_premium',
    title: 'Excellence',
    description: 'Striving for quality in every aspect of education.',
  },
  {
    icon: 'verified_user',
    title: 'Integrity',
    description: 'Building trust through responsible educational practices.',
  },
  {
    icon: 'emoji_events',
    title: 'Student Success',
    description: 'Placing student development at the heart of everything we do.',
  },
  {
    icon: 'auto_stories',
    title: 'Continuous Learning',
    description: 'Encouraging curiosity and lifelong academic growth.',
  },
  {
    icon: 'schedule',
    title: 'Discipline',
    description: 'Developing consistency, focus and dedication.',
  },
  {
    icon: 'psychology',
    title: 'Innovation',
    description: 'Adapting teaching approaches to evolving educational needs.',
  },
];

export const MISSION_POINTS = [
  'Deliver quality education through effective and concept-based teaching.',
  'Make competitive examination preparation structured and accessible.',
  'Build strong academic foundations among students.',
  'Encourage critical thinking, discipline and problem-solving abilities.',
  'Provide meaningful academic guidance to students throughout their learning journey.',
];

export const JEE_PROGRAMME = {
  eyebrow: 'JEE MAIN & ADVANCED COACHING',
  heading: 'Turn Your Engineering Dreams into Achievable Goals',
  intro: [
    "Prepare for one of India's most competitive engineering entrance examinations with Vel Academy's structured JEE coaching programme.",
    'Our programme focuses on strengthening conceptual knowledge, developing analytical thinking and improving problem-solving abilities across Physics, Chemistry and Mathematics.',
    'With over 25 years of teaching excellence, Vel Academy is committed to helping engineering aspirants approach their examinations with confidence.',
  ],
  subjects: [
    {
      subject: 'Physics',
      focus: 'Conceptual understanding, numerical problems and practical applications',
    },
    {
      subject: 'Chemistry',
      focus: 'Physical, Organic and Inorganic Chemistry',
    },
    {
      subject: 'Mathematics',
      focus: 'Algebra, Calculus, Coordinate Geometry, Trigonometry and problem-solving',
    },
  ],
  highlights: [
    'JEE Main and Advanced-oriented preparation.',
    'Structured syllabus coverage.',
    'Conceptual learning and advanced problem-solving.',
    'Chapter-wise practice and revision.',
    "Previous years' question paper practice.",
    'Mock examinations and performance evaluation.',
    'Examination time-management strategies.',
    'Academic guidance and doubt clarification.',
  ],
  audience:
    'Students pursuing Class 11 or Class 12, engineering aspirants, students preparing for JEE Main or Advanced, and students looking to strengthen their PCM fundamentals.',
  closingHeading: 'Your engineering journey starts here',
  closingBody:
    'Take the first step towards pursuing your engineering aspirations with focused preparation and academic guidance.',
  ctaLabel: 'Enquire About JEE Coaching',
};

export const NEET_PROGRAMME = {
  eyebrow: 'NEET UG COACHING',
  heading: 'Your Dream of Becoming a Doctor Starts Here',
  intro: [
    'A successful medical career begins with a strong academic foundation and focused preparation.',
    "Vel Academy's NEET coaching programme is designed to help medical aspirants strengthen their understanding of Physics, Chemistry and Biology while developing examination confidence and accuracy.",
    'Our teaching approach emphasises conceptual clarity, consistent revision and examination-oriented practice.',
  ],
  subjects: [
    {
      subject: 'Physics',
      focus: 'Fundamentals, numerical problems and applications',
    },
    {
      subject: 'Chemistry',
      focus: 'Physical, Organic and Inorganic Chemistry',
    },
    {
      subject: 'Botany',
      focus: 'Plant biology, genetics and related concepts',
    },
    {
      subject: 'Zoology',
      focus: 'Human physiology, animal biology and related concepts',
    },
  ],
  highlights: [
    'NEET-oriented syllabus preparation.',
    'NCERT-aligned conceptual learning.',
    'Important chapter revision.',
    'Multiple-choice question practice.',
    "Previous years' question analysis.",
    'Mock examinations.',
    'Accuracy and time-management development.',
    'Doubt clarification and academic guidance.',
  ],
  audience:
    'Class 11 and 12 medical aspirants, NEET repeaters, students preparing for medical entrance examinations and students seeking focused preparation in Physics, Chemistry and Biology.',
  closingHeading: 'Prepare today for the medical career you dream of',
  closingBody:
    'At Vel Academy, we believe that consistent preparation, determination and the right guidance can help students move closer to their goals.',
  ctaLabel: 'Enquire About NEET Coaching',
};

export const CRASH_COURSES = {
  eyebrow: 'INTENSIVE JEE & NEET CRASH COURSES',
  heading: 'Less Time. Focused Preparation. Greater Confidence.',
  intro:
    "Make the most of your examination preparation with Vel Academy's intensive JEE and NEET crash courses. Designed for students approaching competitive examinations, our crash course programmes focus on important concepts, strategic revision, question-solving techniques and examination readiness.",
  tracks: [
    {
      id: 'jee-crash',
      title: 'JEE Crash Course',
      badge: 'Engineering Sprint',
      items: [
        'PCM revision',
        'Important formulae',
        'Numerical practice',
        'Previous year questions',
        'Mock examinations',
        'Problem-solving strategies',
      ],
    },
    {
      id: 'neet-crash',
      title: 'NEET Crash Course',
      badge: 'Medical Sprint',
      items: [
        'PCB revision',
        'NCERT-focused concepts',
        'Biology revision',
        'MCQ practice',
        'Mock examinations',
        'Accuracy improvement',
      ],
    },
  ],
  effectiveness:
    'Our intensive learning approach helps students consolidate their existing knowledge, identify areas requiring improvement and optimise their remaining preparation time. The programmes focus on systematic revision, frequently tested concepts, examination-oriented questions and effective time utilisation.',
  phases: [
    { phase: 'Phase 1', focus: 'Fundamental concepts and syllabus revision' },
    { phase: 'Phase 2', focus: 'Important topics and chapter-wise practice' },
    { phase: 'Phase 3', focus: 'Previous year questions and problem-solving' },
    { phase: 'Phase 4', focus: 'Mock examinations and performance analysis' },
    { phase: 'Phase 5', focus: 'Final revision and examination strategies' },
  ],
  closingHeading: 'Make your final preparation count',
  closingBody:
    "Don't let limited preparation time hold you back. Strengthen your examination readiness with structured revision and focused academic support.",
  ctaLabel: 'Register Your Interest for Crash Courses',
};

export const ACADEMIC_TUITIONS = {
  eyebrow: 'ACADEMIC TUITION FOR EXCELLENCE IN LEARNING',
  heading: 'Strong Foundations. Better Understanding. Brighter Futures.',
  intro: [
    'Academic success begins with a clear understanding of fundamental concepts.',
    'For over 25 years, Vel Academy has been committed to supporting students in their academic journey through quality teaching and focused learning.',
    'Our academic tuition programmes aim to help students understand their subjects better, overcome learning difficulties and prepare confidently for school examinations.',
  ],
  focusAreas: [
    {
      icon: 'school',
      programme: 'School Academic Tuition',
      objective: 'Strengthen fundamental subject knowledge',
    },
    {
      icon: 'menu_book',
      programme: 'Higher Secondary Tuition',
      objective: 'Develop advanced conceptual understanding',
    },
    {
      icon: 'assignment',
      programme: 'Board Examination Preparation',
      objective: 'Improve examination readiness',
    },
    {
      icon: 'hub',
      programme: 'Foundation Coaching',
      objective: 'Build a foundation for competitive examinations',
    },
  ],
  subjectsNote: 'Mathematics, Physics, Chemistry, Biology and other subjects based on available batches.',
  benefits: [
    'Conceptual clarity',
    'Regular practice',
    'Improved academic confidence',
    'Structured revision',
    'Examination preparation',
    'Effective study habits',
  ],
  ctaLabel: 'Find the Right Tuition Programme',
};

export interface TestimonialEntry {
  programme: string;
  year: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export const TESTIMONIAL_SLOTS: TestimonialEntry[] = [
  {
    programme: 'JEE Main & Advanced Coaching',
    year: '2026 Engineering Batch',
    quote:
      'Breaking Mechanics and Organic Chemistry into core visual principles changed how I approached timed problem sets. Weekly paper analysis helped me stay calm in the final exam hall.',
    author: 'Aarav Subramanian',
    role: 'JEE Aspirant · Anna Nagar',
    avatar: aaravImg,
  },
  {
    programme: 'NEET UG Coaching',
    year: '2026 Medical Batch',
    quote:
      'Every Biology and Chemistry concept was mapped back line-by-line to NCERT, paired with patient evening doubt sessions that cleared Physics numericals without hesitation.',
    author: 'Ananya Sundaram',
    role: 'NEET Aspirant · Chennai',
    avatar: ananyaImg,
  },
  {
    programme: 'JEE & NEET Intensive Crash Course',
    year: '2026 Fast-Track Batch',
    quote:
      'The 5-phase revision schedule organised everything in my final ninety days. Full-length mock reviews highlighted the exact formulas I needed to sharpen before exam day.',
    author: 'Kabir Narayanan',
    role: 'Crash Course Student',
    avatar: kabirImg,
  },
  {
    programme: 'Academic Tuition Programmes',
    year: 'Class 12 Parent Feedback',
    quote:
      'Vel Academy gave my daughter both disciplined weekly testing and encouraging classroom mentorship. Her confidence in Mathematics and board exam writing improved noticeably.',
    author: 'Meghna Rajesh',
    role: 'Higher Secondary Scholar',
    avatar: meghnaImg,
  },
  {
    programme: 'JEE Main Foundation',
    year: 'Class 11 Batch',
    quote:
      'Starting early in Class 11 removed exam fear completely. Teachers patiently revisit foundational topics until every student follows cleanly.',
    author: 'Siddharth Krishnan',
    role: 'JEE Aspirant · Kilpauk',
    avatar: aaravImg,
  },
  {
    programme: 'NEET Repeater Batch',
    year: 'Medical Parent Feedback',
    quote:
      'Regular fortnightly parent feedback meetings and structured OMR review sheets kept our son motivated right through his second attempt.',
    author: 'Lakshmi Venkatachalam',
    role: 'Parent · Mogappair',
    avatar: ananyaImg,
  },
];

export const ADMISSION_PROCESS_STEPS = [
  {
    step: '01',
    icon: 'edit_document',
    title: 'Submit Your Enquiry',
    description: 'Complete the admission enquiry form.',
  },
  {
    step: '02',
    icon: 'support_agent',
    title: 'Academic Counselling',
    description: 'Discuss your educational goals and preparation requirements.',
  },
  {
    step: '03',
    icon: 'auto_awesome_mosaic',
    title: 'Choose Your Programme',
    description: 'Identify a suitable course and available batch.',
  },
  {
    step: '04',
    icon: 'how_to_reg',
    title: 'Complete Your Registration',
    description: 'Complete the applicable admission formalities.',
  },
  {
    step: '05',
    icon: 'rocket_launch',
    title: 'Begin Learning',
    description: 'Start your academic journey with Vel Academy.',
  },
];

export const VEL_FAQS = [
  {
    id: 'faq-what-is',
    question: 'What is Vel Academy?',
    answer:
      'Vel Academy is an educational academy with over 25 years of teaching excellence, focusing on academic tuition and competitive entrance examination preparation, including JEE and NEET.',
  },
  {
    id: 'faq-jee',
    question: 'Does Vel Academy provide JEE coaching?',
    answer:
      'Yes. Vel Academy focuses on JEE preparation through structured learning in Physics, Chemistry and Mathematics.',
  },
  {
    id: 'faq-neet',
    question: 'Does Vel Academy offer NEET coaching?',
    answer:
      'Yes. Vel Academy offers focused medical entrance examination preparation in Physics, Chemistry and Biology.',
  },
  {
    id: 'faq-crash',
    question: 'Are crash courses available for JEE and NEET?',
    answer:
      'Vel Academy focuses on intensive crash course programmes designed to support revision and competitive examination preparation. Contact the admissions team for upcoming batches.',
  },
  {
    id: 'faq-when',
    question: 'When should students start preparing for JEE or NEET?',
    answer:
      'Students can begin focused preparation during Class 11, while earlier foundation-level learning can help develop strong academic fundamentals.',
  },
  {
    id: 'faq-class12-crash',
    question: 'Can Class 12 students join crash courses?',
    answer:
      'Class 12 students and eligible students who have completed their higher secondary education may enquire about suitable crash course programmes.',
  },
  {
    id: 'faq-tuition',
    question: 'Does Vel Academy provide regular academic tuition?',
    answer:
      'Vel Academy has a longstanding foundation in academic tuition. Contact the academy to confirm available subjects, classes and batches.',
  },
  {
    id: 'faq-fees',
    question: 'What are the course fees?',
    answer:
      'Course fees depend on the selected programme, duration and batch. Contact our admissions team for detailed fee information.',
  },
  {
    id: 'faq-apply',
    question: 'How can I apply for admission?',
    answer:
      'Submit an enquiry through the website or contact Vel Academy directly to learn about admission procedures and available programmes.',
  },
];

export const VEL_CONTACT_DETAILS = [
  { icon: 'school', label: 'Academy Name', value: 'Vel Academy' },
  { icon: 'call', label: 'Phone Number', value: '+91 44 2628 0190' },
  { icon: 'chat', label: 'WhatsApp Desk', value: '+91 98400 00190' },
  { icon: 'mail', label: 'Email Address', value: 'admissions@velacademy.edu.in' },
  { icon: 'location_on', label: 'Campus Address', value: '2nd Avenue, Anna Nagar East, Chennai' },
  { icon: 'schedule', label: 'Counselling Hours', value: 'Mon – Sat · 7:30 AM – 8:00 PM' },
];

export const UPCOMING_BATCHES = [
  {
    id: 'batch-jee',
    badge: 'Engineering Track',
    dateTag: 'JUN 12 · MORNING & EVENING',
    title: 'JEE Main & Advanced Coaching Batches',
    audience: 'Class 11, Class 12 & Dropper Aspirants',
    subjects: 'Physics · Chemistry · Mathematics',
    scheduleStatus: 'Weekday & weekend concept batches now open for counselling',
    route: '/courses/jee-coaching' as const,
  },
  {
    id: 'batch-neet',
    badge: 'Medical Track',
    dateTag: 'JUN 15 · SMALL BATCH SIZE',
    title: 'NEET UG Medical Coaching Batches',
    audience: 'Class 11, Class 12 & Repeater Aspirants',
    subjects: 'Physics · Chemistry · Botany & Zoology',
    scheduleStatus: 'NCERT line-by-line foundation + weekly OMR mock assessments',
    route: '/courses/neet-coaching' as const,
  },
  {
    id: 'batch-crash',
    badge: '2027 Sprint',
    dateTag: 'JAN & MAR INTAKE',
    title: 'JEE & NEET 2027 Intensive Crash Courses',
    audience: 'Students Approaching Entrance Examinations',
    subjects: '5-Phase Revision · PYQs · Mock Exams',
    scheduleStatus: 'Daily high-yield topic drills & timed mock evaluations',
    route: '/courses/jee-crash-course' as const,
  },
  {
    id: 'batch-tuition',
    badge: 'Foundation',
    dateTag: 'JUN 05 · BOARD FOCUS',
    title: 'School & Higher Secondary Academic Tuitions',
    audience: 'Class 8 to 12 School & Board Students',
    subjects: 'Maths · Physics · Chemistry · Biology',
    scheduleStatus: 'Dedicated morning & after-school concept mastery batches',
    route: '/courses/academic-tuitions' as const,
  },
];

