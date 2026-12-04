import React, { useEffect, useState } from 'react';

interface DemoModalProps {
  isOpen: boolean;
  source: string;
  mode: 'demo' | 'login';
  prefilledEmail?: string;
  onClose: () => void;
  onOpenReport: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  source,
  mode,
  prefilledEmail = '',
  onClose,
  onOpenReport,
}) => {
  const [academyName, setAcademyName] = useState('');
  const [email, setEmail] = useState(prefilledEmail);
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setEmail(prefilledEmail);
    setSubmitted(false);
    setAcademyName('');
    setPassword('');
  }, [isOpen, source, mode, prefilledEmail]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink-primary/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md p-6 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-royal-vivid uppercase">{source}</span>
            <h3 id="modal-title" className="text-xl font-extrabold text-ink-primary">
              {mode === 'login'
                ? 'Director & HOD Portal Sign In'
                : 'Book your live OMR walkthrough'}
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

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {mode === 'demo' ? (
              <>
                <div className="flex flex-col gap-1">
                  <label htmlFor="academy-name" className="text-xs font-semibold text-ink-primary">
                    Academy / Institute Name
                  </label>
                  <input
                    id="academy-name"
                    type="text"
                    required
                    value={academyName}
                    onChange={(e) => setAcademyName(e.target.value)}
                    placeholder="e.g., Nalanda IIT & Medical"
                    className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="director-email" className="text-xs font-semibold text-ink-primary">
                    Director Email
                  </label>
                  <input
                    id="director-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="director@academy.in"
                    className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-sm font-bold hover:bg-royal-primary transition-colors cursor-pointer"
                >
                  Confirm Walkthrough Slot
                </button>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-1">
                  <label htmlFor="login-email" className="text-xs font-semibold text-ink-primary">
                    Institute Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="director@academy.in"
                    className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="login-password" className="text-xs font-semibold text-ink-primary">
                    Access Passcode
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your institute passcode"
                    className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-subtle border border-border-soft text-sm text-ink-primary focus:outline-none focus:border-royal-vivid"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-sm font-bold hover:bg-royal-primary transition-colors cursor-pointer"
                >
                  Sign In to Institute Console
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenReport();
                  }}
                  className="w-full py-2.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors cursor-pointer"
                >
                  Preview Live Sankalp A1 Demo Console
                </button>
              </>
            )}
          </form>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-md bg-emerald-50 border border-emerald-200 flex items-center gap-3">
              <span className="material-symbols-outlined text-xl text-emerald-pos shrink-0" aria-hidden="true">
                check_circle
              </span>
              <p className="text-xs text-ink-primary leading-relaxed">
                {mode === 'login'
                  ? `Workspace verification link sent to ${email}. You can explore our live Sankalp Batch A1 diagnostic preview right now.`
                  : `Request received for ${academyName || email}. Our academic onboarding lead will reach out within 2 hours.`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenReport();
              }}
              className="w-full py-2.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors cursor-pointer"
            >
              Inspect Live Sample Diagnostic Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
