import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTakshila } from '../context/TakshilaContext';
import { trackAdmissionConversion } from '../lib/analytics';
import { api } from '../lib/api';
import { SMOOTH_EASE } from './MotionPrimitives';

interface DemoModalProps {
  isOpen: boolean;
  source: string;
  mode: 'demo' | 'login';
  prefilledEmail?: string;
  onClose: () => void;
  onOpenReport: () => void;
  onOpenConsole: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  source,
  mode,
  prefilledEmail = '',
  onClose,
  onOpenReport,
  onOpenConsole,
}) => {
  const { login, register, supabaseConfigured } = useTakshila();
  const [authTab, setAuthTab] = useState<'signin' | 'register'>('signin');
  const [studentName, setStudentName] = useState('');
  const [programme, setProgramme] = useState('JEE Main & Advanced Coaching');
  const [directorName, setDirectorName] = useState('');
  const [city, setCity] = useState('Chennai');
  const [email, setEmail] = useState(prefilledEmail);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [leadRefId, setLeadRefId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setEmail(prefilledEmail);
    setSubmitted(false);
    setStudentName('');
    setProgramme('JEE Main & Advanced Coaching');
    setDirectorName('');
    setPhone('');
    setPassword('');
    setErrorMsg(null);
    setLeadRefId(null);
    setAuthTab('signin');
  }, [isOpen, source, mode, prefilledEmail]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      if (mode === 'demo') {
        const res = await api.submitLead({
          kind: 'proposal',
          source,
          academyName: `${studentName.trim()} (${programme})`,
          email: email.trim(),
          phone: phone.trim(),
          notes: `Quick modal enquiry for ${programme}.`,
        });
        setLeadRefId(res.lead.id);
        trackAdmissionConversion({
          source,
          programme,
          leadId: res.lead.id,
        });
        setSubmitted(true);
      } else if (authTab === 'signin') {
        await login(email.trim(), password);
        onClose();
        onOpenConsole();
      } else {
        await register({
          academyName: studentName.trim() || 'Vel Academy',
          directorName: directorName.trim(),
          email: email.trim(),
          password,
          city: city.trim() || 'Chennai',
        });
        onClose();
        onOpenConsole();
      }
    } catch (err) {
      setErrorMsg((err as Error).message || 'Unable to complete request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="demo-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: SMOOTH_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink-primary/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            key="demo-modal-panel"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: SMOOTH_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md p-6 rounded-2xl bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-royal-vivid uppercase tracking-[0.6px]">
                  {source}
                </span>
                <h3 id="modal-title" className="text-xl font-extrabold text-ink-primary mt-0.5">
                  {mode === 'login'
                    ? authTab === 'signin'
                      ? 'Vel Academy Portal Sign In'
                      : 'Create Portal Account'
                    : 'Admissions Enquiry'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-surface-subtle text-ink-secondary flex items-center justify-center hover:text-ink-primary cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {mode === 'login' && !submitted && (
              <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-surface-subtle border border-border-soft">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('signin');
                    setErrorMsg(null);
                  }}
                  className={`py-1.5 rounded-sm text-xs transition-colors cursor-pointer ${
                    authTab === 'signin'
                      ? 'bg-surface-white text-royal-primary font-bold shadow-sm'
                      : 'text-ink-secondary hover:text-ink-primary font-medium'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setErrorMsg(null);
                  }}
                  className={`py-1.5 rounded-sm text-xs transition-colors cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-surface-white text-royal-primary font-bold shadow-sm'
                      : 'text-ink-secondary hover:text-ink-primary font-medium'
                  }`}
                >
                  Register Account
                </button>
              </div>
            )}

            {!supabaseConfigured && mode === 'login' && (
              <div className="p-3 rounded-md bg-amber-badge/60 border border-amber-200 text-xs text-[#78350F] leading-relaxed">
                <strong>Portal notice:</strong> Portal authentication uses configured Supabase
                credentials when available.
              </div>
            )}

            {errorMsg && (
              <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {errorMsg}
              </div>
            )}

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                {mode === 'demo' ? (
                  <>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="modal-student-name" className="text-xs font-semibold text-ink-primary">
                        Student Name *
                      </label>
                      <input
                        id="modal-student-name"
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="Enter student full name"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="modal-programme" className="text-xs font-semibold text-ink-primary">
                        Interested Programme *
                      </label>
                      <select
                        id="modal-programme"
                        value={programme}
                        onChange={(e) => setProgramme(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      >
                        <option value="JEE Main & Advanced Coaching">JEE Main &amp; Advanced Coaching</option>
                        <option value="NEET UG Coaching">NEET UG Coaching</option>
                        <option value="JEE & NEET Crash Courses">JEE &amp; NEET Crash Courses</option>
                        <option value="Academic Tuition Programmes">Academic Tuition Programmes</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="modal-phone" className="text-xs font-semibold text-ink-primary">
                        Mobile Number *
                      </label>
                      <input
                        id="modal-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter parent or student mobile number"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="modal-email" className="text-xs font-semibold text-ink-primary">
                        Email Address *
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="parent@example.com"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 rounded-full bg-royal-vivid text-surface-white text-sm font-bold hover:bg-royal-primary transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {loading ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
                    </button>
                  </>
                ) : authTab === 'signin' ? (
                  <>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="login-email" className="text-xs font-semibold text-ink-primary">
                        Portal Email
                      </label>
                      <input
                        id="login-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@velacademy.example"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="login-password" className="text-xs font-semibold text-ink-primary">
                        Password
                      </label>
                      <input
                        id="login-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 rounded-full bg-royal-vivid text-surface-white text-sm font-bold hover:bg-royal-primary transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {loading ? 'Signing In...' : 'Sign In & Unlock Resources'}
                    </button>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label htmlFor="reg-academy" className="text-xs font-semibold text-ink-primary">
                          Academy / Student Name
                        </label>
                        <input
                          id="reg-academy"
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Vel Academy"
                          className="w-full px-3 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-xs text-ink-primary focus:outline-none focus:border-royal-vivid"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="reg-city" className="text-xs font-semibold text-ink-primary">
                          City
                        </label>
                        <input
                          id="reg-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="City"
                          className="w-full px-3 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-xs text-ink-primary focus:outline-none focus:border-royal-vivid"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="reg-director" className="text-xs font-semibold text-ink-primary">
                        Full Name
                      </label>
                      <input
                        id="reg-director"
                        type="text"
                        required
                        value={directorName}
                        onChange={(e) => setDirectorName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="reg-email" className="text-xs font-semibold text-ink-primary">
                        Email Address
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="reg-password" className="text-xs font-semibold text-ink-primary">
                        Password (min 6 chars)
                      </label>
                      <input
                        id="reg-password"
                        type="password"
                        minLength={6}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a secure password"
                        className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 rounded-full bg-royal-vivid text-surface-white text-sm font-bold hover:bg-royal-primary transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                  </>
                )}
              </form>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                  <span className="material-symbols-outlined text-xl text-emerald-pos shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-ink-primary leading-relaxed">
                      Enquiry submitted for <strong>{studentName || email}</strong> ({programme}). Our
                      academic counselling team will connect with you shortly.
                    </p>
                    {leadRefId && (
                      <span className="font-mono text-[11px] font-bold text-emerald-pos">
                        Reference ID: {leadRefId}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenReport();
                  }}
                  className="w-full py-2.5 rounded-full bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors cursor-pointer"
                >
                  View Full Admissions Guide
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
