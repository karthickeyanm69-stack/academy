import React from 'react';
import { motion } from 'motion/react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqSection } from '../components/FaqSection';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal } from '../components/MotionPrimitives';
import { resolveSeoInfo } from '../data/seoMetadata';
import { ADMISSION_PROCESS_STEPS, VEL_CONTACT_DETAILS } from '../data/velAcademyData';
import type { PageRoute } from '../router';

interface AdmissionsPageProps {
  onNavigate?: (route: PageRoute) => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onNavigate }) => {
  const seoInfo = resolveSeoInfo('/admissions');

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          {onNavigate && <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />}
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Admissions &amp; Contact
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Start Your Academic Journey &amp; Connect with Vel Academy
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7]">
              Follow our five-step admission process to select your JEE, NEET, crash course or
              academic tuition batch, and reach our counselling desk directly below.
            </p>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      {/* 5-Step Admission Process */}
      <section className="py-10 md:py-14 bg-surface-white border-b border-border-hairline overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal x={-32} y={10} className="mb-7">
            <span className="type-label-upper text-royal-vivid">How Admissions Work</span>
            <h2 className="type-h2 text-ink-primary mt-1">Five-Step Admission Process</h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ADMISSION_PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: idx < 2 ? -24 : idx > 2 ? 24 : 0, y: 18, scale: 0.965 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some', margin: '-32px 0px -32px 0px' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl hero-wash border border-[#DBEAFE] p-5 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 rounded-xl bg-white text-royal-vivid border border-[#DBEAFE] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[19px]">{item.icon}</span>
                  </span>
                  <span className="text-[11.5px] font-bold text-royal-primary bg-white px-2.5 py-1 rounded-full border border-[#DBEAFE]">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="text-[15px] font-bold text-ink-primary mb-1">{item.title}</h3>
                <p className="text-[13px] text-ink-secondary leading-[1.55]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Combined Contact Details, Maps & Admission Enquiry Form */}
      <section
        id="enquiry-form"
        className="py-12 md:py-16 hero-wash border-b border-border-hairline overflow-x-clip"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Academy Contact Info, Quick Actions & Maps */}
            <Reveal x={-42} y={10} className="lg:col-span-5 flex flex-col gap-5">
              <div className="rounded-2xl bg-white border border-[#DBEAFE] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 shadow-xs">
                {VEL_CONTACT_DETAILS.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-xl hero-wash border border-[#DBEAFE]/70 px-4 py-3 flex items-start gap-3"
                  >
                    <span className="w-9 h-9 rounded-xl bg-white text-royal-vivid border border-[#DBEAFE] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">{detail.icon}</span>
                    </span>
                    <div>
                      <div className="type-label-upper text-royal-vivid">{detail.label}</div>
                      <div className="text-[14.5px] font-bold text-ink-primary mt-0.5">
                        {detail.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white border border-[#DBEAFE] p-5 space-y-3 shadow-xs">
                <div className="text-[13px] font-bold text-ink-primary">Quick Actions</div>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="#enquiry-form"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-royal-vivid text-white text-[13px] font-semibold hover:bg-royal-primary transition-colors text-center"
                  >
                    <span className="material-symbols-outlined text-[16px]">call</span>
                    <span>Call Now</span>
                  </a>
                  <a
                    href="#enquiry-form"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#EEF2FF] text-royal-primary border border-[#DBEAFE] text-[13px] font-semibold hover:bg-royal-light transition-colors text-center"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href="#map-placeholder"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-ink-primary border border-border-soft text-[13px] font-semibold hover:border-royal-vivid transition-colors text-center"
                  >
                    <span className="material-symbols-outlined text-[16px]">directions</span>
                    <span>Get Directions</span>
                  </a>
                  <a
                    href="#enquiry-form"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-ink-primary text-white text-[13px] font-semibold hover:bg-royal-primary transition-colors text-center"
                  >
                    <span className="material-symbols-outlined text-[16px]">edit_document</span>
                    <span>Enquire Now</span>
                  </a>
                </div>
              </div>

              <div
                id="map-placeholder"
                className="rounded-2xl bg-white border border-dashed border-[#93C5FD] p-5 text-center"
              >
                <span className="material-symbols-outlined text-royal-vivid text-[28px] mb-1">
                  location_on
                </span>
                <div className="text-[14px] font-bold text-ink-primary">Campus Map Location</div>
                <p className="text-[13px] text-ink-secondary mt-1">
                  Google Maps embed &amp; directions link to be updated with final campus address.
                </p>
              </div>
            </Reveal>

            {/* Right Column: Admission Enquiry Form */}
            <Reveal x={42} y={10} delay={0.08} className="lg:col-span-7">
              <AdmissionEnquiryForm sourceLabel="Admissions & Contact Combined Form" />
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection surface="white" />
    </div>
  );
};
