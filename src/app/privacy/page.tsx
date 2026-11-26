import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, LegalSection } from "@/components/legal-page";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy | L&T Electrical Solutions Ltd",
  description: "How L&T Electrical Solutions Ltd handles enquiries, contact details, attachments and electrical service records, and how to exercise your privacy rights.",
};

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy" intro="How we use your information when you contact Liam, use this website or arrange electrical work.">
    <LegalSection title="1. Who is responsible for your information?">
      <p>L&amp;T Electrical Solutions Ltd is run by {business.owner}, based in Darwen, Lancashire. L&amp;T Electrical Solutions Ltd is responsible for deciding how your personal information is used for enquiries and electrical services (the data controller).</p>
      <LegalContact />
    </LegalSection>
    <LegalSection title="2. What information do we collect?">
      <ul>
        <li><strong>Website enquiries:</strong> your name, email address, project details and selected service. Your phone number, postcode or area, and attachments are optional. The form accepts up to five image or video files, with a combined limit of 4MB.</li>
        <li><strong>Emergency callback requests:</strong> your name, callback number and any optional note. These details are emailed to Liam through the same email delivery service.</li>
        <li><strong>Calls, emails and jobs:</strong> information you provide, such as contact details, the property address, access arrangements, quotations, correspondence, invoices, payment records and electrical certificates or reports where relevant.</li>
        <li><strong>Technical information:</strong> hosting and email providers may process connection and delivery information, such as IP addresses, request times and email delivery logs, to operate and protect their services.</li>
      </ul>
      <p>The website has no online payment checkout and does not ask for card details. It has no visitor analytics or advertising tracking installed. See our <Link href="/cookies">cookie policy</Link>.</p>
      <p>Please share only information needed for the job. Avoid including payment details, identity documents or unrelated people in your message, photos or videos.</p>
    </LegalSection>
    <LegalSection title="3. Why do we use it, and on what basis?">
      <ul>
        <li><strong>Steps towards a contract and performing a contract:</strong> to discuss work you request, prepare a quotation, arrange appointments and deliver agreed electrical services.</li>
        <li><strong>Legitimate interests:</strong> to answer general enquiries and business contacts, manage correspondence, keep relevant job records, protect the website and deal with complaints or claims. These interests must be balanced against your rights.</li>
        <li><strong>Legal obligations:</strong> to retain required financial records and meet applicable electrical certification or notification duties.</li>
      </ul>
      <p>The required form fields let us understand and respond to your enquiry; without them the form cannot be submitted. Optional information can help us assess the work. Submitting an enquiry does not subscribe you to marketing. This website has no newsletter sign-up or automated marketing list.</p>
    </LegalSection>
    <LegalSection title="4. How do enquiries reach us, and who receives them?">
      <p>The form sends your details and any attachments to our website server. The server uses Resend to email the enquiry to <a href={business.emailHref}>{business.email}</a>, with your email address used as the reply address. Attachments are included in that email; they are not published on the website.</p>
      <p>The website does not maintain a separate enquiry database or file-upload gallery. Copies may remain in the email delivery service, our mailbox and relevant provider backups or logs.</p>
      <p>Information may be accessed by Liam and authorised staff handling enquiries and jobs, and by our hosting and email providers as needed to operate these services. For electrical work, relevant information may also be shared with certification bodies, Building Control, accountants, insurers or legal advisers when necessary. We do not sell your personal information.</p>
    </LegalSection>
    <LegalSection title="5. Processing outside the UK">
      <p>Resend is operated by Plus Five Five, Inc. Its <a href="https://resend.com/legal/dpa" target="_blank" rel="noopener noreferrer">Data Processing Addendum</a> states that its primary processing operations are in the United States and provides contractual safeguards for UK transfers, including standard contractual clauses with the UK Addendum. Its providers are listed in its <a href="https://resend.com/legal/subprocessors" target="_blank" rel="noopener noreferrer">subprocessor list</a>.</p>
      <p>Other hosting or mailbox providers may also process information outside the UK depending on their service arrangements. Contact Liam for details of the providers and safeguards applicable to your information.</p>
    </LegalSection>
    <LegalSection title="6. How long is information kept?">
      <p>Retention depends on why a record is needed. Enquiries that do not lead to work are kept only while needed to respond, discuss a quotation or resolve related issues. For completed jobs, the relevant accounting requirements, certification needs and time limits for complaints or claims determine how long records are needed.</p>
      <p>Electrical reports are not automatically kept forever. Unnecessary personal details and attachments should be removed when no longer needed. The website does not automatically delete messages from our mailbox or the email provider; these records need to be managed separately. Provider logs and backups are subject to their own retention arrangements. Contact Liam about a particular record or to request deletion.</p>
    </LegalSection>
    <LegalSection title="7. Your rights and complaints">
      <p>Depending on the circumstances, you can ask to access or correct your information, have it deleted, restrict its use, or receive transferable data. Where processing relies on consent, you can withdraw it. Some rights have exceptions, including where records must be kept by law.</p>
      <p><strong>Your right to object:</strong> you can object to our use of your information based on legitimate interests. Contact Liam to explain your circumstances so that we can consider the objection.</p>
      <p>Contact Liam using the details above. We may need to verify your identity. Requests are normally answered within one month, subject to any permitted extension. We do not use your information for automated decisions with legal or similarly significant effects.</p>
      <p>Please contact us if you have a concern. You can also complain to the <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">Information Commissioner&apos;s Office (ICO)</a>.</p>
    </LegalSection>
    <LegalSection title="8. External websites and updates">
      <p>Google review and Facebook links take you to external websites, which handle information under their own policies. They are links rather than embedded social feeds on this site.</p>
      <p>We update this notice when the website or our handling of information changes. The date above identifies the latest revision.</p>
    </LegalSection>
  </LegalPage>;
}
