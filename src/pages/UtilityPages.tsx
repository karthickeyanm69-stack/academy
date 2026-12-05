import React from 'react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqSection } from '../components/FaqSection';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal } from '../components/MotionPrimitives';
import { RelatedLearningLinks } from '../components/RelatedLearningLinks';
import { resolveSeoInfo } from '../data/seoMetadata';
import { TESTIMONIAL_SLOTS } from '../data/velAcademyData';
import type { PageRoute } from '../router';

interface UtilityPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal?: (source: string) => void;
}

export const FaqPage: React.FC<UtilityPageProps> = ({ onNavigate }) => {
  const seoInfo = resolveSeoInfo('/faq');

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Student &amp; Parent Support
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Frequently Asked Questions About Vel Academy
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7]">
              Find transparent information on our JEE Main &amp; Advanced coaching, NEET UG batches,
              2027 crash courses, school academic tuitions and admission process.
            </p>
          </div>
        </div>
      </section>

      <FaqSection />
      <RelatedLearningLinks onNavigate={onNavigate} />
    </div>
  );
};

interface LegalDocProps {
  route: '/privacy-policy' | '/terms-and-conditions' | '/refund-policy';
  eyebrow: string;
  heading: string;
  intro: string;
  sections: Array<{ title: string; body: string }>;
  onNavigate: (route: PageRoute) => void;
}

