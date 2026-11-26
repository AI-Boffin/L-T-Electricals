import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { evChargingService, services } from "@/lib/services";
import { business } from "@/lib/business";

const legalLinks = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
];

const serviceLinks = [...services, evChargingService].map(service => ({ label: service.title, href: service.href }));

const navLinks = [
  { label: "Meet Liam", href: "/#liam" },
  { label: "Services", href: "/#services" },
  { label: "Our work", href: "/#our-work" },
  { label: "Areas we cover", href: "/#areas" },
  { label: "Read & leave reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

const { facebookUrl, googleReviewsUrl } = business;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#060d24]">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <BrandLogo />
            <p className="text-sm leading-7 text-white/70">
              <span className="text-[#ffd33d] font-semibold">Honest</span>,{" "}
              <span className="text-[#ffd33d] font-semibold">reliable</span> and{" "}
              <span className="text-[#ffd33d] font-semibold">efficient</span>{" "}
              domestic and commercial electrical services across Blackburn,
              Darwen, Accrington, Great Harwood and surrounding Lancashire areas.
              Run by Liam, with over 20 years of experience.
            </p>
            <p className="font-heading text-sm font-semibold text-[#ffd33d]">Not to shock, but only electrify.</p>
            <div className="flex gap-4 pt-1">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white/60 transition-colors hover:text-[#1877F2]"
                aria-label="Visit L&T Electrical Solutions Ltd on Facebook"
              >
                <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white/60 transition-colors hover:text-[#ea4335]"
                aria-label="Read L&T Electrical Solutions Ltd reviews on Google"
              >
                <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-6.887 4.114-4.68 0-8.5-3.87-8.5-8.5s3.82-8.5 8.5-8.5c2.19 0 4.09.81 5.58 2.22l3.23-3.23C18.66 1.25 15.69 0 12.24 0 5.58 0 0 5.58 0 12.24s5.58 12.24 12.24 12.24c6.98 0 11.6-4.91 11.6-11.82 0-.8-.08-1.57-.22-2.38H12.24z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#ffd33d]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#ffd33d]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-[#ffd33d]"
                >
                  <Phone className="size-4 text-[#ffd33d]" />
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={business.emailHref}
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-[#ffd33d]"
                >
                  <Mail className="size-4 text-[#ffd33d]" />
                  {business.email}
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-sm text-white/70">
                  <MapPin className="size-4 text-[#ffd33d]" />
                  Darwen, Lancashire
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm text-white/60">
              &copy; {currentYear} {business.name}. Registered in {business.registrationJurisdiction} under company number {business.companyNumber}.
              <br />Registered office: {business.registeredOffice}.
            </p>
            <p className="mt-1 text-xs text-white/42">
              Website by{" "}
              <a
                href="https://itboffins.com/"
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="font-medium text-white/55 hover:text-[#ffd33d]"
              >
                IT Boffins
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-white/60 transition-colors hover:text-[#ffd33d]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
