import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { business } from "@/lib/business";

export function LegalPage({ title, intro, path, children }: {
  title: string; intro: string; path: string; children: ReactNode;
}) {
  return <>
    <main id="main-content" className="min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[#ffd33d] hover:underline"><ArrowLeft className="size-4" /> Back to home</Link>
        <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-white/65">Last updated: <time dateTime="2026-11-26">26 November 2026</time></p>
        <p className="mt-6 text-lg leading-8 text-white/85">{intro}</p>
        <nav aria-label="Legal information" className="mt-8 flex flex-wrap gap-3">
          {[["Privacy policy", "/privacy"], ["Cookie policy", "/cookies"], ["Terms & conditions", "/terms"]].map(([label, href]) => <Link key={href} href={href} aria-current={href === path ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm ${href === path ? "border-[#ffd33d] bg-[#ffd33d] text-[#0c1a4b]" : "border-white/20 text-white/85 hover:border-[#ffd33d]"}`}>{label}</Link>)}
        </nav>
        <div className="mt-12 space-y-10 text-white/85 leading-8 [&_a]:text-[#ffd33d] [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{children}</div>
      </div>
    </main>
    <Footer />
  </>;
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="space-y-4"><h2 className="font-heading text-2xl font-semibold text-white">{title}</h2>{children}</section>;
}

export function LegalContact() {
  return <address className="space-y-1 not-italic">
    <p>{business.owner}, {business.name}</p>
    <p>Registered office: {business.registeredOffice}</p>
    <p>Email: <a href={business.emailHref}>{business.email}</a></p>
    <p>Phone: <a href={business.phoneHref}>{business.phone}</a></p>
  </address>;
}
