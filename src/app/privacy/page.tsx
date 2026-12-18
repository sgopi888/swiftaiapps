import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalContact } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | SwiftAIApps",
  description: "SwiftAIApps privacy policy — how we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <LegalSection title="1. Who We Are">
        <p><strong>SwiftAIApps</strong>, operated by <strong>NeuroHeart AI Labs LLC</strong>, provides AI software-as-a-service platforms (including Restaurant AI voice/messaging agents and BI analytics) as well as AI engineering services for businesses.</p>
      </LegalSection>

      <LegalSection title="2. Information We Collect">
        <p>We collect information in the following ways:</p>
        <ul>
          <li><strong>Account, Contact &amp; Inquiry Information:</strong> Name, business email, phone number, company/restaurant name, location details, and project details submitted via our website forms, demos, or direct email.</li>
          <li><strong>Billing Information:</strong> Subscription plan details and payment status. Payments are processed securely by <strong>Stripe</strong> (or another authorized processor); we do not store full payment card numbers.</li>
          <li><strong>Operational &amp; POS Data:</strong> Menu items, prices, inventory signals, order history, labor/revenue metrics, and staff user accounts synced from connected platforms (e.g., Square, Clover).</li>
          <li><strong>Guest Communications &amp; Voice Data:</strong> When an end-guest calls or messages a Customer’s AI-enabled phone number, SMS, or WhatsApp line, we may process caller ID/phone number, call audio, speech-to-text transcripts, dietary requests, order details, and feedback responses.</li>
          <li><strong>Website &amp; Technical Usage Data:</strong> Basic analytics (such as page views and session duration), IP address, browser/device type, API/credit consumption metrics, uptime logs, and diagnostic telemetry.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How We Use Your Information">
        <p>We use collected information solely to:</p>
        <ul>
          <li>Respond to inquiries, demo requests, and project requests;</li>
          <li>Provide, operate, and maintain Voice AI ordering, messaging, inventory alerts, and BI analytics;</li>
          <li>Process orders, sync menus with connected POS systems, and route notifications;</li>
          <li>Monitor usage credits, prevent fraud/abuse, and improve Service reliability and latency;</li>
          <li>Send billing notices, onboarding updates, security alerts, and support communications.</li>
        </ul>
        <p><strong>We do not sell, rent, or trade your personal information or end-guest personal information to any third party.</strong></p>
      </LegalSection>

      <LegalSection title="4. AI Model Training & Sub-Processors">
        <ul>
          <li><strong>Third-Party AI &amp; Infrastructure Sub-Processors:</strong> To deliver real-time voice, transcription, messaging, and chat functionality, call audio and text prompts may be processed by enterprise-grade third-party providers acting as our sub-processors (including cloud hosting/databases, <strong>Stripe</strong>, telephony/SMS carriers, and enterprise LLM/voice APIs).</li>
          <li><strong>No General Model Training on Customer Data:</strong> We contractually prohibit our AI sub-processors from using Customer Data to train general foundation models for other customers.</li>
          <li><strong>Anonymized Telemetry:</strong> We may generate aggregated, de-identified performance metrics (e.g., average call duration, system latency, error rates) to maintain and improve the Service.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Data Storage, Retention & Security">
        <p>We implement industry-standard technical and organizational safeguards (encryption in transit and at rest, role-based access controls, and OAuth token-based POS connections where supported). Customer Data is retained during an active subscription and for <strong>30 days</strong> post-termination to allow export, unless earlier deletion is requested or longer retention is required by law.</p>
      </LegalSection>

      <LegalSection title="6. Cookies">
        <p>Our website may use minimal session cookies required for basic functionality. We do not use advertising cookies or cross-site tracking pixels. You may disable cookies in your browser settings without affecting basic access to our informational pages.</p>
      </LegalSection>

      <LegalSection title="7. Third-Party Sites & Integrations">
        <p>Our website may link to third-party sites, and the Service may connect to third-party platforms (such as POS providers, delivery networks, and messaging channels). Those third parties have their own privacy policies governing their data practices.</p>
      </LegalSection>

      <LegalSection title="8. Your Rights">
        <p>Depending on your jurisdiction (including California, Virginia, Colorado, and similar laws), you have the right to:</p>
        <ul>
          <li>Request access to the personal data we hold about you;</li>
          <li>Request correction, export, or deletion of your personal data;</li>
          <li>Withdraw consent for future marketing communications at any time.</li>
        </ul>
        <p>To exercise any of these rights, email us at <a href="mailto:ai@swiftaiapps.com"><strong>ai@swiftaiapps.com</strong></a>. End-guests who interacted with a Customer’s restaurant AI line should contact the restaurant directly, and we will assist the Customer in fulfilling the request.</p>
      </LegalSection>

      <LegalSection title="9. Changes to This Policy">
        <p>We may update this Privacy Policy from time to time. When we do, we will update the “Last Updated” date at the top of this page. Continued use of the website or Service after changes constitutes acceptance of the revised policy.</p>
      </LegalSection>

      <LegalSection title="10. Contact Us">
        <p>For any privacy-related questions or requests:</p>
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}
