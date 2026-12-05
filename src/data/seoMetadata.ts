import { BLOG_ARTICLES, findBlogArticle } from './blogData';

export interface BreadcrumbItem {
  label: string;
  path: string;
}

export interface RouteSeoInfo {
  canonicalPath: string;
  title: string;
  description: string;
  keywords: string;
  ogType: 'website' | 'article';
  noindex?: boolean;
  breadcrumbs: BreadcrumbItem[];
  courseSchema?: {
    name: string;
    description: string;
    educationalLevel: string;
  };
  articleSchema?: {
    headline: string;
    description: string;
    keywords: string;
    section: string;
  };
}

export const SITE_ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Vel Academy',
  description:
    'Vel Academy builds strong academic foundations with over 25 years of teaching excellence, focused on JEE Main & Advanced coaching, NEET UG coaching, intensive crash courses and academic tuition programmes in Chennai.',
  areaServed: 'Chennai, Tamil Nadu, India',
  knowsAbout: [
    'JEE Main and Advanced coaching',
    'NEET UG coaching',
    'JEE Crash Course 2027',
    'NEET Crash Course 2027',
    'Academic tuition programmes',
  ],
};

const STATIC_ROUTE_SEO: Record<string, RouteSeoInfo> = {
  '/': {
    canonicalPath: '/',
    title: 'Vel Academy – JEE, NEET & Tuition Coaching',
    description:
      'Vel Academy brings 25+ years of teaching excellence with focused JEE, NEET, crash courses and academic tuition programmes. Enquire today.',
    keywords:
      'Vel Academy, JEE coaching centre, NEET coaching centre, academic tuition centre, JEE and NEET coaching near me, tuition centre near me',
    ogType: 'website',
    breadcrumbs: [{ label: 'Home', path: '/' }],
  },
  '/about-us': {
    canonicalPath: '/about-us',
    title: 'About Vel Academy – 25+ Years of Teaching Excellence',
    description:
      "Discover Vel Academy's legacy of over 25 years in education, concept-based teaching and student-focused academic development.",
    keywords:
      'Vel Academy, about Vel Academy, 25+ years of teaching excellence, concept-based learning Chennai',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'About Us', path: '/about-us' },
    ],
  },
  '/courses': {
    canonicalPath: '/courses',
    title: 'Coaching Programmes – JEE, NEET, Crash Courses & Tuitions | Vel Academy',
    description:
      'Explore specialised JEE coaching, NEET UG coaching, JEE & NEET 2027 crash courses and academic tuition programmes at Vel Academy.',
    keywords:
      'JEE Main and Advanced coaching, NEET UG coaching, JEE and NEET coaching in Chennai, academic tuition centre in Chennai',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Courses', path: '/courses' },
    ],
  },
  '/courses/jee-coaching': {
    canonicalPath: '/courses/jee-coaching',
    title: 'JEE Main & Advanced Coaching – Vel Academy',
    description:
      "Prepare for JEE Main and Advanced with Vel Academy's focused Physics, Chemistry and Mathematics coaching. Explore upcoming batches.",
    keywords:
      'JEE coaching centre, JEE Main and Advanced coaching, engineering entrance exam coaching, JEE coaching centre in Chennai',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Courses', path: '/courses' },
      { label: 'JEE Main & Advanced Coaching', path: '/courses/jee-coaching' },
    ],
    courseSchema: {
      name: 'JEE Main & Advanced Coaching',
      description:
        'Focused Physics, Chemistry and Mathematics preparation for JEE Main and JEE Advanced examinations.',
      educationalLevel: 'Class 11, Class 12 and Engineering Aspirants',
    },
  },
  '/courses/neet-coaching': {
    canonicalPath: '/courses/neet-coaching',
    title: 'NEET UG Coaching – Vel Academy',
    description:
      'Prepare for NEET UG with structured Physics, Chemistry and Biology coaching at Vel Academy. Enquire about available programmes.',
    keywords:
      'NEET coaching centre, NEET UG coaching, medical entrance exam coaching, NEET coaching centre in Chennai',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Courses', path: '/courses' },
      { label: 'NEET UG Coaching', path: '/courses/neet-coaching' },
    ],
    courseSchema: {
      name: 'NEET UG Coaching',
      description:
        'NCERT-aligned Physics, Chemistry, Botany and Zoology coaching for medical entrance aspirants.',
      educationalLevel: 'Class 11, Class 12 and Medical Aspirants',
    },
  },
  '/courses/jee-crash-course': {
    canonicalPath: '/courses/jee-crash-course',
    title: 'JEE Crash Course 2027 – Vel Academy',
    description:
      "Strengthen your JEE preparation with intensive revision, problem-solving and mock examinations. Explore Vel Academy's crash courses.",
    keywords:
      'JEE crash course 2027, JEE crash course in Chennai, intensive PCM revision, JEE mock examinations',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Courses', path: '/courses' },
      { label: 'JEE Crash Course 2027', path: '/courses/jee-crash-course' },
    ],
    courseSchema: {
      name: 'JEE Crash Course 2027',
      description:
        'Intensive 5-phase revision in Physics, Chemistry and Mathematics with past paper practice and mock exams.',
      educationalLevel: 'Class 12 and JEE Aspirants',
    },
  },
  '/courses/neet-crash-course': {
    canonicalPath: '/courses/neet-crash-course',
    title: 'NEET Crash Course 2027 – Vel Academy',
    description:
      'Prepare for NEET 2027 with focused PCB revision, MCQ practice and examination-oriented learning at Vel Academy.',
    keywords:
      'NEET crash course 2027, NEET crash course in Chennai, NCERT PCB revision, NEET MCQ practice',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Courses', path: '/courses' },
      { label: 'NEET Crash Course 2027', path: '/courses/neet-crash-course' },
    ],
    courseSchema: {
      name: 'NEET Crash Course 2027',
      description:
        'Intensive 5-phase Physics, Chemistry and Biology revision with NCERT MCQ drills and mock examinations.',
      educationalLevel: 'Class 12 and NEET Aspirants',
    },
  },
  '/courses/academic-tuitions': {
    canonicalPath: '/courses/academic-tuitions',
    title: 'Academic Tuition & Board Exam Coaching – Vel Academy',
    description:
      "Build strong academic foundations with Vel Academy's subject-focused tuition and board examination preparation programmes.",
    keywords:
      'Academic tuition centre, academic tuition centre in Chennai, Physics Chemistry Maths tuition in Chennai, tuition centre near me',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Courses', path: '/courses' },
      { label: 'Academic Tuitions', path: '/courses/academic-tuitions' },
    ],
    courseSchema: {
      name: 'Academic Tuition & Board Exam Coaching',
      description:
        'School academic tuition, higher secondary classes, board exam preparation and foundation coaching.',
      educationalLevel: 'School & Higher Secondary Students',
    },
  },
  '/testimonials': {
    canonicalPath: '/testimonials',
    title: 'Student & Parent Testimonials – Vel Academy',
    description:
      'Read verified learning experiences shared by students and parents across JEE, NEET and academic tuition batches at Vel Academy.',
    keywords: 'Vel Academy reviews, student testimonials, parent feedback coaching Chennai',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Testimonials', path: '/testimonials' },
    ],
  },
  '/admissions': {
    canonicalPath: '/admissions',
    title: 'Admissions & Contact Vel Academy – Course Enquiry',
    description:
      'Explore JEE, NEET, crash courses and academic tuition admissions at Vel Academy. Contact our admissions office and submit your course enquiry today.',
    keywords:
      'Vel Academy admissions, contact Vel Academy, JEE NEET course enquiry, JEE and NEET coaching near me, Chennai admission enquiry',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Admissions & Contact', path: '/admissions' },
    ],
  },
  '/blog': {
    canonicalPath: '/blog',
    title: 'Vel Academy Learning Hub – JEE, NEET & Study Guides',
    description:
      'Expert insights, examination preparation strategies, academic resources and learning tips to help students stay informed and prepare confidently.',
    keywords:
      'Vel Academy Learning Hub, JEE 2027 preparation, NEET preparation, NEET study timetable, board and entrance exams',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Learning Hub', path: '/blog' },
    ],
  },
  '/faq': {
    canonicalPath: '/faq',
    title: 'Frequently Asked Questions – Vel Academy',
    description:
      'Answers to common parent and student questions on Vel Academy batches, JEE & NEET coaching, 2027 crash courses, tuitions and admissions.',
    keywords:
      'Vel Academy FAQ, JEE NEET coaching questions, crash course eligibility, course fees enquiry',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'FAQ', path: '/faq' },
    ],
  },
  '/privacy-policy': {
    canonicalPath: '/privacy-policy',
    title: 'Privacy Policy – Vel Academy',
    description:
      'Read how Vel Academy handles admission enquiries, student information and academic communication responsibly.',
    keywords: 'Vel Academy privacy policy, admission data protection',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },
  '/terms-and-conditions': {
    canonicalPath: '/terms-and-conditions',
    title: 'Terms & Conditions – Vel Academy',
    description:
      'Review general admission terms, academic guidelines and website usage terms for Vel Academy programmes.',
    keywords: 'Vel Academy terms and conditions, coaching institute guidelines',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
  },
  '/refund-policy': {
    canonicalPath: '/refund-policy',
    title: 'Fee & Refund Policy – Vel Academy',
    description:
      'Information regarding fee confirmation, batch adjustments and transparent refund guidelines at Vel Academy.',
    keywords: 'Vel Academy refund policy, coaching fee policy',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Refund Policy', path: '/refund-policy' },
    ],
  },
  '/resources': {
    canonicalPath: '/resources',
    title: 'Member Study Resources – Vel Academy',
    description: 'Sign in to access member study templates and examination resources at Vel Academy.',
    keywords: 'Vel Academy resources, member portal',
    ogType: 'website',
    noindex: true,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Resources', path: '/resources' },
    ],
  },
  '/modules': {
    canonicalPath: '/modules',
    title: 'Academic Diagnostic Modules – Vel Academy',
    description: 'Diagnostic academic modules for batch assessment review.',
    keywords: 'Vel Academy academic diagnostics',
    ogType: 'website',
    noindex: true,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Modules', path: '/modules' },
    ],
  },
  '/kpi-studio': {
    canonicalPath: '/kpi-studio',
    title: 'Performance Studio – Vel Academy',
    description: 'Interactive student assessment metrics and test review.',
    keywords: 'Vel Academy performance metrics',
    ogType: 'website',
    noindex: true,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Studio', path: '/kpi-studio' },
    ],
  },
  '/pricing': {
    canonicalPath: '/pricing',
    title: 'Programme Batch Plans – Vel Academy',
    description: 'Enquire about programme batch schedules and fee details at Vel Academy.',
    keywords: 'Vel Academy course batches',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Batches', path: '/pricing' },
    ],
  },
  '/console': {
    canonicalPath: '/console',
    title: 'Director & Portal Console – Vel Academy',
    description: 'Authenticated institute management workspace for Vel Academy.',
    keywords: 'Vel Academy portal',
    ogType: 'website',
    noindex: true,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Console', path: '/console' },
    ],
  },
  '/404': {
    canonicalPath: '/404',
    title: 'Page Not Found (404) – Vel Academy',
    description: 'The requested page could not be found. Browse Vel Academy programmes, Learning Hub articles or admissions.',
    keywords: 'Vel Academy',
    ogType: 'website',
    noindex: true,
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Page Not Found', path: '/404' },
    ],
  },
};

