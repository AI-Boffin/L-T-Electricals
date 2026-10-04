import Image from "next/image";
import { business } from "@/lib/business";
import { Award, CheckCircle2, Zap } from "lucide-react";

export function HeroServiceBoard() {
  return (
    <div className="hero-service-card !max-w-none !p-5 sm:!p-7">
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Image src="/images/logo.png" alt="L&T Electricals" width={180} height={100} className="h-auto w-36 sm:w-44" />
          <span className="rounded-xl bg-[#0c1a4b] px-4 py-2 text-center font-heading text-sm font-semibold text-white">20+ years<br /><span className="text-xs text-[#ffd33d]">of experience</span></span>
        </div>
        <h2 className="mt-5 font-heading text-3xl leading-none font-bold text-[#0c1a4b] sm:text-4xl">ELECTRICAL <span className="text-[#2553ff]">SERVICES</span></h2>
        <p className="mt-3 text-sm font-medium text-[#0c1a4b]/75">For your home, your business and the smaller jobs too.</p>
        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { src: "/images/kitchen.png", label: "Indoor lighting", alt: "Finished kitchen with under-cabinet and ambient lighting" },
            { src: "/images/house-lighting-night.png", label: "Outdoor lighting", alt: "Stone house illuminated by warm exterior lighting at night" },
            { src: "/images/ev-charger-easee.png", label: "EV chargers", alt: "Easee electric vehicle charging point installed on a brick wall" },
          ].map(photo => <figure key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#2553ff]/20 bg-[#eef4ff]">
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 28vw, (max-width: 1024px) 24vw, 15vw" className={photo.src === "/images/ev-charger-easee.png" ? "object-cover object-[center_20%]" : "object-cover"} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061335]/95 to-transparent px-2 pt-6 pb-2 text-center text-[0.6rem] leading-tight font-semibold text-white sm:text-xs">{photo.label}</figcaption>
          </figure>)}
        </div>
        <ul className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2">
          {["House & office rewires", "EICRs & landlord reports", "Consumer unit upgrades", "Indoor & outdoor lighting", "Sockets & switches", "Small electrical jobs", "EV charger installation"].map(item => (
            <li key={item} className="flex items-start gap-2 text-sm font-semibold leading-6 text-[#0c1a4b]"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2553ff]" />{item}</li>
          ))}
        </ul>
        <a href={business.phoneHref} className="mt-6 block rounded-xl bg-[#2553ff] px-4 py-3 text-center font-heading text-xl font-semibold text-white hover:bg-[#0c1a4b]">Call Liam: {business.phone}</a>
      </div>
    </div>
  );
}

export function AwardCards() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        { src: "/images/sparkyawardnew.jpeg", title: "Sparky of the Year 2025 & 2026", name: "Liam Crooks" },
        { src: "/images/aprenticeyear.jpeg", title: "Apprentice of the Year", name: "Kian Duckworth" },
      ].map(award => (
        <div key={award.src} className="rounded-[1.8rem] border border-white/15 bg-white/6 p-3 text-center">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-white/5"><Image src={award.src} alt={`${award.title} award certificate`} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-contain" /></div>
          <h3 className="mt-3 font-heading text-sm leading-6 font-semibold">{award.title}</h3>
          <p className="mt-1 text-xs font-semibold text-[#ffd33d]">{award.name}</p>
        </div>
      ))}
    </div>
  );
}

export function AwardPhotos() {
  return <div className="grid grid-cols-2 gap-3 sm:gap-4">
    {[
      { src: "/images/liam-kian-awards-2026.png", alt: "Liam and Kian holding their certificates and trophies at the 2026 awards", caption: "Celebrating the 2026 awards" },
      { src: "/images/sparky-award-2026.png", alt: "Liam Crooks’ Sparky of the Year 2026 certificate and trophy", caption: "Sparky of the Year 2026" },
    ].map(photo => <figure key={photo.src} className="overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/6 p-3">
      <div className="relative aspect-[3/5] overflow-hidden rounded-xl"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-contain" /></div>
      <figcaption className="px-1 pt-3 pb-1 text-center text-sm leading-6 font-semibold text-[#ffd33d]">{photo.caption}</figcaption>
    </figure>)}
  </div>;
}

