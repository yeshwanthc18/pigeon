import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { navLinks, services } from "@/lib/site-data";
import { theme } from "@/lib/theme";

const BRAND = "#8A1538";
const BG = "#07100C";

// Existing URLs preserved. Verify that these are the company's official profiles.
const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/pigeonengg",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.32-1.96 2.69V21h-4V9.75Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/pigeonengineering",
    path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/PEPTGS",
    path: "M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.4-1.7 1.8-1.7h1.6V3.8C16.6 3.7 15.6 3.6 14.6 3.6c-2.6 0-4.3 1.6-4.3 4.4v2.5H7.5v3.3h2.8V22h3.2Z",
  },
] as const;

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
] as const;

const focusCls =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D89BAE]";

const linkCls = `inline-block max-w-full text-sm leading-6 text-white/60 [overflow-wrap:anywhere] transition-colors duration-300 hover:text-white ${focusCls}`;

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h3 className="text-sm font-semibold leading-6 text-white">{title}</h3>
      <ul className="m-0 mt-4 list-none space-y-2.5 p-0 sm:mt-5 sm:space-y-3">
        {children}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="relative w-full min-w-0 text-white"
      style={{
        backgroundColor: BG,
        backgroundImage:
          "radial-gradient(ellipse 720px 380px at 15% 0%, rgba(138,21,56,0.22), transparent 75%)",
      }}
    >
      <div className="container-pigeon mx-auto w-full min-w-0 px-5 pb-8 pt-14 sm:px-8 sm:pb-10 sm:pt-16 lg:px-10 lg:pt-20 xl:pt-24">
        {/* Mobile: 1 column. Tablet: 2 columns. Desktop: 4 flexible columns. */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-x-8 gap-y-9 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.8fr)_minmax(0,1.25fr)_minmax(0,1.1fr)] lg:gap-x-6 xl:gap-x-10">
          <div className="min-w-0 max-w-sm">
            <Link
              href="/"
              className={`group inline-flex max-w-full items-center ${focusCls}`}
            >
              <Image
                src="/images/pigeon-logo.png"
                alt="Pigeon Engineering"
                width={190}
                height={65}
                className="block h-auto w-[150px] max-w-full object-contain brightness-0 invert transition-opacity duration-300 group-hover:opacity-80"
              />
            </Link>

            <p className="mt-5 text-sm leading-7 text-white/60 [overflow-wrap:anywhere] sm:mt-6">
              People, precision and practical expertise for Qatar&apos;s
              construction, technical and service industries.
            </p>

            <Link
              href="/contact"
              className={`group mt-6 inline-flex min-h-12 max-w-full items-center justify-between gap-3 rounded-lg py-2 pl-4 pr-2 text-sm font-medium leading-5 text-white transition-colors duration-300 hover:brightness-110 sm:mt-7 ${focusCls}`}
              style={{ backgroundColor: BRAND }}
            >
              <span className="min-w-0 [overflow-wrap:anywhere]">Start a conversation</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45">
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </span>
            </Link>
          </div>

          <Column title="Explore">
            {navLinks.map((link) => (
              <li key={link.href} className="min-w-0">
                <Link href={link.href} className={linkCls}>
                  {link.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Capabilities">
            {/* No slice: every service in site-data.ts is included. */}
            {services.map((service) => (
              <li key={service.href || service.title} className="min-w-0">
                <Link href={service.href || "/services"} className={linkCls}>
                  {service.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Contact">
            <li className="min-w-0">
              <a href={`mailto:${theme.brand.email}`} className={linkCls}>
                {theme.brand.email}
              </a>
            </li>
            <li className="min-w-0">
              <a href={`tel:${theme.brand.phone}`} className={linkCls}>
                {theme.brand.phone}
              </a>
            </li>
            <li className="min-w-0 text-sm leading-6 text-white/60 [overflow-wrap:anywhere]">
              <address className="not-italic">{theme.brand.address}</address>
            </li>
          </Column>
        </div>

        {/* Bottom row: separate wrap-safe groups until the desktop has space. */}
        <div className="mt-10 grid min-w-0 grid-cols-1 items-start gap-x-8 gap-y-5 border-t border-white/10 pt-6 sm:mt-12 sm:grid-cols-2 sm:items-center sm:gap-y-6 lg:mt-16 xl:grid-cols-[minmax(0,1fr)_auto_auto] xl:gap-x-8">
          <p className="min-w-0 text-xs leading-5 text-white/55 [overflow-wrap:anywhere] sm:col-span-2 xl:col-span-1">
            © {new Date().getFullYear()} {theme.brand.legalName}. All rights reserved.
          </p>

          <nav aria-label="Footer legal links" className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
            {legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-10 max-w-full items-center text-xs leading-5 text-white/60 [overflow-wrap:anywhere] transition-colors hover:text-white ${focusCls}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ul aria-label="Social media" className="m-0 flex min-w-0 list-none flex-wrap items-center gap-2.5 p-0 sm:justify-end">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors duration-300 hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white ${focusCls}`}
                >
                  <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
