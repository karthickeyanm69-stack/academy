import React, { useState } from 'react';
import { trackAdmissionConversion } from '../lib/analytics';
import { api } from '../lib/api';

const PROGRAMME_OPTIONS = [
  'JEE Coaching',
  'NEET Coaching',
  'JEE Crash Course',
  'NEET Crash Course',
  'Academic Tuition',
] as const;

const CLASS_OPTIONS = [
  'Class 8 – 10 (Foundation / Tuition)',
  'Class 11',
  'Class 12',
  'Passed Class 12 / Dropper Batch',
] as const;

interface AdmissionEnquiryFormProps {
  defaultProgramme?: string;
  sourceLabel?: string;
}

export const AdmissionEnquiryForm: React.FC<AdmissionEnquiryFormProps> = ({
  defaultProgramme = 'JEE Coaching',
  sourceLabel = 'Vel Academy Admission Enquiry Form',
}) => {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [currentClass, setCurrentClass] = useState<string>('');
  const [programme, setProgramme] = useState<string>(defaultProgramme);
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please confirm consent to be contacted regarding admission enquiries.');
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await api.submitLead({
        kind: 'proposal',
        source: `${sourceLabel} — ${programme}`,
        academyName: `${studentName.trim()} (Parent: ${parentName.trim() || 'N/A'})`,
        email: email.trim(),
        phone: mobile.trim(),
        notes: [
          `Class: ${currentClass || 'Not specified'}`,
          `Programme: ${programme}`,
          notes.trim() ? `Notes: ${notes.trim()}` : '',
        ]
          .filter(Boolean)
          .join(' | '),
      });
      setSubmittedRef(res.lead.id);
      trackAdmissionConversion({
        source: sourceLabel,
        programme,
        leadId: res.lead.id,
      });
      setStudentName('');
      setParentName('');
      setMobile('');
      setEmail('');
      setCurrentClass('');
      setNotes('');
    } catch (err) {
      setErrorMsg((err as Error).message || 'Unable to submit admission enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-emerald-pos font-bold text-[16px]">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            check_circle
          </span>
          <span>Admission Enquiry Received</span>
        </div>
        <p className="text-[14px] md:text-[15px] text-ink-primary leading-[1.7]">
          Thank you for your interest in Vel Academy. Our academic counsellor will connect with you
          shortly. Reference ID: <strong className="tabular-nums">{submittedRef}</strong>
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="w-fit px-5 py-2 rounded-full bg-surface-white border border-emerald-200 text-[14px] font-semibold leading-[1.4] text-emerald-pos cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-[13px] font-semibold text-rose-700">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="vel-student-name" className="text-[13px] font-semibold text-ink-primary">
            Student Name *
          </label>
          <input
            id="vel-student-name"
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Full name of student"
            className="px-3.5 py-2.5 rounded-lg border border-border-soft text-[14px] focus:outline-none focus:border-royal-vivid"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="vel-parent-name" className="text-[13px] font-semibold text-ink-primary">
            Parent / Guardian Name *
          </label>
          <input
            id="vel-parent-name"
            type="text"
            required
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="Parent or guardian name"
            className="px-3.5 py-2.5 rounded-lg border border-border-soft text-[14px] focus:outline-none focus:border-royal-vivid"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="vel-mobile" className="text-[13px] font-semibold text-ink-primary">
            Mobile Number *
          </label>
          <input
            id="vel-mobile"
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 9XXXXXXXXX"
            className="px-3.5 py-2.5 rounded-lg border border-border-soft text-[14px] focus:outline-none focus:border-royal-vivid"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="vel-email" className="text-[13px] font-semibold text-ink-primary">
            Email Address *
          </label>
          <input
            id="vel-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="parent@example.com"
            className="px-3.5 py-2.5 rounded-lg border border-border-soft text-[14px] focus:outline-none focus:border-royal-vivid"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="vel-class" className="text-[13px] font-semibold text-ink-primary">
            Current Class *
          </label>
          <select
            id="vel-class"
            required
            value={currentClass}
            onChange={(e) => setCurrentClass(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg border border-border-soft bg-surface-white text-[14px] focus:outline-none focus:border-royal-vivid"
          >
            <option value="">Select class</option>
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="vel-programme" className="text-[13px] font-semibold text-ink-primary">
            Interested Programme *
          </label>
          <select
            id="vel-programme"
            required
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg border border-border-soft bg-surface-white text-[14px] focus:outline-none focus:border-royal-vivid"
          >
            {PROGRAMME_OPTIONS.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="vel-notes" className="text-[13px] font-semibold text-ink-primary">
          Additional Requirements
        </label>
        <textarea
          id="vel-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Preferred batch timing, subjects, or questions for our counsellor..."
          className="px-3.5 py-2.5 rounded-lg border border-border-soft text-[14px] focus:outline-none focus:border-royal-vivid"
        />
      </div>

      <label className="flex items-start gap-2.5 text-[13px] text-ink-secondary cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 rounded border-border-soft text-royal-vivid focus:ring-royal-vivid"
        />
        <span>I agree to be contacted regarding admission enquiries.</span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal shadow-[0_12px_26px_-8px_rgba(29,78,216,0.5)] hover:bg-royal-primary transition-colors cursor-pointer disabled:opacity-70"
      >
        {submitting ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
      </button>
    </form>
  );
};

