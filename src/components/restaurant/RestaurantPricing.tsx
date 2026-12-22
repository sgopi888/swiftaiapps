"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock3 } from "lucide-react";
import { CONTACT_MAILTO } from "@/lib/contact";

// Stripe Payment Links. Yearly links are not created yet: until a plan has a `yearlyHref`,
// the yearly button opens an email so the request is not lost.
const BILLING_PORTAL_HREF = "https://billing.stripe.com/p/login/5kQeVfboxbat4vy8ni2B200";
const mailto = (subject: string) => `${CONTACT_MAILTO}?subject=${encodeURIComponent(subject)}`;

const planFeatures = [
  "Voice AI phone ordering",
  "Live menu pricing during the call",
  "Returning-caller recognition",
  "Order capture: name, phone, items, total, notes",
  "Manager callback requests for cakes & catering",
  "Staff dashboard with call transcripts",
  "Automatic kitchen ticket printing",
];

const plans = [
  {
    name: "Peak Hours",
    bestFor: "AI answers your phones through your busiest hours",
    monthly: "$495",
    yearly: "$5,445",
    minutes: "1,000 minutes / month",
    calls: "About 333 calls at 3 minutes each",
    coverage: "Peak-hour coverage",
    languages: "2 languages",
    cta: "Start with Peak Hours",
    popular: false,
    extras: [] as string[],
    monthlyHref: "https://buy.stripe.com/5kQeVfboxbat4vy8ni2B200",
    yearlyHref: null as string | null,
  },
  {
    name: "Extended Hours",
    bestFor: "More hours open, so more guests are answered",
    monthly: "$995",
    yearly: "$10,945",
    minutes: "3,000 minutes / month",
    calls: "About 1,000 calls at 3 minutes each",
    coverage: "Extended-hour coverage",
    languages: "4 languages",
    cta: "Start with Extended Hours",
    popular: true,
    extras: ["WhatsApp ordering", "1 AI video ad per week", "Customer management (CRM)"],
    monthlyHref: "https://buy.stripe.com/aFa00lfENdiBaTW7je2B201",
    yearlyHref: null as string | null,
  },
  {
    name: "24/7",
    bestFor: "Every call answered, any time of day",
    monthly: "$1,495",
    yearly: "$16,445",
    minutes: "6,000 minutes / month",
    calls: "About 2,000 calls at 3 minutes each",
    coverage: "24/7 coverage",
    languages: "6 languages",
    cta: "Start with 24/7",
    popular: false,
    extras: [
      "WhatsApp ordering",
      "2 AI video ads per week",
      "Customer management (CRM)",
      "Agentic social media promotion bot (to be deployed)",
    ],
    monthlyHref: "https://buy.stripe.com/3cI8wR3W57Yh7HK4722B202",
    yearlyHref: null as string | null,
  },
];

const packs = [
  {
    price: "$50",
    minutes: "100 extra minutes",
    detail: "About 33 calls at 3 minutes each",
    note: "$0.50 per minute",
    href: "https://buy.stripe.com/eVq9AV8clemF1jmbzu2B203",
  },
  {
    price: "$500",
    minutes: "1,200 extra minutes",
    detail: "About 400 calls at 3 minutes each",
    note: "20% bonus minutes · $0.42 per minute",
    href: "https://buy.stripe.com/3cI9AVdwFguN7HKbzu2B204",
  },
];

const creditRules = [
  ["1 credit = 1 minute", "Every call your AI handles uses credits. Each call is rounded up to the next whole minute."],
  ["Plan credits come first", "Your monthly plan credits are used first. They reset at the start of each billing cycle and do not roll over."],
  ["Extra credits last 12 months", "Purchased credit packs are valid for 12 months and are used after your plan credits."],
  ["Top up anytime", "Running low? Buy a credit pack at any time. You can buy more than one pack at checkout."],
  ["Cancel anytime", "Monthly plans cancel anytime before your next renewal date. Yearly plans are billed once for 12 months."],
];

