import type { Metadata } from "next";
import { business } from "@/lib/business";
import { LegalContact, LegalPage, LegalSection } from "@/components/legal-page";
import { coverage, evChargingService, services } from "@/lib/services";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms & Conditions | L&T Electrical Solutions Ltd",
  description: "Information about L&T Electrical Solutions Ltd quotations, electrical services, payment, workmanship, consumer cancellation rights and complaints.",
};

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" path="/terms" intro="Information about discussing and arranging electrical work with Liam. Your written quotation or job agreement sets out the details of your particular project.">
    <LegalSection title="1. About L&T Electrical Solutions Ltd and website enquiries">
      <p>L&amp;T Electrical Solutions Ltd (company number {business.companyNumber}) provides domestic and commercial electrical services across {coverage}.</p>
      <p>Sending the website form is an enquiry, not an order, payment or confirmed booking. The form&apos;s success message reports that our email service has accepted the enquiry; it does not confirm a price, appointment or response time. The work, price and timing need to be agreed with Liam.</p>
      <LegalContact />
    </LegalSection>
    <LegalSection title="2. Electrical services and scope of work">
      <p>Our services include:</p>
      <ul>{[...services, evChargingService].flatMap(service => service.items).map(item => <li key={item}>{item}</li>)}</ul>
      <p>The agreed quotation or job description identifies what is included, any inspection limitations, materials and relevant access requirements. An EICR records the condition of the installation inspected and tested; it does not include remedial work unless that work is separately agreed.</p>
    </LegalSection>
    <LegalSection title="3. Quotations, prices and changes">
      <p>Quotations are valid for 30 days unless stated otherwise. They are based on the information supplied and any inspection carried out. The quotation will explain the price, applicable taxes and any agreed additional charges.</p>
      <p>If further work is needed, Liam will discuss the scope and price before you authorise it. Any call-out charge must be explained and agreed before a chargeable visit; submitting an enquiry does not itself incur a fee.</p>
    </LegalSection>
    <LegalSection title="4. Payment">
      <p>Payment is due on completion unless agreed otherwise in writing. Larger projects may require an agreed deposit or staged payments, with the amount and timing set out before work starts.</p>
      <p>Payment can be made by bank transfer, cash or card. The website does not take payments or collect card details. For qualifying overdue business-to-business invoices, statutory interest and recovery costs may apply under the late commercial payment rules. Those rules are not applied to consumer invoices.</p>
    </LegalSection>
    <LegalSection title="5. Workmanship and your consumer rights">
      <p>Our workmanship guarantee lasts 12 months from completion and covers defects in our workmanship. It does not cover damage caused by misuse, third-party interference or normal wear and tear. Manufacturer warranties may apply to supplied components; their terms are separate.</p>
      <p>These guarantees are additional to your legal rights. Consumer services must be carried out with reasonable care and skill, as agreed and within the agreed time or a reasonable time. Where the law provides a right to repeat performance, a price reduction or another remedy, these terms do not remove it.</p>
      <p>Please contact Liam with any concern about completed work so that the issue can be assessed.</p>
    </LegalSection>
    <LegalSection title="6. Standards, certification and access">
      <p>Electrical work will meet the applicable electrical safety standards, including BS 7671 and Building Regulations where relevant. Required certificates and notifications will be provided for the work undertaken. Ask Liam for current insurance information if you need it for your project.</p>
      <p>Please provide accurate information, safe and clear access, details of known hazards and any permissions needed from an owner or landlord. Unsafe conditions or restricted access may affect the work; Liam will discuss any necessary changes with you.</p>
    </LegalSection>
    <LegalSection title="7. Cancellation and rescheduling">
      <p>Please let Liam know as early as possible if you need to cancel or reschedule; 24 hours&apos; notice helps with planning. This does not reduce any statutory cancellation right.</p>
      <p>Consumers may have a 14-day cooling-off right for contracts agreed remotely or away from business premises. For service-only contracts, the period normally starts the day after the agreement; contracts including supplied goods can have a different starting point. Where applicable, we will provide the required cancellation information and model form before you agree.</p>
      <p>To cancel, contact Liam by email, phone or another clear statement. You do not have to use a particular form. If you expressly request work during the cooling-off period, a proportionate payment for work supplied may be due where the law allows it. Loss of the right after full performance requires the legally required request and acknowledgement. Specifically requested urgent repairs have a limited exemption; additional unrelated work does not share it.</p>
      <p>Outside statutory cancellation rights, any cancellation charge must be disclosed and agreed in advance and reflect reasonable net losses, taking account of saved costs or replacement work. It is not an automatic penalty.</p>
    </LegalSection>
    <LegalSection title="8. Responsibility and complaints">
      <p>We are responsible for loss or damage for which the law makes us liable, including foreseeable loss caused by a breach of our agreement or failure to use reasonable care and skill. Nothing in these terms excludes liability for death or personal injury caused by negligence, fraud, or any liability that cannot legally be excluded, or limits your statutory consumer rights.</p>
      <p>If you have a complaint, contact Liam with the job details, what went wrong and the outcome you are seeking. Please include useful photographs if appropriate. We will consider the concern and discuss a suitable resolution. This does not prevent you from exercising your legal rights.</p>
    </LegalSection>
    <LegalSection title="9. Contact and changes to these terms">
      <LegalContact />
      <p>The date above identifies this website version. Changes to the website terms do not retrospectively alter an existing agreed contract or your statutory rights. Keep a copy of the quotation, job agreement and any cancellation information supplied for your work.</p>
    </LegalSection>
  </LegalPage>;
}
