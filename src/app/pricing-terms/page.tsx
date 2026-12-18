import Link from "next/link";
import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Pricing, Credits & Billing Terms | SwiftAIApps",
  description: "SwiftAIApps pricing, credits, and billing terms — subscriptions, usage credits, overages, cancellations, and refunds.",
};

export default function PricingTermsPage() {
  return (
    <LegalPage title="Pricing, Credits & Billing Terms">
      <p>These Pricing, Credits &amp; Billing Terms supplement the <Link href="/terms">SwiftAIApps Terms of Service</Link> and govern all paid subscriptions, free trials, usage credits, minutes, overages, cancellations, and refunds.</p>

      <LegalSection title="1. Month-to-Month Subscription Model">
        <p>1.1 <strong>No Annual Lock-In (Standard Plans).</strong> Standard online plans are billed <strong>month-to-month in advance</strong> with no annual contract commitment unless you expressly select an annual plan or execute a multi-month Order Form.</p>
        <p>1.2 <strong>No Upfront Development Fees.</strong> Unless specified in a separate Order Form, standard onboarding and configuration are included at no custom development charge.</p>
        <p>1.3 <strong>Payment Method.</strong> By subscribing via online checkout (e.g., <strong>Stripe</strong>), you authorize NeuroHeart AI Labs LLC to charge your designated credit card, debit card, or ACH account on a recurring basis each billing cycle until canceled.</p>
      </LegalSection>

      <LegalSection title="2. Included Usage Credits, Voice Minutes & Caps">
        <p>2.1 <strong>Monthly Allowances.</strong> Each plan includes a specified monthly allowance of AI usage—such as Voice AI minutes, SMS/WhatsApp message segments, or BI/API credits—as displayed on your checkout page, pricing table, or Order Form.</p>
        <p>2.2 <strong>How Usage Is Measured:</strong></p>
        <ul>
          <li><strong>Voice AI Minutes:</strong> Measured per connected call minute (rounded up to the nearest minute or as otherwise stated on your plan).</li>
          <li><strong>SMS / WhatsApp:</strong> Measured per message segment delivered or received.</li>
          <li><strong>AI Credits (Where Applicable):</strong> Measured per automated workflow, query, or order action as defined inside the dashboard.</li>
        </ul>
        <p>2.3 <strong>No Rollover.</strong> Unused monthly minutes, messages, or credits <strong>expire at the end of each billing cycle and do not roll over</strong> to the following month.</p>
      </LegalSection>

      <LegalSection title="3. Overages & Fair-Use Protection">
        <p>3.1 <strong>Overage Billing.</strong> If you exceed your plan’s included monthly allowance:</p>
        <ul>
          <li><strong>Auto-Overage Enabled:</strong> Additional usage will be billed automatically at the published overage rate on your plan (or deducted from prepaid top-up credit packs).</li>
          <li><strong>Hard Cap / Auto-Pause:</strong> If overages are disabled or no valid payment method is on file, SwiftAIApps may throttle, forward calls to your fallback restaurant number, or pause AI handling until the next billing cycle or until additional credits are added.</li>
        </ul>
        <p>3.2 <strong>Fair-Use &amp; Abuse Prevention.</strong> Even on “unlimited” or high-volume Enterprise plans, automated abuse, robocalling, spam, or abnormal traffic spikes that threaten platform stability may be rate-limited or paused pending review.</p>
      </LegalSection>

      <LegalSection title="4. Free Trials & Founding / Promotional Rates">
        <p>4.1 <strong>Free Trials.</strong> If your plan includes a free trial, you will not be charged the subscription fee until the trial ends. Unless you cancel before the trial expires, your plan converts automatically to a paid recurring subscription at the stated rate.</p>
        <p>4.2 <strong>Promotional / Founding Rates.</strong> Any locked-in founding or promotional rate remains valid only for the stated period (e.g., 12 months) while your subscription stays active and in good standing. Canceling and re-subscribing later forfeits the promotional rate.</p>
      </LegalSection>

      <LegalSection title="5. Failed Payments & Service Suspension">
        <p>If a recurring or overage payment fails, we will attempt to re-charge your payment method and notify you by email. If payment remains unresolved after a <strong>7-day grace period</strong> (or immediately for suspected fraud/chargebacks), we may suspend access to the Service—including AI phone answering, messaging, and POS order routing—until the balance is paid in full.</p>
      </LegalSection>

      <LegalSection title="6. Cancellation & Refund Policy">
        <p>6.1 <strong>Cancel Anytime.</strong> You may cancel your monthly subscription at any time through your account dashboard or by emailing <a href="mailto:ai@swiftaiapps.com"><strong>ai@swiftaiapps.com</strong></a> before your next renewal date.</p>
        <p>6.2 <strong>No Partial-Month Refunds.</strong> Cancellation stops future renewals; <strong>fees already paid for the current billing cycle, overages, and consumed credits/minutes are non-refundable.</strong> You will continue to have access through the end of the paid period.</p>
        <p>6.3 <strong>Annual Plans.</strong> Annual subscriptions are non-refundable mid-term unless otherwise required by law or stated in a signed Order Form.</p>
      </LegalSection>

      <LegalSection title="7. Taxes & Price Changes">
        <p>7.1 <strong>Taxes.</strong> All stated prices exclude applicable federal, state, or local taxes (such as sales/use taxes or telecom fees), which may be added to your invoice where required by law.</p>
        <p>7.2 <strong>Price Changes.</strong> We may change subscription or overage rates with at least <strong>30 days’ advance notice</strong> by email or dashboard notification before your next billing cycle takes effect.</p>
      </LegalSection>

      <LegalSection title="8. Billing Support">
        <p>
          Questions about invoices, credits, or cancellations:<br />
          <strong>Email:</strong> <a href="mailto:ai@swiftaiapps.com">ai@swiftaiapps.com</a><br />
          <strong>Phone:</strong> <a href="tel:+16466637747">(646) 663-7747</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
