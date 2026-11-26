"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { business } from "@/lib/business";
import { evChargingService } from "@/lib/services";

const navItems = [
  { label: "Meet Liam", href: "/#liam" },
  { label: "Services", href: "/#services" },
  { label: "EV chargers", href: evChargingService.href },
  { label: "Our work", href: "/#our-work" },
  { label: "EICR", href: "/eicr" },
  { label: "Areas", href: "/#areas" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

function SiteLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return navItems.map(item => <Link key={item.href} href={item.href} onClick={onNavigate} className={cn("text-sm font-medium text-white/85 hover:text-[#ffd33d]", className)}>{item.label}</Link>);
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <a href="#main-content" onClick={event => {
      const main = document.getElementById("main-content");
      if (main) {
        event.preventDefault();
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }} className="fixed top-2 left-2 z-[100] -translate-y-24 rounded-xl bg-[#ffd33d] px-5 py-3 text-[#0c1a4b] focus-visible:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Skip to content</a>
    <header className="fixed top-0 right-0 left-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8 sm:pt-6"><div className="flex items-center justify-between gap-3 rounded-full border border-white/15 bg-[#061335]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:px-5">
        <Link href="/#home" aria-label="L&T Electrical Solutions Ltd home"><BrandLogo /></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-3 xl:flex"><SiteLinks /></nav>
        <a href={business.phoneHref} className={cn(buttonVariants({ size: "lg" }), "hidden h-11 rounded-full bg-[#ffd33d] px-5 text-[#0c1a4b] hover:bg-[#ffd33d]/90 xl:inline-flex")}><Phone className="size-4" /> 07485 035381</a>
        <div className="flex items-center gap-2 xl:hidden">
        <a href={business.phoneHref} aria-label={`Call Liam on ${business.phone}`} className="inline-flex size-10 items-center justify-center rounded-full bg-[#ffd33d] text-[#0c1a4b] hover:bg-[#ffd33d]/90"><Phone className="size-4" /></a>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger render={<Button variant="outline" size="icon" className="size-10 rounded-full border-white/15 bg-white/8 text-white xl:hidden" />}><Menu className="size-5" /><span className="sr-only">Open navigation</span></SheetTrigger>
          <SheetContent side="right" className="overflow-y-auto border-l border-white/15 bg-[#0c1a4b] p-0 text-white">
            <SheetHeader className="space-y-3 border-b border-white/15 px-6 py-6"><BrandLogo /><SheetTitle className="text-white">L&T Electrical Solutions Ltd</SheetTitle><SheetDescription className="text-white/80">Professional domestic and commercial electrical services. Deal directly with Liam, with over 20 years of experience.</SheetDescription></SheetHeader>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2 px-6 py-4"><SiteLinks onNavigate={() => setMenuOpen(false)} className="rounded-2xl px-3 py-3 hover:bg-white/6" /></nav>
            <div className="mt-auto space-y-3 px-6 pb-6"><a href={business.phoneHref} className={cn(buttonVariants({ size: "lg" }), "h-11 w-full rounded-full bg-[#ffd33d] text-[#0c1a4b] hover:bg-[#ffd33d]/90")}><Phone className="size-4" /> Call Liam</a><Link href="/#contact" onClick={() => setMenuOpen(false)} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 w-full rounded-full border-white/15 bg-white/6 text-white hover:bg-white/12")}>Let&apos;s talk about your job</Link></div>
          </SheetContent>
        </Sheet>
        </div>
      </div></div>
    </header>
  </>;
}
