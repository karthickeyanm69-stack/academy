import React from 'react';
import { motion } from 'motion/react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { FaqSection } from '../components/FaqSection';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { ADMISSION_PROCESS_STEPS } from '../data/velAcademyData';

export const AdmissionsPage: React.FC = () => {
  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Admissions Open
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Start Your Academic Journey with Vel Academy
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7]">
              Follow our simple five-step admission process to select your JEE, NEET, crash course
              or school academic tuition programme and receive guidance from our counselling team.
            </p>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      {/* 5-Step Admission Process */}
      <section className="py-12 md:py-14 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span className="type-label-upper text-royal-vivid">How Admissions Work</span>
            <h2 className="type-h2 text-ink-primary mt-1">Five-Step Admission Process</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ADMISSION_PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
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

          {/* Admission Enquiry Form */}
          <div className="mt-10 max-w-[820px] mx-auto">
            <AdmissionEnquiryForm sourceLabel="Admissions Page Enquiry Form" />
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
};

