import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, MapPin, Phone, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { EmergencyButton } from "@/components/emergency-button";
import { EnquirySteps } from "@/components/enquiry-steps";
import { GoogleReviewBadge, GoogleReviewsSection } from "@/components/google-reviews";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ScrollToTop } from "@/components/scroll-to-top";
import { AwardCards, AwardPhotos, EicrGraphic, ServiceMarquee, SmallJobsPhoto, TeamCards, WorkGallery } from "@/components/home-visuals";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { coverage, evChargingService, serviceAreas, services } from "@/lib/services";
import { business, homeTitle, homeDescription } from "@/lib/business";

export const metadata: Metadata = {
  title: homeTitle, description: homeDescription, alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName: business.name, locale: "en_GB", type: "website" },
};

const whyChoose = [
  ["20+ Years’ Experience", "Extensive knowledge across domestic and commercial electrical installations, repairs, inspections and upgrades."],
  ["Personal Service", "L&T Electrical Solutions Ltd is run by Liam, so you deal directly with the person carrying out your work."],
  ["Work Tailored to You", "From smaller jobs to larger projects, solutions are designed around your needs, property and budget."],
  ["Professional & Friendly", "Clear communication, straightforward advice and a respectful approach to your home or business."],
  ["Quality Workmanship", "Electrical work carried out with attention to detail and pride, whatever the size of the job."],
];
const faqItems = [
  { question: "Which areas do you cover?", answer: `L&T Electrical Solutions Ltd provides domestic and commercial electrical services throughout ${coverage}. Get in touch with your postcode to discuss a job in a nearby area.` },
  { question: "Can you help with a small electrical job?", answer: "Yes. From a socket or switch replacement to a single light fitting or outdoor lighting upgrade, Liam is happy to help. Smaller jobs receive the same care and professional approach as a complete rewire." },
  { question: "Do you provide landlord EICRs?", answer: "Yes. Liam provides landlord EICRs, domestic and commercial Electrical Installation Condition Reports, and electrical inspection and testing. He will explain the findings and discuss any recommended work with you." },
  { question: "Will I deal directly with Liam?", answer: "Yes. L&T Electrical Solutions Ltd is run by Liam, with over 20 years of electrical experience. From the initial conversation through to completing the work, you receive straightforward advice and a personal service." },
  { question: "How do I discuss a job or arrange a quote?", answer: "Call Liam on 07485 035381 or use the enquiry form below. Share your postcode, a description of the work and any useful photos. Liam can then discuss your requirements, options and budget with you." },
  { question: "How long will my electrical work take?", answer: "The time needed depends on the property, the condition of the existing installation and the scope of the job. Liam will discuss the work and practical arrangements with you before it starts." },
];
const primaryButton = "h-auto min-h-12 rounded-full bg-[#ffd33d] px-6 py-3 text-[var(--brand-navy)] hover:bg-[#ffd33d]/90 whitespace-normal text-center";
const secondaryButton = "h-auto min-h-12 rounded-full border-white/20 bg-white/6 px-6 py-3 text-white hover:bg-white/12 whitespace-normal text-center";

