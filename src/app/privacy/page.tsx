import { Metadata } from "next";
import { LegalLayout } from "@/components/layout/legal-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how GuildForger collects, uses, and protects your personal information. Read our comprehensive Privacy Policy.",
  alternates: {
    canonical: "https://guildforger.online/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="December 7, 2026">
      <p>
        GuildForger (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your
        privacy. This Privacy Policy explains how we collect, use, disclose, and
        safeguard your information when you use our website and services
        (collectively, the &quot;Service&quot;).
      </p>

      <h2>1. Information We Collect</h2>

      <h3>1.1 Information You Provide</h3>
      <p>We collect information you provide directly to us, including:</p>
      <ul>
        <li>
          <strong>Account Information:</strong> Email address, username, password,
          and profile information when you create an account
        </li>
        <li>
          <strong>Profile Data:</strong> Avatar images, character information,
          biography, and other content you add to your profile
        </li>
        <li>
          <strong>User Content:</strong> Posts, messages, comments, and other
          content you create on the Service
        </li>
        <li>
          <strong>Communications:</strong> Information you provide when contacting
          us for support or feedback
        </li>
        <li>
          <strong>Payment Information:</strong> Billing address and payment details
          when you purchase a subscription (processed securely by our payment
          processor)
        </li>
      </ul>

      <h3>1.2 Information Collected Automatically</h3>
      <p>
        When you access the Service, we automatically collect certain information,
        including:
      </p>
      <ul>
        <li>
          <strong>Device Information:</strong> Browser type, operating system,
          device type, and unique device identifiers
        </li>
        <li>
          <strong>Log Data:</strong> IP address, access times, pages viewed, and
          referring URL
        </li>
        <li>
          <strong>Usage Information:</strong> Features used, actions taken, and
          time spent on the Service
        </li>
        <li>
          <strong>Cookies:</strong> Small data files stored on your device to
          improve your experience (see our Cookie Policy for details)
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Provide, maintain, and improve the Service</li>
        <li>Create and manage your account</li>
        <li>Process transactions and send related information</li>
        <li>Send you technical notices, updates, and support messages</li>
        <li>Respond to your comments, questions, and requests</li>
        <li>Monitor and analyze trends, usage, and activities</li>
        <li>Detect, investigate, and prevent fraudulent or unauthorized activity</li>
        <li>Personalize and improve your experience</li>
        <li>Send promotional communications (with your consent)</li>
      </ul>

      <h2>3. Information Sharing</h2>
      <p>We may share your information in the following circumstances:</p>
      <ul>
        <li>
          <strong>With Your Consent:</strong> When you explicitly agree to share
          information
        </li>
        <li>
          <strong>Service Providers:</strong> With third-party vendors who perform
          services on our behalf (hosting, payment processing, analytics),
          including Vercel (hosting of this website) and MailerLite (EU; stores
          the email address you give us in the &quot;notify me&quot; form and
          sends you our launch notification)
        </li>
        <li>
          <strong>Community Administrators:</strong> Community admins can see
          member information within their communities as necessary for moderation
        </li>
        <li>
          <strong>Legal Requirements:</strong> When required by law, legal process,
          or government request
        </li>
        <li>
          <strong>Protection of Rights:</strong> To protect the rights, property,
          or safety of GuildForger, our users, or others
        </li>
        <li>
          <strong>Business Transfers:</strong> In connection with a merger,
          acquisition, or sale of assets
        </li>
      </ul>

      <h2>4. Data Security</h2>
      <p>
        We implement appropriate technical and organizational measures to protect
        your personal information, including:
      </p>
      <ul>
        <li>Encryption of data in transit and at rest</li>
        <li>Regular security assessments and updates</li>
        <li>Access controls limiting who can access personal data</li>
        <li>Multi-tenant isolation using row-level security</li>
        <li>Regular backups and disaster recovery procedures</li>
      </ul>
      <p>
        However, no method of transmission over the Internet or electronic storage
        is 100% secure. While we strive to protect your information, we cannot
        guarantee absolute security.
      </p>

      <h2>5. Data Retention</h2>
      <p>
        We retain your information for as long as your account is active or as
        needed to provide you the Service. We may also retain certain information
        as required by law or for legitimate business purposes, such as resolving
        disputes and enforcing our agreements.
      </p>
      <p>
        When you delete your account, we will delete your personal information
        within 30 days, except where retention is required by law or for legitimate
        business purposes.
      </p>

      <h2>6. Your Rights and Choices</h2>
      <p>Depending on your location, you may have certain rights regarding your personal information:</p>
      <ul>
        <li>
          <strong>Access:</strong> Request a copy of your personal information
        </li>
        <li>
          <strong>Correction:</strong> Request correction of inaccurate information
        </li>
        <li>
          <strong>Deletion:</strong> Request deletion of your personal information
        </li>
        <li>
          <strong>Portability:</strong> Request your data in a portable format
        </li>
        <li>
          <strong>Opt-Out:</strong> Unsubscribe from marketing communications
        </li>
        <li>
          <strong>Cookie Preferences:</strong> Manage cookie settings through your
          browser
        </li>
      </ul>
      <p>
        To exercise these rights, please contact us at{" "}
        <a href="mailto:privacy@guildforger.online">privacy@guildforger.online</a>.
      </p>

      <h2>7. International Data Transfers</h2>
      <p>
        Your information may be transferred to and processed in countries other
        than your country of residence. We ensure appropriate safeguards are in
        place to protect your information when transferred internationally.
      </p>

      <h2>8. Children&apos;s Privacy</h2>
      <p>
        The Service is not intended for children under 13 years of age. We do not
        knowingly collect personal information from children under 13. If we
        discover that we have collected personal information from a child under 13,
        we will delete it promptly.
      </p>

      <h2>9. Third-Party Links</h2>
      <p>
        The Service may contain links to third-party websites or services. We are
        not responsible for the privacy practices of these third parties. We
        encourage you to review their privacy policies before providing any
        personal information.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you of
        material changes by posting the updated policy on the Service and updating
        the &quot;Last updated&quot; date. Your continued use of the Service after such
        changes constitutes acceptance of the updated policy.
      </p>

      <h2>11. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy or our privacy
        practices, please contact us at:
      </p>
      <ul>
        <li>
          Email: <a href="mailto:privacy@guildforger.online">privacy@guildforger.online</a>
        </li>
        <li>
          Address: GuildForger, [Your Address]
        </li>
      </ul>
    </LegalLayout>
  );
}
