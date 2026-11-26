import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  alternates: { canonical: "/cookies" },
  title: "Cookie Policy | L&T Electrical Solutions Ltd",
  description: "Information about cookies and browser storage on the L&T Electrical Solutions Ltd website. No visitor analytics or advertising tracking is installed.",
};

export default function CookiesPage() {
  return <LegalPage title="Cookie Policy" path="/cookies" intro="A straightforward explanation of cookies and browser storage on this website.">
    <LegalSection title="1. What are cookies and similar technologies?">
      <p>Cookies are small files stored on your device by a website. Browser storage, tracking pixels and similar technologies can also store or access information about a visit.</p>
    </LegalSection>
    <LegalSection title="2. What does this website use?">
      <p>The website application does not currently set its own cookies or save enquiry details or preferences in local storage or session storage. There is no Google Analytics, advertising tracking, embedded map or embedded social feed installed.</p>
      <p>The enquiry form keeps your selections in memory while you use the page. It sends the form and selected attachments only when you submit it. A session cookie is not required for this form, and the application does not create a cookie to remember consent preferences.</p>
      <p>Hosting or security infrastructure may use technology necessary to deliver and protect the website. This is separate from optional visitor analytics or advertising. We will update this notice if the site&apos;s storage or tracking arrangements change.</p>
    </LegalSection>
    <LegalSection title="3. External links and email">
      <p>Google reviews and Facebook open as external websites. Those services may use cookies when you visit them, under their own policies. They are not embedded on this website.</p>
      <p>Resend delivers submitted enquiries from our server to our business inbox; it does not load a Resend tracking script into your browser. Our <Link href="/privacy">privacy policy</Link> explains how enquiry details and attachments are handled.</p>
    </LegalSection>
    <LegalSection title="4. Your choices">
      <p>You can review, block or delete cookies and stored website data through your browser&apos;s privacy settings. The current application has no optional cookies for you to enable or disable, so it does not display a cookie consent banner.</p>
      <p>If optional storage or tracking is introduced, we will explain its purpose and provide the choices required by the rules that apply at that time.</p>
    </LegalSection>
    <LegalSection title="5. Questions and updates">
      <p>The date above shows when this policy was last updated. For questions about this website, contact Liam:</p>
      <LegalContact />
    </LegalSection>
  </LegalPage>;
}