function SectionIntro({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return <div className="max-w-3xl">
    <p className="section-label text-[var(--brand-yellow)]">{label}</p>
    <h2 className="headline-balance mt-4 font-heading text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">{title}</h2>
    {children && <div className="mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">{children}</div>}
  </div>;
}

export default function Home() {
  return <>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="overflow-hidden outline-none">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [{ "@type": "WebPage", "@id": `${business.url}/#webpage`, url: business.url, name: homeTitle, description: homeDescription, inLanguage: "en-GB", isPartOf: { "@id": `${business.url}/#website` }, about: { "@id": `${business.url}/#electrician` } },
        { "@type": "FAQPage", mainEntity: faqItems.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }]
      }).replace(/</g, "\\u003c") }} />
      <section id="home" className="relative isolate overflow-hidden pt-24 sm:pt-28">
        <div className="hero-orb hero-orb-blue" /><div className="hero-orb hero-orb-yellow" />
        <div className="mx-auto max-w-7xl px-6 pb-14 sm:px-8 lg:pb-20">
          <Image src="/images/lt banner.jpeg" alt="L&T Electrical Solutions Ltd, domestic and commercial electricians" width={2048} height={768} sizes="(max-width: 1280px) 100vw, 1216px" preload className="relative mb-10 h-auto w-full rounded-2xl" />
          <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <div className="relative z-10 min-w-0">
              <p className="hero-badge"><Award className="size-4 shrink-0" /> Sparky of the Year 2025 &amp; 2026</p>
              <p className="mt-5 text-sm font-semibold text-[#ffd33d]">Your local electrician in Blackburn &amp; surrounding areas</p>
              <h1 className="headline-balance mt-6 font-heading text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-7xl">Electrical work <span className="text-[#ffd33d]">done properly.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">At L&amp;T Electrical Solutions Ltd, good electrical work is about more than getting the job done — it&apos;s about doing it properly.</p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">Run by Liam, with over 20 years of experience, we provide professional domestic and commercial electrical services throughout Blackburn, Darwen, Accrington, Great Harwood and surrounding areas.</p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">Whether you need a complete rewire, an EICR, new lighting, an EV charger, a consumer unit replacement or a smaller electrical job, we offer honest advice and a service tailored to your property, requirements and budget.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#contact" className={cn(buttonVariants({ size: "lg" }), primaryButton)}>Let&apos;s talk about your job <ArrowRight className="size-4 shrink-0" /></a>
                <a href={business.phoneHref} className={cn(buttonVariants({ variant: "outline", size: "lg" }), secondaryButton)}><Phone className="size-4" /> Call Liam</a>
                <EmergencyButton className="border-[#ff8a8a]/55 bg-[#ef4444] font-semibold text-white hover:border-[#ffb3b3]/70 hover:bg-[#dc2626]" />
              </div>
              <p className="mt-6 text-sm leading-7 text-white/80">Professional service. Quality workmanship. A friendly, personal approach.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["20+ years’ experience", "Deal directly with Liam", "No job too small"].map((point, index) => <div key={point} className={cn("hero-proof-card min-w-0", index === 1 && "hero-proof-card-yellow", index === 2 && "hero-proof-card-red")}>{point}</div>)}
              </div>
              <GoogleReviewBadge />
            </div>
            <a href="#soffit-lighting" className="group relative block overflow-hidden rounded-[2rem] border border-white/15">
              <Image src="/images/soffit-lighting-at-night.jpeg" alt="Warm soffit downlights illuminating a brick home after dark" width={1536} height={2048} sizes="(max-width: 1024px) 100vw, 48vw" className="aspect-[4/5] w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-6 pt-16 pb-6 font-heading text-2xl font-semibold text-white group-hover:underline">Explore soffit lighting</span>
            </a>
          </div>
        </div>
      </section>

      <ServiceMarquee />

      <section id="liam" className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:items-start">
          <div><SectionIntro label="Meet Liam" title="An experienced electrician. A personal service."><p>L&amp;T Electrical Solutions Ltd is a professional, reliable electrical contractor run by Liam, with over 20 years in the trade.</p><p className="mt-4">From the initial conversation through to completing the work, Liam provides a straightforward and personal service. Whether it&apos;s a small job around the home or a larger electrical project, the aim is always the same: good advice, quality workmanship and a customer happy with the finished result.</p></SectionIntro>
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }), primaryButton, "mt-6")}>Talk to Liam <ArrowRight className="size-4" /></a>
            <TeamCards />
          </div>
          <div className="space-y-5">
            <figure className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-white/15 bg-white/6">
              <Image src="/images/lt name change add.jpeg" alt="Name change announcement for L&T Electrical Solutions Ltd" width={1254} height={1254} sizes="(max-width: 420px) 90vw, 384px" />
              <figcaption className="p-4 text-sm leading-6">Liam and the team now trade as {business.name}. You can reach them on the same number and email address.</figcaption>
            </figure>
            <AwardPhotos /><AwardCards /></div>
        </div>
      </section>

      <section id="why-choose-us" className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-6 sm:px-8"><SectionIntro label="Why choose L&T Electrical Solutions Ltd?" title="Professional, friendly and focused on you." />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{whyChoose.map(([title, description]) => <div key={title} className="rounded-[1.8rem] border border-white/15 bg-white/6 p-6"><CheckCircle2 className="size-6 text-[#ffd33d]" /><h3 className="mt-4 font-heading text-xl font-semibold">{title}</h3><p className="mt-3 text-base leading-7 text-white/80">{description}</p></div>)}</div>
        </div>
      </section>

      <section id="services" className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-6 sm:px-8"><SectionIntro label="Domestic & commercial electrical services" title="The right help for your home or business.">From house and office rewires to smaller electrical jobs, we provide a reliable service from start to finish. Explore the services below to find out how Liam can help.</SectionIntro>
          <a href={evChargingService.href} className="mt-5 inline-flex items-center gap-2 rounded-lg py-2 text-sm font-semibold text-[#ffd33d] hover:text-white">Looking for an EV charger? Explore home charging <ArrowRight className="size-4" /></a>
          <div className="mt-10 grid gap-5 md:grid-cols-2">{services.map(service => (
            <article id={service.id} key={service.title} className="group flex scroll-mt-28 flex-col overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/6 transition-colors hover:border-[#ffd33d]/60">
              <div className="relative aspect-[16/7] overflow-hidden"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" /></div>
              <div className="flex flex-1 flex-col p-6"><h3 className="font-heading text-xl font-semibold">{service.title}</h3><p className="mt-3 text-base leading-7 text-white/80">{service.summary}</p>
                <ul className="mt-5 flex-1 space-y-3">{service.items.map(item => <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-white/90"><CheckCircle2 className="mt-1 size-4 shrink-0 text-[#ffd33d]" />{item}</li>)}</ul>
                <Link href={service.href} className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg py-2 text-sm font-semibold text-[#ffd33d] hover:text-white">{service.linkLabel} <ArrowRight className="size-4" /></Link>
              </div>
            </article>
          ))}</div>
        </div>
      </section>

      <section id="soffit-lighting" className="scroll-mt-28 py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 sm:px-8 lg:grid-cols-2">
          <Image src="/images/outdoor lighting.jpeg" alt="Downlights set into the eaves of a gabled house at dusk" width={858} height={2000} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover object-center" />
          <div><SectionIntro label="Soffit lighting" title="Bring your roofline to life after dark.">Recessed lights in the underside of the eaves cast light down the front of your home. Liam can help you choose the spacing, colour temperature and position of each fitting to suit your roofline and the areas you want to light.</SectionIntro>
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }), primaryButton, "mt-7")}>Ask Liam about soffit lighting</a>
          </div>
        </div>
      </section>

      <section id="small-jobs" className="py-14 sm:py-18"><div className="mx-auto max-w-7xl px-6 sm:px-8"><div className="grid gap-8 rounded-[2rem] border border-[#ffd33d]/30 bg-[#ffd33d]/8 p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"><SectionIntro label="No job too small" title="From a single light fitting to a complete rewire.">Need a socket replaced? A light fitting installed? Outdoor lighting upgraded? Or perhaps you&apos;re planning a full property rewire? Whatever the size of the job, L&amp;T Electrical Solutions Ltd is happy to help.</SectionIntro><div className="flex flex-col items-start gap-4"><SmallJobsPhoto /><p className="text-base leading-8 text-white/80">The same care, attention to detail and professional approach — for every job.</p><Link href="/#contact" className={cn(buttonVariants({ size: "lg" }), primaryButton)}>Get help with a small job <ArrowRight className="size-4 shrink-0" /></Link></div></div></div></section>

      <section id="eicr" className="py-14 sm:py-18"><div className="mx-auto grid max-w-7xl gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:items-center"><div className="image-frame border-white/15 bg-white/6 p-3"><EicrGraphic /></div><div><SectionIntro label="EICR Blackburn & surrounding areas" title="Clear reports. Straightforward advice.">Electrical inspection and testing for homeowners, landlords and businesses across Blackburn, Darwen, Accrington, Great Harwood and surrounding Lancashire areas.</SectionIntro><ul className="mt-6 space-y-3">{["Domestic and commercial EICRs", "Landlord EICRs", "Electrical inspection and testing", "Consumer unit inspections", "Findings explained and recommended work discussed"].map(item => <li key={item} className="flex gap-3 text-base leading-7 text-white/80"><CheckCircle2 className="mt-1 size-5 shrink-0 text-[#ffd33d]" />{item}</li>)}</ul><Link href="/eicr" className={cn(buttonVariants({ size: "lg" }), primaryButton, "mt-7")}>Explore EICRs &amp; testing <ArrowRight className="size-4" /></Link></div></div></section>

      <section id={evChargingService.id} className="scroll-mt-28 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-[#2553ff]/40 bg-gradient-to-br from-[#2553ff]/15 to-white/5 p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <SectionIntro label="EV charger installation" title="Ready to charge at home?">A dedicated charging point makes charging your electric vehicle part of everyday life. Liam installs home EV chargers across Blackburn, Darwen, Accrington, Great Harwood and surrounding Lancashire areas.</SectionIntro>
              <p className="mt-5 text-base leading-8 text-white/80">From choosing a suitable charger and position to discussing your existing electrical supply, Liam will talk through the options for your vehicle, property and budget.</p>
              <ul className="mt-5 space-y-3">{[...evChargingService.items, "Advice on charger location and your existing electrics"].map(item => <li key={item} className="flex items-start gap-3 text-sm leading-7 text-white/90"><CheckCircle2 className="mt-1 size-5 shrink-0 text-[#ffd33d]" />{item}</li>)}</ul>
              <a href="#contact" className={cn(buttonVariants({ size: "lg" }), primaryButton, "mt-7")}>Talk to Liam about an EV charger <ArrowRight className="size-4 shrink-0" /></a>
            </div>
            <div className="grid grid-cols-3 items-center gap-2 sm:gap-3">
              {[
                { src: "/images/lt car charger 1.jpeg", alt: "Home charger mounted on brick above its control box" },
                { src: "/images/lt car charger 2.jpeg", alt: "Compact black charger and cable on a rendered exterior wall" },
                { src: "/images/lt car charger new.jpeg", alt: "EV charging point fitted between two exterior meter cabinets" },
              ].map(photo => <Image key={photo.src} src={photo.src} alt={photo.alt} width={858} height={2000}
                sizes="(max-width: 1024px) 26vw, 14vw" className="h-auto w-full rounded-xl border border-white/15" />)}
            </div>
          </div>
        </div>
      </section>

      <section id="our-work" className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionIntro label="Lighting, installations & upgrades" title="A closer look at the work.">From practical improvements around the home to bespoke lighting and commercial installations, every job deserves care and attention to detail.</SectionIntro>
          <WorkGallery />
        </div>
      </section>

      <section id="areas" className="py-14 sm:py-18"><div className="mx-auto max-w-7xl px-6 sm:px-8"><SectionIntro label="Local electrical services" title="Serving Blackburn and the surrounding area.">L&amp;T Electrical Solutions Ltd proudly serves Blackburn, Darwen, Accrington and Great Harwood, as well as surrounding Lancashire areas. Every project is tailored to the individual customer, property and budget.</SectionIntro><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{serviceAreas.map(area => <div key={area} className="flex items-center gap-3 rounded-[1.5rem] border border-white/15 bg-white/6 p-5"><MapPin className="size-5 shrink-0 text-[#ffd33d]" /><h3 className="font-heading text-xl font-semibold">{area}</h3></div>)}</div><p className="mt-6 text-base leading-8 text-white/80">From a small lighting job to a complete property rewire, you can expect the same high standard of workmanship. For a job in a nearby area, send Liam your postcode.</p></div></section>

      <GoogleReviewsSection />

      <section id="faq" className="py-14 sm:py-18"><div className="mx-auto max-w-4xl px-6 sm:px-8"><SectionIntro label="Useful answers" title="Before you get in touch." /><Accordion className="mt-8">{faqItems.map(item => <AccordionItem key={item.question} className="border-white/15"><AccordionTrigger className="py-5 text-left text-base font-semibold text-white hover:text-[#ffd33d] hover:no-underline">{item.question}</AccordionTrigger><AccordionContent className="text-base leading-8 text-white/80">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>

      <EnquirySteps />

      <section id="contact" className="py-14 sm:py-18"><div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]"><div className="rounded-[2rem] border border-white/15 bg-white/6 p-7 sm:p-9"><Image src="/images/company-wordmark.webp" alt={business.name} width={909} height={182} className="mb-7 h-auto w-52 rounded-xl bg-white p-3" /><SectionIntro label="Contact Liam" title="Need an electrician? Let’s talk about your job.">Whether you&apos;ve got a small electrical job or a larger project in mind, get in touch with L&amp;T Electrical Solutions Ltd for a friendly chat about what you need.</SectionIntro><div className="mt-7 space-y-4"><a href={business.phoneHref} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/6 p-5 hover:bg-white/10"><Phone className="size-5 shrink-0 text-[#ffd33d]" /><span><span className="block text-sm text-white/75">Call Liam</span><span className="font-heading text-2xl font-semibold">{business.phone}</span></span></a><a href={business.emailHref} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/6 p-5 hover:bg-white/10"><Mail className="size-5 shrink-0 text-[#ffd33d]" /><span className="break-all text-sm sm:text-base">enquiries@lntelectricals.co.uk</span></a></div><p className="mt-6 text-sm leading-7 text-white/80">Share your postcode and a brief description of the job. You can attach photos or a short video to help explain what you need.</p><p className="mt-6 font-heading text-lg font-semibold text-[#ffd33d]">Not to shock, but only electrify.</p></div><div className="rounded-[2rem] border border-white/15 bg-white/6 p-7 sm:p-9"><h2 className="font-heading text-2xl font-semibold">Tell Liam what you have in mind</h2><p className="mt-3 mb-7 text-base leading-7 text-white/80">A few details will help Liam give you useful advice about your project.</p><ContactForm /></div></div></section>
    </main>
    <Footer /><ScrollToTop />
  </>;
}