const LegalDocumentLayout: React.FC<LegalDocProps> = ({
  route,
  eyebrow,
  heading,
  intro,
  sections,
  onNavigate,
}) => {
  const seoInfo = resolveSeoInfo(route);

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
            {eyebrow}
          </span>
          <h1 className="type-h1 text-ink-primary mb-3">{heading}</h1>
          <p className="text-[15.5px] text-ink-secondary leading-[1.7]">{intro}</p>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[960px] mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl hero-wash border border-[#DBEAFE] p-6 space-y-2"
            >
              <h2 className="type-h3 text-ink-primary">{sec.title}</h2>
              <p className="text-[15px] text-ink-secondary leading-[1.7]">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC<UtilityPageProps> = ({ onNavigate }) => (
  <LegalDocumentLayout
    route="/privacy-policy"
    eyebrow="Legal & Privacy"
    heading="Privacy Policy"
    intro="Vel Academy respects the privacy of prospective students, parents and visitors submitting academic enquiries through our website."
    onNavigate={onNavigate}
    sections={[
      {
        title: '1. Information Collected via Admission Enquiries',
        body: 'When you submit an admission enquiry form or callback request, we collect contact information such as student name, parent/guardian name, phone number, email address, current class and programme preference solely to provide requested academic counselling.',
      },
      {
        title: '2. Responsible Use of Contact Information',
        body: 'Submitted details are used only by Vel Academy counselling staff to answer batch enquiries, share programme information and coordinate admissions. We do not sell or distribute student or parent details to third-party advertisers.',
      },
      {
        title: '3. Consent for Student Results & Photographs',
        body: 'Student names, achievements, scores and photographs displayed in results or testimonials are published only with appropriate student and parent consent.',
      },
    ]}
  />
);

export const TermsPage: React.FC<UtilityPageProps> = ({ onNavigate }) => (
  <LegalDocumentLayout
    route="/terms-and-conditions"
    eyebrow="Institutional Guidelines"
    heading="Terms & Conditions"
    intro="Please review the general terms governing website use, programme information and enrolment procedures at Vel Academy."
    onNavigate={onNavigate}
    sections={[
      {
        title: '1. Programme & Batch Schedules',
        body: 'Course schedules, batch timings, subject combinations and academic calendars are subject to confirmation at the time of formal admission counselling.',
      },
      {
        title: '2. Educational Content & Guidance',
        body: 'Articles published in the Vel Academy Learning Hub are intended for general academic guidance. Students should always verify official exam dates and eligibility notices with examination authorities.',
      },
      {
        title: '3. Student Discipline & Attendance',
        body: 'Regular class attendance, timely completion of assessments and respectful classroom conduct are expected across all JEE, NEET, crash course and tuition batches.',
      },
    ]}
  />
);

export const RefundPolicyPage: React.FC<UtilityPageProps> = ({ onNavigate }) => (
  <LegalDocumentLayout
    route="/refund-policy"
    eyebrow="Fee & Admission Terms"
    heading="Fee & Refund Policy"
    intro="Vel Academy communicates batch fee structures and admission guidelines transparently during parent and student counselling."
    onNavigate={onNavigate}
    sections={[
      {
        title: '1. Fee Structure Clarity',
        body: 'Applicable course fees depend on the chosen programme (JEE coaching, NEET coaching, crash course or school tuition), duration and batch category. Detailed fee breakdowns are provided prior to admission confirmation.',
      },
      {
        title: '2. Admission Confirmation & Refund Requests',
        body: 'Any fee adjustment, batch transfer or refund request is reviewed strictly according to the written admission acknowledgement issued at the time of registration. Contact the Vel Academy admissions office for written confirmation before fee payment.',
      },
    ]}
  />
);

export const TestimonialsPage: React.FC<UtilityPageProps> = ({ onNavigate, onOpenModal }) => {
  const seoInfo = resolveSeoInfo('/testimonials');

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-[820px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Student &amp; Parent Voices
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              What Students and Parents Say About Vel Academy
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7] max-w-[700px]">
              Stories of commitment, conceptual clarity and personal growth shared directly by our
              verified learners and families.
            </p>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIAL_SLOTS.map((slot, idx) => (
              <Reveal
                key={slot.programme}
                x={idx === 0 ? -32 : idx === 2 ? 32 : 0}
                y={idx === 1 ? 26 : 14}
                delay={idx * 0.05}
                className="h-full"
              >
                <motion.blockquote
                  whileHover={{ y: -5 }}
                  className="h-full rounded-2xl hero-wash border border-[#DBEAFE] p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <span className="material-symbols-outlined text-royal-vivid text-[28px] mb-2">
                      format_quote
                    </span>
                    <p className="text-[15px] text-ink-primary font-medium leading-[1.65]">
                      &ldquo;{slot.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-[#DBEAFE]/70">
                    <div className="text-[14px] font-bold text-ink-primary">{slot.author}</div>
                    <div className="text-[12.5px] font-semibold text-royal-vivid">
                      {slot.programme}
                    </div>
                    <div className="text-[11.5px] text-ink-secondary">{slot.year}</div>
                  </footer>
                </motion.blockquote>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenModal
                  ? onOpenModal('Testimonials Admission Enquiry')
                  : onNavigate('/admissions')
              }
              className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold cursor-pointer"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/courses')}
              className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold cursor-pointer"
            >
              Explore Our Courses
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export const NotFoundPage: React.FC<UtilityPageProps> = ({ onNavigate }) => (
  <div className="hero-wash min-h-[70vh] py-16 flex items-center border-b border-border-hairline">
    <div className="max-w-xl mx-auto px-5 text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-white border border-[#DBEAFE] p-8 sm:p-10 soft-card-shadow space-y-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] text-royal-vivid flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[30px]">search_off</span>
        </div>
        <div>
          <span className="type-label-upper text-royal-vivid">Error 404</span>
          <h1 className="type-h1 text-ink-primary mt-1">Page Not Found</h1>
          <p className="text-[15px] text-ink-secondary mt-2 leading-[1.65]">
            The page you requested may have moved or does not exist. Explore Vel Academy&apos;s
            programmes, study articles or admissions below.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-5 py-2.5 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold cursor-pointer"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/courses/jee-coaching')}
            className="px-4 py-2.5 rounded-full bg-[#EEF2FF] text-royal-primary text-[13.5px] font-semibold cursor-pointer"
          >
            JEE Coaching
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/courses/neet-coaching')}
            className="px-4 py-2.5 rounded-full bg-[#EEF2FF] text-royal-primary text-[13.5px] font-semibold cursor-pointer"
          >
            NEET Coaching
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="px-4 py-2.5 rounded-full bg-white border border-border-soft text-ink-primary text-[13.5px] font-semibold cursor-pointer"
          >
            Learning Hub
          </button>
        </div>
      </motion.div>
    </div>
  </div>
);
