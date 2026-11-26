import { ArrowRight, ExternalLink, MessageSquarePlus, Star } from "lucide-react";
import { business, googleReviewSnapshot as snapshot } from "@/lib/business";

function ReviewStars({ className }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-flex gap-1 ${className ?? ""}`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} className="size-5 fill-current" />)}</span>;
}

export function GoogleReviewBadge() {
  return <a href="#reviews" className="group mt-6 flex max-w-xl items-center justify-between gap-4 rounded-2xl border border-[#ffd33d]/45 bg-[#ffd33d]/10 px-5 py-4 transition-colors hover:border-[#ffd33d] hover:bg-[#ffd33d]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd33d]">
    <span className="min-w-0"><span className="flex flex-wrap items-center gap-x-3 gap-y-2"><ReviewStars className="text-[#ffd33d]" /><span className="text-sm font-semibold text-white">5 stars on Google</span></span><span className="mt-2 block text-sm text-white/85">{snapshot.countLabel} <span className="hidden sm:inline">· Read reviews or leave one</span></span></span>
    <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[#ffd33d] transition-transform group-hover:translate-x-1" />
  </a>;
}

export function GoogleReviewsSection() {
  return <section id="reviews" aria-labelledby="google-reviews-title" className="scroll-mt-28 py-14 sm:py-18">
    <div className="mx-auto max-w-7xl px-6 sm:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#ffd33d]/35 bg-gradient-to-br from-[#183c88] via-[#10265e] to-[#0b173c] p-6 sm:p-10 lg:p-12">
        <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full bg-[#ffd33d]/8 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:items-center lg:gap-12">
          <div className="rounded-[1.5rem] bg-white p-7 text-center text-[#0c1a4b] shadow-xl sm:p-8">
            <p className="text-sm font-semibold">Google reviews</p>
            <p className="mt-4 font-heading text-7xl font-bold leading-none" aria-label={`${snapshot.rating} out of 5 stars`}>{snapshot.rating}<span aria-hidden="true" className="ml-1 text-xl font-medium text-[#0c1a4b]/60">/ 5</span></p>
            <ReviewStars className="mt-5 text-[#e3a008]" />
            <p className="mt-4 font-heading text-xl font-semibold">5 stars on Google</p>
            <p className="mt-2 text-sm font-medium">{snapshot.countLabel}</p>
            <p className="mt-5 border-t border-[#0c1a4b]/10 pt-4 text-xs leading-5 text-[#0c1a4b]/70">Last updated <time dateTime={snapshot.updatedAt}>{snapshot.updatedLabel}</time>.<br />See Google for the latest rating and reviews.</p>
          </div>
          <div>
            <p className="section-label">Real feedback from our customers</p>
            <h2 id="google-reviews-title" className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Read our reviews.<br /><span className="text-[#ffd33d]">Share your experience.</span></h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/85">Choosing an electrician? See what customers say about their experience with Liam and L&amp;T Electrical Solutions Ltd.</p>
            <p className="mt-3 max-w-2xl text-base leading-8 text-white/85">Already had work done by Liam? We welcome your honest feedback. Your review helps other local customers decide who to call.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a href={business.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#ffd33d] px-5 py-3 text-center text-sm font-semibold text-[#0c1a4b] transition-colors hover:bg-[#ffe16d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd33d]">Read Google reviews <ExternalLink aria-hidden="true" className="size-4 shrink-0" /></a>
              <a href={business.googleWriteReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><MessageSquarePlus aria-hidden="true" className="size-4 shrink-0" /> Leave a Google review</a>
            </div>
            <p className="mt-3 text-xs leading-6 text-white/70">Both buttons open Google. You may need to sign in to leave a review.</p>
            <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-white/85 underline underline-offset-4 hover:text-[#ffd33d]">See Liam&apos;s latest work on Facebook <ExternalLink aria-hidden="true" className="size-3.5" /></a>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
