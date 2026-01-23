import { Metadata } from "next";
import { LegalLayout } from "@/components/layout/legal-layout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the GuildForger Terms of Service. Learn about your rights and responsibilities when using our roleplay community platform.",
  alternates: {
    canonical: "https://guildforger.online/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="January 21, 2026">
      <p>
        Welcome to GuildForger. These Terms of Service (&quot;Terms&quot;) govern your
        access to and use of GuildForger&apos;s website, services, and applications
        (collectively, the &quot;Service&quot;). Please read these Terms carefully before
        using the Service.
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing or using the Service, you agree to be bound by these Terms and
        our Privacy Policy. If you do not agree to these Terms, you may not access
        or use the Service.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        GuildForger is a platform that enables users to create, manage, and
        participate in online roleplay communities. The Service includes forums,
        chat systems, character management tools, virtual economies, and other
        features designed for collaborative storytelling and roleplay.
      </p>

      <h2>3. Account Registration</h2>
      <p>
        To use certain features of the Service, you must create an account. When
        creating an account, you agree to:
      </p>
      <ul>
        <li>Provide accurate, current, and complete information</li>
        <li>Maintain the security of your password and account</li>
        <li>
          Accept responsibility for all activities that occur under your account
        </li>
        <li>Notify us immediately of any unauthorized use of your account</li>
      </ul>
      <p>
        You must be at least 13 years old to create an account. If you are under
        18, you represent that you have your parent or guardian&apos;s permission to
        use the Service.
      </p>

      <h2>4. User Content</h2>
      <p>
        You retain ownership of content you create and post on the Service (&quot;User
        Content&quot;). By posting User Content, you grant GuildForger a worldwide,
        non-exclusive, royalty-free license to use, reproduce, modify, and display
        your User Content solely for the purpose of operating and providing the
        Service.
      </p>
      <p>You are solely responsible for your User Content and agree not to post content that:</p>
      <ul>
        <li>Violates any applicable law or regulation</li>
        <li>Infringes on intellectual property rights of others</li>
        <li>Contains harmful, threatening, abusive, or harassing material</li>
        <li>Contains sexually explicit content involving minors</li>
        <li>Promotes violence, discrimination, or illegal activities</li>
        <li>Contains malware, viruses, or other harmful code</li>
        <li>Impersonates another person or entity</li>
      </ul>

      <h2>5. Community Guidelines</h2>
      <p>
        Each community on GuildForger may establish its own additional rules and
        guidelines. Community administrators are responsible for moderating their
        communities and enforcing their rules. GuildForger reserves the right to
        remove content or suspend accounts that violate these Terms, regardless of
        community-specific rules.
      </p>

      <h2>6. Intellectual Property</h2>
      <p>
        The Service and its original content (excluding User Content), features,
        and functionality are owned by GuildForger and are protected by
        international copyright, trademark, patent, trade secret, and other
        intellectual property laws.
      </p>

      <h2>7. Subscriptions and Payments</h2>
      <p>
        Some features of the Service require a paid subscription. By subscribing to
        a paid plan, you agree to pay all applicable fees. Subscriptions
        automatically renew unless canceled before the renewal date. Refunds are
        provided in accordance with our refund policy.
      </p>

      <h2>8. Termination</h2>
      <p>
        We may terminate or suspend your account and access to the Service
        immediately, without prior notice or liability, for any reason, including
        if you breach these Terms. Upon termination, your right to use the Service
        will cease immediately.
      </p>

      <h2>9. Disclaimer of Warranties</h2>
      <p>
        THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF
        ANY KIND, EXPRESS OR IMPLIED. GUILDFORGER DOES NOT WARRANT THAT THE SERVICE
        WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE.
      </p>

      <h2>10. Limitation of Liability</h2>
      <p>
        IN NO EVENT SHALL GUILDFORGER BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
        SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO
        YOUR USE OF THE SERVICE.
      </p>

      <h2>11. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless GuildForger and its officers,
        directors, employees, and agents from any claims, damages, losses, or
        expenses arising from your use of the Service or violation of these Terms.
      </p>

      <h2>12. Changes to Terms</h2>
      <p>
        We reserve the right to modify these Terms at any time. We will notify you
        of material changes by posting the updated Terms on the Service and
        updating the &quot;Last updated&quot; date. Your continued use of the Service after
        such changes constitutes acceptance of the new Terms.
      </p>

      <h2>13. Governing Law</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the laws
        of the jurisdiction in which GuildForger operates, without regard to
        conflict of law principles.
      </p>

      <h2>14. Contact Us</h2>
      <p>
        If you have any questions about these Terms, please contact us at{" "}
        <a href="mailto:legal@guildforger.online">legal@guildforger.online</a>.
      </p>
    </LegalLayout>
  );
}