export function RestaurantPricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <div className="mt-8 flex justify-center">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
          {[
            ["Monthly", false],
            ["Yearly", true],
          ].map(([label, value]) => (
            <button
              key={String(label)}
              type="button"
              aria-pressed={yearly === value}
              onClick={() => setYearly(value as boolean)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${yearly === value ? "bg-white text-[#10131a]" : "text-[#8f95a8] hover:text-white"}`}
            >
              {label}
              {value && <span className="ml-2 text-[10px] font-bold text-[#4cd7f6]">1 month free</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-5 items-stretch">
        {plans.map((plan) => {
          const href = yearly ? (plan.yearlyHref ?? mailto(`Yearly plan: ${plan.name}`)) : plan.monthlyHref;
          return (
            <article data-reveal key={plan.name} className={`glass relative flex flex-col rounded-2xl p-7 ${plan.popular ? "border-[#4d8eff]/40 shadow-[0_0_36px_rgba(77,142,255,0.14)]" : ""}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#4d8eff] to-[#a078ff] px-3 py-1 text-[10px] font-bold text-[#00285d]">Most Popular</div>
              )}
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8c909f]">{plan.name}</h3>
              <p className="mt-2 min-h-10 text-xs leading-5 text-[#8f95a8]">{plan.bestFor}</p>
              <p className="mt-5 flex items-end gap-1">
                <span className="text-4xl font-extrabold text-white">{yearly ? plan.yearly : plan.monthly}</span>
                <span className="mb-1 text-sm text-[#8c909f]">{yearly ? "/yr" : "/mo"}</span>
              </p>
              <p className="mt-1 min-h-4 text-xs text-[#4cd7f6]">{yearly ? `Pay for 11 months, get 12` : ""}</p>
              <p className="mt-3 text-sm font-semibold text-[#81e8ff]">{plan.minutes}</p>
              <p className="mt-1 text-xs leading-5 text-[#8c909f]">{plan.calls}</p>
              <ul className="mt-6 mb-7 flex flex-1 flex-col gap-2.5">
                <li className="flex items-start gap-2 text-sm font-semibold text-white"><Clock3 size={14} className="mt-1 shrink-0 text-[#4cd7f6]" />{plan.coverage}</li>
                <li className="flex items-start gap-2 text-sm font-semibold text-white"><Check size={14} className="mt-1 shrink-0 text-[#4cd7f6]" />Multilingual ordering: {plan.languages}</li>
                {[...planFeatures, ...plan.extras].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#c2c6d6]"><Check size={14} className="mt-1 shrink-0 text-[#4cd7f6]" />{f}</li>
                ))}
              </ul>
              <p className="mb-4 text-center text-xs text-[#8c909f]">
                {yearly ? "Billed yearly · minutes added monthly" : "Month-to-month · Cancel anytime"}
              </p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block rounded-xl py-3 text-center text-sm font-bold transition-all ${plan.popular ? "bg-gradient-to-r from-[#4d8eff] to-[#a078ff] text-[#00285d] shadow-[0_0_18px_rgba(77,142,255,0.22)] hover:scale-[1.03]" : "bg-white/[0.06] text-white hover:bg-white/[0.1]"}`}
              >
                {plan.cta}
              </a>
            </article>
          );
        })}
      </div>

      <h3 className="mt-16 text-2xl font-bold text-white">Purchase additional credits</h3>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#8f95a8]">Need more minutes this month? Buy a pack anytime. Packs are valid for 12 months and are used after your plan credits. You can raise the quantity at checkout.</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {packs.map((pack) => (
          <div data-reveal key={pack.price} className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
            <p className="text-3xl font-extrabold text-white">{pack.price}</p>
            <p className="mt-2 text-sm font-semibold text-[#81e8ff]">{pack.minutes}</p>
            <p className="mt-1 text-xs leading-5 text-[#8c909f]">{pack.detail}</p>
            <p className="mt-1 mb-5 text-xs leading-5 text-[#8c909f]">{pack.note}</p>
            <a
              href={pack.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto block rounded-xl border border-white/10 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/[0.06]"
            >
              Buy {pack.price} pack
            </a>
          </div>
        ))}
      </div>

      <h3 className="mt-16 text-2xl font-bold text-white">How your credit system works</h3>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {creditRules.map(([title, copy]) => (
          <div data-reveal key={title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
            <h4 className="text-sm font-semibold text-white">{title}</h4>
            <p className="mt-2 text-sm leading-6 text-[#8f95a8]">{copy}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-center text-xs leading-6 text-[#8c909f]">
        Already a customer?{" "}
        <a href={BILLING_PORTAL_HREF} target="_blank" rel="noopener noreferrer" className="text-[#adc6ff] hover:underline">Manage your billing</a>
        {" "}to update your card or cancel.
      </p>
      <p className="mt-3 text-center text-xs leading-6 text-[#8c909f]">
        Prices exclude applicable taxes. Subscriptions are governed by our{" "}
        <Link href="/pricing-terms" className="text-[#adc6ff] hover:underline">Pricing &amp; Billing Terms</Link>,{" "}
        <Link href="/terms" className="text-[#adc6ff] hover:underline">Terms of Service</Link>, and{" "}
        <Link href="/privacy" className="text-[#adc6ff] hover:underline">Privacy Policy</Link>.
      </p>
    </>
  );
}
