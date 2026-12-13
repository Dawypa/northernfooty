import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, X } from 'lucide-react';

interface SubscribePopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribed: (email: string) => void;
}

export const SubscribePopupModal: React.FC<SubscribePopupModalProps> = ({
  isOpen,
  onClose,
  onSubscribed,
}) => {
  const [firstName, setFirstName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onSubscribed(trimmedEmail);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-popup-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl overflow-hidden bg-white shadow-2xl border border-slate-200"
      >
        {/* Top Accent Header */}
        <div className="relative bg-slate-900 text-white px-7 pt-7 pb-6 space-y-2">
          <div className="absolute inset-x-0 top-0 h-1 bg-[#FF5500]" aria-hidden="true" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close subscribe popup"
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF5500]">
            <Mail className="w-3.5 h-3.5" />
            <span>Northern Edge Footy</span>
          </div>

          <h2
            id="subscribe-popup-title"
            className="font-display text-3xl font-extrabold tracking-tight text-white leading-tight pr-6"
          >
            Get Special Deals &amp; Latest Blog Posts
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed">
            Join our email list for member-only clinic offers, pre-season specials, and fresh AFL coaching articles.
          </p>
        </div>

        {/* Form / Confirmation Body */}
        <div className="px-7 py-6">
          {submitted ? (
            <div className="space-y-4 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  You’re on the list{firstName.trim() ? `, ${firstName.trim()}` : ''}!
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We’ll send our latest blog posts and special Northern Edge Footy offers straight to{' '}
                  <strong className="text-slate-900">{email.trim()}</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Back to Site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="popup-first-name"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  First Name <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="popup-first-name"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="e.g. Liam"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label
                  htmlFor="popup-email"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Email Address
                </label>
                <input
                  id="popup-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500]"
                />
              </div>

              {error && (
                <div className="text-xs font-medium text-red-600">{error}</div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#FF5500] hover:bg-[#E04800] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Subscribe for Deals &amp; Posts</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-1.5 text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                No thanks, maybe later
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
