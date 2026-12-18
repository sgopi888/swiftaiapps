import Link from "next/link";
import type { ReactNode } from "react";

/** Shared shell for /terms, /privacy and /pricing-terms. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#e5e2e1]">
      <header className="border-b border-white/[0.06] py-4 px-6">
        <div className="max-w-[1280px] mx-auto">
          <Link href="/" className="text-xl font-extrabold grad-text">SwiftAIApps</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <p className="font-mono text-xs text-[#8c909f] uppercase tracking-widest mb-4">Legal</p>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">{title}</h1>
        <p className="text-[#8c909f] text-sm mb-12 leading-relaxed">
          Last Updated: December 18, 2026<br />
          Effective Date: December 18, 2026<br />
          Legal Entity: NeuroHeart AI Labs LLC (d/b/a SwiftAIApps)<br />
          Address: 8 The Green, STE B, Dover, DE 19901<br />
          Email: ai@swiftaiapps.com<br />
          Phone: (646) 663-7747
        </p>

        <div className="space-y-10 text-[#c2c6d6] leading-relaxed [&_strong]:text-[#e5e2e1] [&_a]:text-[#adc6ff] [&_a:hover]:underline [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:my-3 [&_ul]:space-y-2 [&_ul]:pl-2">
          {children}
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-wrap gap-x-6 gap-y-2 text-sm font-mono text-[#8c909f]">
          <Link href="/" className="hover:text-[#4cd7f6] transition-colors">← Back to Home</Link>
          <Link href="/terms" className="hover:text-[#4cd7f6] transition-colors">Terms of Service</Link>
          <Link href="/privacy" className="hover:text-[#4cd7f6] transition-colors">Privacy Policy</Link>
          <Link href="/pricing-terms" className="hover:text-[#4cd7f6] transition-colors">Pricing &amp; Billing Terms</Link>
        </div>
      </main>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-[#e5e2e1] mb-3">{title}</h2>
      {children}
    </section>
  );
}

export function LegalContact() {
  return (
    <p>
      <strong>NeuroHeart AI Labs LLC (d/b/a SwiftAIApps)</strong><br />
      8 The Green, STE B, Dover, DE 19901<br />
      Email: <a href="mailto:ai@swiftaiapps.com">ai@swiftaiapps.com</a><br />
      Phone: <a href="tel:+16466637747">(646) 663-7747</a>
    </p>
  );
}
