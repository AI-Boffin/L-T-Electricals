import Image from "next/image";
import { Zap } from "lucide-react";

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
      <h3 className="font-heading text-2xl font-semibold">The team behind L&amp;T Electrical Solutions Ltd</h3>
      {[
        { name: "Liam Crooks", role: "Electrician", src: "/images/ailiam.png", alt: "Illustrated L&T Electrical Solutions Ltd portrait of Liam", description: "Over 20 years of electrical experience, straightforward advice and pride in every job. Liam is your direct contact for the work." },
        { name: "Thara Crooks", role: "Office & admin", src: "/images/thara2.png", alt: "Thara Crooks", secondSrc: "/images/thara.png", description: "Thara helps keep enquiries, the diary and follow-up organised, supporting the personal service from the first conversation." },
        { name: "Kian Duckworth", role: "Apprentice", src: "/images/apprentice-thumbs-up.webp", alt: "The apprentice giving a thumbs-up in the doorway", description: "Kian works alongside Liam, learning the trade with the same care, attention to detail and pride in quality workmanship." },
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
  { src: "/images/closeup out door lights.jpeg", title: "Exterior wall lights", alt: "Black wall lights fitted along a brick exterior" },
  { src: "/images/apprentice ladder.jpeg", title: "Working at the roofline", position: "center 29.6%", alt: "An apprentice on a ladder beside a brick gable" },
  { src: "/images/outdoor-power-installation.png", title: "Outdoor power", alt: "Outdoor socket, junction box and isolator mounted on timber cladding" },
  { src: "/images/fusebox.png", title: "Circuit protection", alt: "Consumer unit and circuit protection" },
];

export function WorkGallery() {
  return (
    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {workPhotos.map(photo => (
        <figure key={photo.src} className="group overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/6">
          <div className="relative aspect-[4/3] overflow-hidden"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ objectPosition: photo.position }} className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" /></div>
          <figcaption className="flex items-center gap-3 px-5 py-4 font-heading text-base font-semibold"><Zap className="size-5 shrink-0 text-[#ffd33d]" />{photo.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ServiceMarquee() {
  const items = ["House & office rewires", "EICRs & testing", "Consumer units", "Indoor lighting", "Soffit lighting", "Outdoor lighting", "EV chargers", "Sockets & switches", "No job too small"];
  return (
    <div className="signal-band" aria-label="Domestic and commercial electrical services">
      <div className="wire-marquee"><div className="wire-track">{[...items, ...items].map((item, index) => <div key={`${item}-${index}`} className="wire-chip" aria-hidden={index >= items.length ? true : undefined}><span className="wire-chip-dot" />{item}</div>)}</div></div>
    </div>
  );
}

export function SmallJobsPhoto() {
  return <div className="relative aspect-[3.8/1] w-full overflow-hidden rounded-xl bg-white/10"><Image src="/images/business-specs.png" alt="Consumer unit, garden room lighting and socket work shown in the L&T Electrical Solutions Ltd business graphic" width={686} height={627} sizes="(max-width: 1024px) 100vw, 40vw" className="absolute top-0 h-auto w-full max-w-none -translate-y-[43%]" /></div>;
}

export function EicrGraphic() {
  return <Image src="/images/consumer-unit-installation.png" alt="Consumer unit and metering equipment" width={407} height={505} sizes="(max-width: 1024px) 100vw, 50vw" className="h-auto w-full rounded-xl" />;
}