const ALIAS_MAP: Record<string, string> = {
  '/about': '/about-us',
  '/courses/jee': '/courses/jee-coaching',
  '/courses/jee-main': '/courses/jee-coaching',
  '/courses/jee-adv': '/courses/jee-coaching',
  '/courses/neet': '/courses/neet-coaching',
  '/crash-courses': '/courses/jee-crash-course',
  '/tuitions': '/courses/academic-tuitions',
  '/contact': '/admissions',
  '/contact-us': '/admissions',
};

export function resolveSeoInfo(rawPath: string): RouteSeoInfo {
  const clean = (rawPath.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/';
  const canonical = ALIAS_MAP[clean] ?? clean;

  if (canonical.startsWith('/blog/') && canonical.length > '/blog/'.length) {
    const slug = canonical.slice('/blog/'.length);
    const article = findBlogArticle(slug);
    if (article) {
      return {
        canonicalPath: `/blog/${article.slug}`,
        title: `${article.title} | Vel Academy Learning Hub`,
        description: article.excerpt,
        keywords: `${article.targetKeyword}, Vel Academy, ${article.category}`,
        ogType: 'article',
        breadcrumbs: [
          { label: 'Home', path: '/' },
          { label: 'Learning Hub', path: '/blog' },
          { label: article.title, path: `/blog/${article.slug}` },
        ],
        articleSchema: {
          headline: article.title,
          description: article.excerpt,
          keywords: article.targetKeyword,
          section: article.category,
        },
      };
    }
    return STATIC_ROUTE_SEO['/404'];
  }

  return STATIC_ROUTE_SEO[canonical] ?? STATIC_ROUTE_SEO['/404'];
}

export function buildStructuredDataJsonLd(seo: RouteSeoInfo, origin: string): string {
  const baseUrl = origin.replace(/\/+$/, '');
  const schemas: Array<Record<string, unknown>> = [
    {
      ...SITE_ORG_SCHEMA,
      url: baseUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: seo.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: `${baseUrl}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    },
  ];

  if (seo.courseSchema) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: seo.courseSchema.name,
      description: seo.courseSchema.description,
      educationalLevel: seo.courseSchema.educationalLevel,
      provider: {
        '@type': 'EducationalOrganization',
        name: 'Vel Academy',
        url: baseUrl,
      },
    });
  }

  if (seo.articleSchema) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: seo.articleSchema.headline,
      description: seo.articleSchema.description,
      keywords: seo.articleSchema.keywords,
      articleSection: seo.articleSchema.section,
      mainEntityOfPage: `${baseUrl}${seo.canonicalPath}`,
      publisher: {
        '@type': 'EducationalOrganization',
        name: 'Vel Academy',
        url: baseUrl,
      },
    });
  }

  return JSON.stringify(schemas);
}

export const PUBLIC_SITEMAP_PATHS: string[] = [
  '/',
  '/about-us',
  '/courses',
  '/courses/jee-coaching',
  '/courses/neet-coaching',
  '/courses/jee-crash-course',
  '/courses/neet-crash-course',
  '/courses/academic-tuitions',
  '/testimonials',
  '/admissions',
  '/blog',
  ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
  '/faq',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-policy',
];

export function generateSitemapXml(origin: string): string {
  const baseUrl = origin.replace(/\/+$/, '');
  const lastmod = '2026-12-05';
  const urls = PUBLIC_SITEMAP_PATHS.map((routePath) => {
    const priority =
      routePath === '/'
        ? '1.0'
        : routePath.startsWith('/courses/') || routePath === '/admissions'
          ? '0.9'
          : routePath === '/blog' || routePath.startsWith('/blog/')
            ? '0.7'
            : '0.8';
    const changefreq = routePath === '/blog' || routePath === '/' ? 'weekly' : 'monthly';
    return [
      '  <url>',
      `    <loc>${baseUrl}${routePath}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function generateRobotsTxt(origin: string): string {
  const baseUrl = origin.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /console',
    'Disallow: /resources',
    'Disallow: /modules',
    'Disallow: /kpi-studio',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n');
}
