'use client';

import React, { useState } from 'react';
import { Lock, Video, ReceiptText, ShieldCheck } from 'lucide-react';

export default function ConciergePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your preferred name or pseudonym.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address for encrypted reply.');
      return;
    }
    if (!message.trim()) {
      setError('Please share your inquiry or preferred consultation window.');
      return;
    }
    if (!consent) {
      setError('Please confirm the discreet communication terms to proceed.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setConsent(false);
    setError(null);
    setSubmitted(false);
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-14 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Editorial Introduction & Concierge Details */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
              Private Concierge
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[54px] lg:leading-[62px] text-on-surface">
              Discreet Inquiries
            </h1>
            <p className="text-base sm:text-[17px] leading-7 text-on-surface-variant font-light">
              Every correspondence with ÉLAN Atelier is held in strict confidence. Whether you require bespoke curation, guidance on materials, or private assistance with an order, our dedicated client advisors respond with quiet precision and absolute discretion.
            </p>
          </div>

          <div className="pt-8 border-t border-outline-variant/50 space-y-7">
            <div className="flex items-start gap-4">
              <Lock className="w-5 h-5 text-secondary dark:text-primary mt-0.5 shrink-0" />
              <div className="space-y-1">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface">
                  24-Hour Encrypted Response
                </h2>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  All messages are transmitted over end-to-end encrypted channels and answered personally within one business day.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Video className="w-5 h-5 text-secondary dark:text-primary mt-0.5 shrink-0" />
              <div className="space-y-1">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface">
                  Private Virtual Consultations
                </h2>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  One-on-one sensory and sizing appointments available by request, hosted in a confidential digital suite.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <ReceiptText className="w-5 h-5 text-secondary dark:text-primary mt-0.5 shrink-0" />
              <div className="space-y-1">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-on-surface">
                  Neutral Billing Support
                </h2>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  Statements appear discreetly as &ldquo;EA STUDIO HOLDINGS&rdquo; with unmarked, tamper-evident outer parcels.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Elevated Architectural Contact Card */}
        <div className="lg:col-span-7">
          <div className="bg-surface-container-lowest dark:bg-surface-container-low border border-outline-variant/60 rounded-lg p-7 sm:p-10 md:p-12 editorial-shadow">
            <div className="mb-8 pb-6 border-b border-outline-variant/40 flex items-center justify-between">
              <span className="font-display text-2xl text-on-surface">Direct Correspondence</span>
              <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-secondary dark:text-primary">
                Confidential
              </span>
            </div>

            {!submitted ? (
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="space-y-2">
                  <label
                    htmlFor="concierge-name"
                    className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant"
                  >
                    Name
                  </label>
                  <input
                    id="concierge-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your preferred name or pseudonym"
                    className="w-full bg-surface-container-low dark:bg-surface-container border border-outline-variant/70 rounded px-4 py-3.5 text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary dark:focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="concierge-email"
                    className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant"
                  >
                    Email
                  </label>
                  <input
                    id="concierge-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="private@domain.com"
                    className="w-full bg-surface-container-low dark:bg-surface-container border border-outline-variant/70 rounded px-4 py-3.5 text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary dark:focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="concierge-message"
                    className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-on-surface-variant"
                  >
                    Message
                  </label>
                  <textarea
                    id="concierge-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your inquiry, preferred consultation window, or order reference..."
                    className="w-full bg-surface-container-low dark:bg-surface-container border border-outline-variant/70 rounded px-4 py-3.5 text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary dark:focus:border-primary transition-colors resize-y"
                  />
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <input
                    id="privacy-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded-sm border border-outline accent-[var(--color-primary-container)] cursor-pointer"
                  />
                  <label
                    htmlFor="privacy-consent"
                    className="text-[13px] leading-relaxed text-on-surface-variant cursor-pointer select-none"
                  >
                    I agree to the Privacy Policy and discreet communication terms of ÉLAN Atelier.
                  </label>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded bg-error/10 border border-error/40 text-xs text-error"
                  >
                    {error}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded hover:opacity-90 active:scale-[0.99] transition-all"
                  >
                    Send Private Inquiry
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-10 text-center space-y-4">
                <ShieldCheck className="w-9 h-9 mx-auto text-secondary dark:text-primary" />
                <h2 className="font-display text-3xl text-on-surface">Inquiry Received</h2>
                <p className="text-[15px] leading-6 text-on-surface-variant max-w-md mx-auto">
                  Thank you, {name}. Your message has been encrypted and assigned to a senior client advisor. You will receive a discreet response at{' '}
                  <span className="text-on-surface font-medium">{email}</span> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-on-surface border-b border-secondary dark:border-primary pb-1 hover:text-secondary dark:hover:text-primary transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