export function TeamCards() {
  return (
    <div className="mt-8 space-y-4">
      <h3 className="font-heading text-2xl font-semibold">The team behind L&amp;T Electricals</h3>
      {[
        { name: "Liam Crooks", role: "Electrician", src: "/images/ailiam.png", alt: "Illustrated L&T Electricals portrait of Liam", description: "Over 20 years of electrical experience, straightforward advice and pride in every job. Liam is your direct contact for the work." },
        { name: "Thara Crooks", role: "Office & admin", src: "/images/thara2.png", alt: "Thara Crooks", secondSrc: "/images/thara.png", description: "Thara helps keep enquiries, the diary and follow-up organised, supporting the personal service from the first conversation." },
        { name: "Kian Duckworth", role: "Apprentice", src: "/images/kian.png", alt: "Kian Duckworth", description: "Kian works alongside Liam, learning the trade with the same care, attention to detail and pride in quality workmanship." },
      ].map(member => (
        <div key={member.name} className="flex items-start gap-4 rounded-[1.6rem] border border-white/15 bg-white/6 p-5">
          <div className="relative shrink-0">
            <div className="relative h-24 w-20 overflow-hidden rounded-xl"><Image src={member.src} alt={member.alt} fill sizes="80px" className="object-cover" /></div>
            {member.secondSrc && <div className="relative -mt-5 ml-8 h-14 w-14 overflow-hidden rounded-xl border-2 border-[#0c1a4b]"><Image src={member.secondSrc} alt="Thara Crooks, office and administration" fill sizes="56px" className="object-cover" /></div>}
          </div>
          <div><h4 className="font-heading text-xl font-semibold">{member.name}</h4><p className="mt-1 text-sm font-semibold text-[#ffd33d]">{member.role}</p><p className="mt-3 text-sm leading-7 text-white/80">{member.description}</p></div>
        </div>
      ))}
    </div>
  );
}

const workPhotos = [
  { src: "/images/kitchen.png", title: "Indoor lighting", alt: "Kitchen with indoor lighting and electrical fittings" },
  { src: "/images/consumer-unit-installation.png", title: "Consumer unit upgrades", alt: "Consumer unit installation with meter and circuit protection" },
  { src: "/images/commercial.png", title: "Commercial lighting", alt: "Bespoke linear lighting in a commercial space" },
  { src: "/images/gardenlights.png", title: "Garden & pathway lighting", alt: "Outdoor garden and pathway lighting" },
  { src: "/images/garage.png", title: "Power & installations", alt: "Electrical installation in a garage" },
  { src: "/images/exteriorhouselighting.png", title: "Exterior lighting", alt: "Exterior lighting around a home" },
  { src: "/images/house-lighting-night.png", title: "House lighting at night", alt: "Warm exterior lights illuminating a stone house after dark" },
  { src: "/images/outdoor-power-installation.png", title: "Outdoor power", alt: "Outdoor socket, junction box and isolator mounted on timber cladding" },
  { src: "/images/fusebox.png", title: "Circuit protection", alt: "Consumer unit and circuit protection" },
];

export function WorkGallery() {
  return (
    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {workPhotos.map(photo => (
        <figure key={photo.src} className="group overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/6">
          <div className="relative aspect-[4/3] overflow-hidden"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" /></div>
          <figcaption className="flex items-center gap-3 px-5 py-4 font-heading text-base font-semibold"><Zap className="size-5 shrink-0 text-[#ffd33d]" />{photo.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ServiceMarquee() {
  const items = ["House & office rewires", "EICRs & testing", "Consumer units", "Indoor lighting", "Outdoor lighting", "EV chargers", "Sockets & switches", "No job too small"];
  return (
    <div className="signal-band" aria-label="Domestic and commercial electrical services">
      <div className="wire-marquee"><div className="wire-track">{[...items, ...items].map((item, index) => <div key={`${item}-${index}`} className="wire-chip" aria-hidden={index >= items.length ? true : undefined}><span className="wire-chip-dot" />{item}</div>)}</div></div>
    </div>
  );
}

export function HeroAwardPanel() {
  return <div className="award-panel !max-w-none"><div className="award-panel-content"><Award className="mt-1 size-6 shrink-0 text-[#ffd33d]" /><div><p className="award-panel-kicker">Liam Crooks</p><h3 className="mt-2 font-heading text-xl font-semibold">Sparky of the Year 2025 &amp; 2026</h3><p className="mt-2 text-sm leading-6 text-white/80">Personal service, quality workmanship and over 20 years of electrical experience.</p></div></div></div>;
}

export function SmallJobsPhoto() {
  return <div className="relative aspect-[3.8/1] w-full overflow-hidden rounded-xl bg-white/10"><Image src="/images/business-specs.png" alt="Consumer unit, garden room lighting and socket work shown in the L&T Electricals business graphic" width={686} height={627} sizes="(max-width: 1024px) 100vw, 40vw" className="absolute top-0 h-auto w-full max-w-none -translate-y-[43%]" /></div>;
}

export function EicrGraphic() {
  return <div className="relative overflow-hidden rounded-[1.35rem]">
    <Image src="/images/eicr-reporting.png" alt="L&T Electricals EICR reporting, inspection photographs and contact details" width={648} height={655} sizes="(max-width: 1024px) 100vw, 50vw" className="h-auto w-full" />
    <p className="absolute top-[32%] left-[2%] h-[27%] w-[48%] bg-[#f8f9fa] p-1 text-[clamp(0.55rem,1.05vw,0.95rem)] leading-[1.5] text-[#0c1a4b]">An EICR checks the condition of your existing electrical installation. Liam provides inspections for homeowners, landlords and businesses, explains the findings and discusses any recommended work.</p>
  </div>;
}
