import { Metadata } from "next";
import { LegalLayout } from "@/components/layout/legal-layout";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Learn about how GuildForger uses cookies and similar technologies. Read our Cookie Policy for details on managing your preferences.",
  alternates: {
    canonical: "https://guildforger.online/cookies",
  },
};

export default function CookiesPage() {
  return (
    <LegalLayout title="Cookie Policy" lastUpdated="January 21, 2026">
      <p>
        This Cookie Policy explains how GuildForger (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) uses
        cookies and similar technologies when you visit our website and use our
        services (collectively, the &quot;Service&quot;).
      </p>

      <h2>1. What Are Cookies?</h2>
      <p>
        Cookies are small text files that are placed on your device when you visit
        a website. They are widely used to make websites work more efficiently and
        to provide information to website owners. Cookies can be &quot;persistent&quot;
        (remaining on your device until deleted) or &quot;session&quot; cookies (deleted when
        you close your browser).
      </p>

      <h2>2. How We Use Cookies</h2>
      <p>We use cookies for the following purposes:</p>

      <h3>2.1 Essential Cookies</h3>
      <p>
        These cookies are necessary for the Service to function properly. They
        enable core functionality such as:
      </p>
      <ul>
        <li>User authentication and session management</li>
        <li>Security features and fraud prevention</li>
        <li>Remembering your preferences and settings</li>
        <li>Load balancing to ensure site performance</li>
      </ul>
      <p>
        <strong>Note:</strong> Essential cookies cannot be disabled as they are
        required for the Service to work.
      </p>

      <h3>2.2 Analytics Cookies</h3>
      <p>
        These cookies help us understand how visitors interact with the Service,
        allowing us to improve user experience. They collect information such as:
      </p>
      <ul>
        <li>Pages visited and time spent on each page</li>
        <li>How you arrived at the Service (referral source)</li>
        <li>Technical information like browser type and device</li>
        <li>Error messages and performance data</li>
      </ul>

      <h3>2.3 Functionality Cookies</h3>
      <p>
        These cookies allow the Service to remember choices you make and provide
        enhanced features:
      </p>
      <ul>
        <li>Your language and region preferences</li>
        <li>Your display settings (e.g., dark mode)</li>
        <li>Customizations you&apos;ve made to your experience</li>
      </ul>

      <h3>2.4 Marketing Cookies</h3>
      <p>
        These cookies may be set by our advertising partners to build a profile of
        your interests and show you relevant advertisements on other sites. They do
        not store personal information directly but are based on uniquely
        identifying your browser and device.
      </p>

      <h2>3. Third-Party Cookies</h2>
      <p>
        Some cookies are placed by third-party services that appear on our pages.
        We use the following third-party services:
      </p>
      <ul>
        <li>
          <strong>Plausible Analytics:</strong> For privacy-friendly site usage
          analytics (no cookies, no personal data collection)
        </li>
        <li>
          <strong>Stripe:</strong> For secure payment processing
        </li>
        <li>
          <strong>Cloudflare:</strong> For security and performance optimization
        </li>
      </ul>
      <p>
        These third parties have their own privacy policies governing their use of
        cookies.
      </p>

      <h2>4. Managing Cookies</h2>
      <p>
        You can control and manage cookies in several ways:
      </p>

      <h3>4.1 Browser Settings</h3>
      <p>
        Most browsers allow you to refuse cookies or alert you when cookies are
        being sent. The following links provide information on how to manage
        cookies in popular browsers:
      </p>
      <ul>
        <li>
          <a
            href="https://support.google.com/chrome/answer/95647"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac"
            target="_blank"
            rel="noopener noreferrer"
          >
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>

      <h3>4.2 Opt-Out Tools</h3>
      <p>
        You can opt out of targeted advertising through industry opt-out tools:
      </p>
      <ul>
        <li>
          <a
            href="https://optout.networkadvertising.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Network Advertising Initiative
          </a>
        </li>
        <li>
          <a
            href="https://optout.aboutads.info/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Digital Advertising Alliance
          </a>
        </li>
        <li>
          <a
            href="https://www.youronlinechoices.eu/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Your Online Choices (EU)
          </a>
        </li>
      </ul>

      <h2>5. Impact of Disabling Cookies</h2>
      <p>
        Please note that if you disable cookies, some features of the Service may
        not function properly. Essential cookies are required for basic
        functionality, so disabling all cookies may prevent you from using the
        Service.
      </p>

      <h2>6. Updates to This Policy</h2>
      <p>
        We may update this Cookie Policy from time to time to reflect changes in
        our practices or for other operational, legal, or regulatory reasons. We
        will notify you of any material changes by updating the &quot;Last updated&quot; date
        at the top of this policy.
      </p>

      <h2>7. Contact Us</h2>
      <p>
        If you have any questions about our use of cookies, please contact us at{" "}
        <a href="mailto:privacy@guildforger.online">privacy@guildforger.online</a>.
      </p>
    </LegalLayout>
  );
}
