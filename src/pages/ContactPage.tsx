import React, { useState } from 'react';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { api } from '../lib/api';
import type { LeadKind } from '../types/takshila';

export const ContactPage: React.FC = () => {
  const [kind, setKind] = useState<LeadKind>('demo');
  const [academyName, setAcademyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [studentCount, setStudentCount] = useState('500');
  const [branchCount, setBranchCount] = useState('1');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await api.submitLead({
        kind,
        source: 'Contact Page Inquiry',
        academyName: academyName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        studentCount: Number.parseInt(studentCount, 10) || undefined,
        branchCount: Number.parseInt(branchCount, 10) || undefined,
        notes: notes.trim(),
      });
      setSubmittedRef(res.lead.id);
      setAcademyName('');
      setEmail('');
      setPhone('');
      setNotes('');
    } catch (err) {
      setErrorMsg((err as Error).message || 'Could not submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface-subtle min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <section className="hero-wash border-b border-border-soft py-12">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal y={16} className="max-w-2xl flex flex-col gap-3">
            <span className="type-label-upper text-royal-vivid">
              CONTACT TAKSHILA IQ
            </span>
            <h1 className="type-h1 text-ink-primary">
              Launch Your 14-Day Sunday Test Pilot.
            </h1>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
              Share your institute details to schedule a live OMR diagnostic walkthrough or custom
              multi-branch onboarding call.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Form + Regional Desk */}
        <section className="py-12 bg-surface-white">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-7 p-6 md:p-8 rounded-lg bg-surface-white border border-border-soft soft-card-shadow">
                <h2 className="type-h3 text-ink-primary mb-1">
                  Request Walkthrough or Sunday Test Audit
                </h2>
                  <p className="text-[14px] md:text-[15px] text-ink-secondary mb-5 leading-[1.6]">
                    All inquiries are persisted directly to our academic onboarding queue in Supabase.
                  </p>

                  {errorMsg && (
                    <div className="mb-4 p-3 rounded-md bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                      {errorMsg}
                    </div>
                  )}

                  {submittedRef ? (
                    <div className="p-5 rounded-md bg-emerald-50 border border-emerald-200 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-emerald-pos font-bold text-sm">
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">
                          check_circle
                        </span>
                        <span>Inquiry Saved Successfully</span>
                      </div>
                      <p className="text-xs text-ink-primary leading-relaxed">
                        Our onboarding lead will reach out within 2 hours. Reference ID:{' '}
                        <strong className="font-mono">{submittedRef}</strong>
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="w-fit mt-2 px-4 py-2 rounded-DEFAULT bg-surface-white border border-emerald-200 text-xs font-bold text-emerald-pos cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                      <div className="grid grid-cols-3 gap-2 p-1 rounded-md bg-surface-subtle border border-border-soft">
                        {(
                          [
                            { id: 'demo', label: 'Live Demo' },
                            { id: 'audit', label: 'Sunday Audit' },
                            { id: 'proposal', label: 'Pricing Proposal' },
                          ] as Array<{ id: LeadKind; label: string }>
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setKind(item.id)}
                            className={`py-2 rounded-sm text-xs transition-colors cursor-pointer ${kind === item.id
                                ? 'bg-surface-white text-royal-primary font-bold shadow-sm'
                                : 'text-ink-secondary hover:text-ink-primary font-medium'
                              }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label htmlFor="c-academy" className="text-xs font-semibold text-ink-primary">
                            Academy / Institute Name
                          </label>
                          <input
                            id="c-academy"
                            type="text"
                            required
                            value={academyName}
                            onChange={(e) => setAcademyName(e.target.value)}
                            placeholder="Nalanda IIT & Medical"
                            className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label htmlFor="c-email" className="text-xs font-semibold text-ink-primary">
                            Director / Coordinator Email
                          </label>
                          <input
                            id="c-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="director@academy.in"
                            className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-1">
                          <label htmlFor="c-phone" className="text-xs font-semibold text-ink-primary">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="c-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98220 00000"
                            className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label htmlFor="c-students" className="text-xs font-semibold text-ink-primary">
                            Active Students
                          </label>
                          <input
                            id="c-students"
                            type="number"
                            min={50}
                            value={studentCount}
                            onChange={(e) => setStudentCount(e.target.value)}
                            className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label htmlFor="c-branches" className="text-xs font-semibold text-ink-primary">
                            City Branches
                          </label>
                          <input
                            id="c-branches"
                            type="number"
                            min={1}
                            value={branchCount}
                            onChange={(e) => setBranchCount(e.target.value)}
                            className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="c-notes" className="text-xs font-semibold text-ink-primary">
                          Exam Tracks &amp; OMR Hardware Notes
                        </label>
                        <textarea
                          id="c-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g., NEET UG + JEE Main batches using Addmen OMR CSV exports..."
                          className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 rounded-DEFAULT bg-royal-vivid text-surface-white text-sm font-bold hover:bg-royal-primary transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {submitting ? 'Submitting Inquiry...' : 'Submit Institute Request'}
                      </button>
                    </form>
                  )}
                </Reveal>

                <StaggerGrid stagger={0.08} className="lg:col-span-5 flex flex-col gap-4">
                  <StaggerItem y={16}>
                    <div className="p-6 rounded-lg bg-surface-white border border-border-soft flex flex-col gap-2">
                      <span className="text-xs font-bold uppercase text-royal-vivid">
                        Direct Academic Desk
                      </span>
                      <span className="text-base font-extrabold text-ink-primary">
                        directors@takshilaiq.in
                      </span>
                      <p className="text-xs text-ink-secondary">
                        Monday–Sunday 8:00 AM to 9:00 PM IST, including live Sunday post-test onboarding
                        support.
                      </p>
                    </div>
                  </StaggerItem>
                  <StaggerItem y={16}>
                    <div className="p-6 rounded-lg bg-surface-white border border-border-soft flex flex-col gap-2">
                      <span className="text-xs font-bold uppercase text-royal-vivid">
                        Regional Hubs
                      </span>
                      <span className="text-sm font-bold text-ink-primary">
                        Kota · Hyderabad · Bengaluru
                      </span>
                      <p className="text-xs text-ink-secondary">
                        On-site OMR scanner calibration and HOD onboarding workshops available for
                        Growth &amp; Multi-City Network institutes.
                      </p>
                    </div>
                  </StaggerItem>
                </StaggerGrid>
              </div>
            </section>
          </div>
          );
};

