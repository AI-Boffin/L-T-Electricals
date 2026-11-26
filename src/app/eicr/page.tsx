import type { Metadata } from "next";
import { EicrGraphic } from "@/components/home-visuals";
import Link from "next/link";

import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { business } from "@/lib/business";
import { coverage, services, serviceAreas, eicrService as service } from "@/lib/services";

export function generateMetadata(): Metadata {
  const title = service.seoTitle ?? `${service.title} Blackburn & Surrounding Areas | L&T Electrical Solutions Ltd`;
  const description = "Domestic, commercial and landlord EICRs in Blackburn, Darwen, Accrington and Great Harwood. Electrical inspection and testing with clear advice from Liam.";
  const url = "/eicr";
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: service.image, alt: service.imageAlt }], type: "website", locale: "en_GB", siteName: "L&T Electrical Solutions Ltd" },
    twitter: { card: "summary_large_image", title, description, images: [service.image] },
  };
}

export default function EicrPage() {
  return <>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="pt-36 outline-none sm:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service", name: service.title,
        description: service.summary, url: `${business.url}/eicr`,
        provider: { "@id": `${business.url}/#electrician` },
        areaServed: [...serviceAreas, "Lancashire"].map(name => ({ "@type": "Place", name })),
      }).replace(/</g, "\\u003c") }} />
      <section className="mx-auto max-w-7xl px-6 pb-14 sm:px-8 sm:pb-18">
        <Link href="/#services" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#ffd33d]"><ArrowLeft className="size-4" /> All electrical services</Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-label text-[var(--brand-yellow)]">Local electrical services · 20+ years’ experience</p>
            <h1 className="headline-balance mt-5 font-heading text-4xl leading-tight font-semibold sm:text-5xl lg:text-6xl">{service.title} <span className="text-[#ffd33d]">in Blackburn &amp; surrounding areas</span></h1>
            <p className="mt-6 text-lg leading-8 text-white/80">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={business.phoneHref} className={cn(buttonVariants({ size: "lg" }), "min-h-12 h-auto rounded-full bg-[#ffd33d] px-6 py-3 text-[var(--brand-navy)] hover:bg-[#ffd33d]/90")}><Phone className="size-4" /> Call Liam: {business.phone}</a>
              <Link href="/#contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "min-h-12 h-auto rounded-full border-white/20 bg-white/6 px-6 py-3 text-white hover:bg-white/12")}>Tell Liam about your job <ArrowRight className="size-4" /></Link>
            </div>
          </div>
          <div className="image-frame border-white/15 bg-white/6 p-3"><EicrGraphic /></div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:px-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/15 bg-white/6 p-7 sm:p-9"><h2 className="font-heading text-3xl font-semibold">How Liam can help</h2><ul className="mt-6 space-y-4">{service.items.map(item => <li key={item} className="flex gap-3 text-base leading-7 text-white/80"><CheckCircle2 className="mt-1 size-5 shrink-0 text-[#ffd33d]" />{item}</li>)}</ul></div>
        <div className="rounded-[2rem] border border-white/15 bg-white/6 p-7 sm:p-9"><h2 className="font-heading text-3xl font-semibold">{service.detailTitle}</h2><p className="mt-6 text-base leading-8 text-white/80">{service.detail}</p><p className="mt-4 text-base leading-8 text-white/80">You deal directly with Liam, with work tailored to your requirements and budget and a professional, friendly approach throughout.</p></div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8"><p className="section-label text-[var(--brand-yellow)]">Our service area</p><h2 className="mt-4 font-heading text-3xl font-semibold">Local service, personal attention.</h2><p className="mt-5 max-w-3xl text-base leading-8 text-white/80">We provide EICRs and electrical testing across {coverage}. Get in touch with your postcode and a few details about your property to discuss the work.</p></section>
      <section className="mx-auto max-w-7xl px-6 pb-14 sm:px-8"><div className="rounded-[2rem] border border-[#ffd33d]/30 bg-[#ffd33d]/8 p-7 sm:p-10"><h2 className="font-heading text-3xl font-semibold sm:text-4xl">Need an electrician? Let&apos;s talk about your job.</h2><p className="mt-4 max-w-2xl text-base leading-8 text-white/80">Whether it&apos;s a small electrical job or a larger project, Liam is happy to help. Share what you need for straightforward, personal advice.</p><Link href="/#contact" className={cn(buttonVariants({ size: "lg" }), "mt-6 min-h-12 h-auto rounded-full bg-[#ffd33d] px-6 py-3 text-[var(--brand-navy)] hover:bg-[#ffd33d]/90")}>Get in touch with Liam <ArrowRight className="size-4" /></Link></div></section>
      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8"><h2 className="font-heading text-2xl font-semibold">Explore our other services</h2><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.filter(item => item.href !== "/eicr").map(item => <Link key={item.title} href={item.href} className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/6 p-4 text-sm text-white/85 hover:border-[#ffd33d]/60 hover:text-[#ffd33d]">{item.title}<ArrowRight className="size-4 shrink-0" /></Link>)}</div></section>
    </main>
    <Footer />
  </>;
}
