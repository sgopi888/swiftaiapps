import Link from "next/link";
import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalContact } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | SwiftAIApps",
  description: "SwiftAIApps terms of service — the terms governing use of our website, subscriptions, and services.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <LegalSection title="1. Acceptance of Terms">
        <p>By accessing or using the SwiftAIApps website (<strong>swiftaiapps.com</strong>), clicking “I agree,” creating an account, connecting a third-party system (such as a POS or phone line), or subscribing to any SwiftAIApps platform or service (collectively, the “<strong>Service</strong>”), you (“<strong>Customer</strong>” or “<strong>you</strong>”) agree to be bound by these Terms of Service (“<strong>Terms</strong>”) and our <Link href="/pricing-terms">Pricing &amp; Billing Terms</Link> and <Link href="/privacy">Privacy Policy</Link>. If you are accepting on behalf of a company or restaurant group, you represent that you have authority to bind that entity.</p>
      </LegalSection>

      <LegalSection title="2. Services & Nature of Subscription">
        <p>2.1 <strong>SaaS Subscription Platform (Primary).</strong> SwiftAIApps offers pre-built, multi-tenant, subscription-based software-as-a-service (“SaaS”) products, including Restaurant AI (Voice AI phone ordering, SMS/WhatsApp messaging, guest concierge, inventory insights), the BI Portal, and related APIs and dashboards.</p>
        <p>2.2 <strong>No Custom Development / No Work-for-Hire.</strong> Any onboarding, menu ingestion, brand-voice tuning, POS connection, or workflow configuration provided as part of a subscription is standard Service delivery and <strong>does not constitute custom software development or “work made for hire.”</strong></p>
        <p>2.3 <strong>Custom Engineering Engagements (Where Applicable).</strong> Separate bespoke AI engineering services (such as custom enterprise copilots, RAG systems, or consulting) are governed only by a separately executed Statement of Work (“SOW”) or project agreement signed by both parties.</p>
        <p>2.4 <strong>Order Forms &amp; Online Subscriptions.</strong> Your selected plan, monthly fee, included credits/minutes, overage rates, and location limits are specified at online checkout, on our <Link href="/pricing-terms">Pricing &amp; Billing Terms</Link>, or in an executed Order Form. If a signed Order Form conflicts with these Terms, the Order Form controls for that subscription.</p>
      </LegalSection>

      <LegalSection title="3. Website & Acceptable Use">
        <p>You may use the website and Service for lawful purposes only. You agree not to:</p>
        <ul>
          <li>Violate any applicable local, national, or international laws or regulations;</li>
          <li>Attempt to gain unauthorized access to any part of the Service, infrastructure, prompts, or underlying models;</li>
          <li>Reverse engineer, scrape, resell, or copy the Service to build a competing product;</li>
          <li>Transmit unsolicited or unauthorized advertising, spam, or unlawful calls/messages;</li>
          <li>Restrict or inhibit anyone else’s use or enjoyment of the website or Service.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Intellectual Property">
        <p>4.1 <strong>Our Intellectual Property.</strong> As between the parties, <strong>NeuroHeart AI Labs LLC</strong> retains all right, title, and interest (including all copyrights, patents, trade secrets, trademarks, and other IP rights) in and to the website, the Service, software, code, AI models, prompts, orchestration pipelines, voice workflows, BI Portal, documentation, and <strong>all improvements, modifications, fine-tuning, templates, or derivative works</strong>—even if created using feedback, menu structures, or use cases suggested by Customer.</p>
        <p>4.2 <strong>Feedback.</strong> If you submit ideas, suggestions, or feedback regarding the Service, you grant us a perpetual, irrevocable, royalty-free right to use them without restriction or compensation.</p>
        <p>4.3 <strong>Customer Data.</strong> Customer retains all ownership rights to its menus, pricing, branding, store locations, order records, and end-guest information (“<strong>Customer Data</strong>”). You grant us a limited, non-exclusive license to host, process, transmit, and display Customer Data solely as necessary to provide, maintain, secure, and support the Service.</p>
      </LegalSection>

      <LegalSection title="5. Confidentiality">
        <p>Any non-public business information, project requirements, menus, or technical details shared with SwiftAIApps during inquiry or subscription use will be treated as confidential and will not be disclosed to third parties except as necessary to deliver the Service (e.g., to authorized sub-processors) or as required by law. Formal enterprise engagements may include a separate mutual non-disclosure agreement (NDA).</p>
      </LegalSection>

      <LegalSection title="6. AI Output Disclaimers & Hospitality Responsibilities">
        <p>6.1 <strong>AI Accuracy.</strong> The Service uses proprietary and third-party artificial intelligence models to answer calls, transcribe orders, generate shift briefs, and suggest inventory or guest actions. AI outputs may occasionally contain errors, omissions, or misunderstandings (“hallucinations”).</p>
        <p>6.2 <strong>Allergens, Pricing &amp; Order Verification.</strong> Customer is solely responsible for verifying the accuracy of synced menus, prices, taxes, operating hours, <strong>food allergen/dietary information</strong>, and promotional offers. <strong>The Service is not a substitute for human oversight regarding food allergies, dietary restrictions, or health/safety compliance.</strong></p>
        <p>6.3 <strong>Call Recording &amp; Messaging Consent (TCPA / State Laws).</strong> Where Voice AI records or transcribes calls, or sends automated SMS/WhatsApp follow-ups and marketing messages, <strong>Customer is solely responsible for ensuring required end-guest disclosures and opt-in consents</strong> (including all-party call-recording announcements and TCPA/CTIA SMS opt-out compliance).</p>
      </LegalSection>

      <LegalSection title="7. Third-Party Integrations & Links">
        <p>The Service may connect to third-party platforms (e.g., Square, Clover, delivery providers, reservation systems, Stripe, telephony carriers, and LLM/voice providers), and our website may link to third-party sites. We are not responsible for outages, rate limits, API changes, pricing changes, or data errors caused by third-party services outside our control.</p>
      </LegalSection>

      <LegalSection title="8. Data Export & Termination">
        <p>Upon cancellation or termination, Customer may export its available Customer Data (such as order logs and guest lists) in standard format for <strong>30 days</strong> following the effective termination date. After 30 days, we may delete Customer Data from active production systems in accordance with our data retention schedule and applicable law.</p>
      </LegalSection>

      <LegalSection title="9. Disclaimers & Limitation of Liability">
        <p>9.1 <strong>As-Is.</strong> Except as expressly stated in a signed Enterprise SLA, the website and Service are provided <strong>“AS IS” and “AS AVAILABLE”</strong> without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, or uninterrupted/error-free operation.</p>
        <p>9.2 <strong>Exclusion of Damages.</strong> To the maximum extent permitted by law, neither party will be liable for any indirect, incidental, special, consequential, or punitive damages, including lost profits, lost orders, or reputational harm.</p>
        <p>9.3 <strong>Liability Cap.</strong> Our total cumulative liability arising out of or relating to these Terms or the Service will not exceed the <strong>total fees actually paid by Customer to us in the twelve (12) months</strong> preceding the event giving rise to the claim (or $250 if no fees were paid).</p>
      </LegalSection>

      <LegalSection title="10. Changes to Terms">
        <p>We may modify these Terms from time to time by posting an updated version with a new “Last Updated” date. Material changes affecting active paid subscriptions will be communicated with reasonable advance notice (typically 30 days via email or dashboard notice). Continued use of the Service after changes take effect constitutes acceptance.</p>
      </LegalSection>

      <LegalSection title="11. Governing Law & Dispute Resolution">
        <p>These Terms are governed by the laws of the <strong>State of Delaware</strong>, without regard to conflict-of-laws principles. Any dispute not resolved informally within 30 days shall be resolved exclusively by <strong>binding arbitration</strong> administered by the American Arbitration Association (AAA) on an individual basis (no class actions or class arbitrations), conducted remotely or in Delaware.</p>
      </LegalSection>

      <LegalSection title="12. Contact">
        <p>For questions about these Terms of Service, contact us at:</p>
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}
