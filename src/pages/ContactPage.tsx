import React from 'react';
import { motion } from 'motion/react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { VEL_CONTACT_DETAILS } from '../data/velAcademyData';

export const ContactPage: React.FC = () => {
  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Contact Us
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Connect with Vel Academy Admissions &amp; Counselling
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7]">
              Have questions about our JEE, NEET, crash courses or academic tuition batches? Reach
              out using our enquiry form below or connect with our academic counsellor.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Contact Information Column */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                {VEL_CONTACT_DETAILS.map((detail) => (
                  <motion.div
                    key={detail.label}
                    whileHover={{ y: -2 }}
                    className="rounded-2xl hero-wash border border-[#DBEAFE] px-5 py-4 flex items-start gap-3.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-white text-royal-vivid border border-[#DBEAFE] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">{detail.icon}</span>
                    </span>
                    <div>
                      <div className="type-label-upper text-royal-vivid">{detail.label}</div>
                      <div className="text-[15px] font-bold text-ink-primary mt-0.5">
                        {detail.value}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons per Prompt Section 13 */}
              <div className="rounded-2xl bg-white border border-[#DBEAFE] p-5 space-y-3">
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

              {/* Map Section Placeholder */}
              <div
                id="map-placeholder"
                className="rounded-3xl hero-wash border border-dashed border-[#93C5FD] p-6 text-center"
              >
                <span className="material-symbols-outlined text-royal-vivid text-[32px] mb-1">
                  location_on
                </span>
                <div className="text-[14px] font-bold text-ink-primary">
                  Campus Map Location
                </div>
                <p className="text-[13px] text-ink-secondary mt-1">
                  Google Maps embed &amp; directions link to be updated with final campus address.
                </p>
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div id="enquiry-form" className="lg:col-span-7">
              <AdmissionEnquiryForm sourceLabel="Contact Us Admission Enquiry" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
