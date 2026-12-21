import Link from 'next/link';
import { Lock, Package, Fingerprint, ShieldCheck, ArrowRight } from 'lucide-react';

export default function DiscretionPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16 py-14 md:py-24 space-y-16">
      <div className="max-w-2xl space-y-4">
        <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-secondary dark:text-primary">
          Inviolable Trust Standard
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-on-surface">
          The ÉLAN Discretion Protocol
        </h1>
        <p className="text-base sm:text-[17px] leading-7 text-on-surface-variant font-light">
          Sensual wellness should never compromise personal privacy. Every physical parcel, bank statement descriptor, and digital record is engineered for complete anonymity from studio to bedside.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-4">
          <Package className="w-6 h-6 text-secondary dark:text-primary" />
          <h2 className="font-display text-2xl text-on-surface">Double-Blind Parcel</h2>
          <p className="text-[14px] leading-6 text-on-surface-variant">
            Every shipment travels in heavy matte corrugated kraft boxes sealed with unmarked security tape. Return labels display solely &ldquo;Fulfillment Studio C&rdquo;.
          </p>
        </div>

        <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-4">
          <Lock className="w-6 h-6 text-secondary dark:text-primary" />
          <h2 className="font-display text-2xl text-on-surface">Neutral Billing Descriptor</h2>
          <p className="text-[14px] leading-6 text-on-surface-variant">
            Card and wire records appear exclusively as &ldquo;EL-STUDIO SERVICES&rdquo; or &ldquo;EA STUDIO HOLDINGS&rdquo;, with zero mention of intimate devices or botanicals.
          </p>
        </div>

        <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-4">
          <Fingerprint className="w-6 h-6 text-secondary dark:text-primary" />
          <h2 className="font-display text-2xl text-on-surface">14-Day Data Purge</h2>
          <p className="text-[14px] leading-6 text-on-surface-variant">
            Shipping addresses and encrypted tracking tokens are automatically scrubbed 14 days after certified courier handoff unless retained in your Member Vault.
          </p>
        </div>
      </div>

      <div className="p-8 md:p-12 rounded-xl bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2 text-secondary dark:text-primary text-[11px] uppercase tracking-[0.16em] font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Bespoke Delivery Requests</span>
          </div>
          <h3 className="font-display text-2xl text-on-surface">
            Need Courier Hold or Pseudonym Guidance?
          </h3>
          <p className="text-sm text-on-surface-variant">
            Our private concierge advisors arrange hotel holds, signature-waived locker drops, and bespoke gift wrapping on request.
          </p>
        </div>
        <Link
          href="/concierge"
          className="px-7 py-3.5 bg-primary-container text-on-primary rounded text-xs uppercase tracking-[0.15em] font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          <span>Contact Private Concierge</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
