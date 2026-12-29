"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Images,
  Menu,
  Newspaper,
  Phone,
} from "lucide-react";

import { theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import ServicesDropdown from "./ServicesDropdown";

import { services as siteServices } from "@/lib/site-data";

const serviceImages: Record<string, string> = {
  "/services/construction": "/image/Construction Works.jpg.jpeg",
  "/services/technical-manpower": "/image/Technical Manpower .jpg.jpeg",
  "/services/hr-staffing": "/image/HR Staffing.jpg.jpeg",
  "/services/hospitality": "/image/Cleaning, Hospitality.jpg.jpeg",
  "/services/event-management": "/images/al-bayt.jpg",
  "/services/facility-management": "/image/Cleaning, Hospitality.jpg.jpeg",
  "/services/security": "/image/Security Services.jpg.jpeg",
};

const services = siteServices.map((service) => ({
  ...service,
  image: serviceImages[service.href] || "/image/Construction Works.jpg.jpeg",
}));

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Industries Served",
    href: "/sectors",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Insights",
    href: "/insights",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

// Change these routes if your gallery or blog pages use different paths.
const insightsLinks = [
  { label: "Gallery", href: "/gallery", icon: Images },
  { label: "Blogs", href: "/insights", icon: Newspaper },
];

function isInsightActive(pathname: string) {
  return insightsLinks.some(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  );
}

export function Header() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const [mobileInsightsOpen, setMobileInsightsOpen] = useState(false);

  /* ------------------------------------------------------------
     Scroll
  ------------------------------------------------------------ */

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* ------------------------------------------------------------
     Close dropdown when clicking outside
  ------------------------------------------------------------ */

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && servicesRef.current?.contains(document.activeElement)) {
        setServicesOpen(false);
        servicesTriggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ------------------------------------------------------------
     Close dropdown when route changes
  ------------------------------------------------------------ */

  useEffect(() => {
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setMobileInsightsOpen(false);
  }, [pathname]);

  const servicesActive = pathname.startsWith("/services");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "transition-all duration-500",
        "ease-[cubic-bezier(.16,1,.3,1)]",
        scrolled ? "bg-[#f6f4ef]/95 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      {/* =========================================================
          HEADER
      ========================================================= */}

      <div
        className={cn(
          "container-pigeon relative flex items-center",
          "justify-between gap-3",
          "transition-[height] duration-500",
          scrolled ? "h-[70px]" : "h-[88px]",
        )}
      >
        {/* =======================================================
            LOGO
        ======================================================= */}

        <Link
          href="/"
          aria-label="Pigeon Engineering"
          className="relative z-10 shrink-0"
        >
          <Image
            src="/images/pigeon-logo.png"
            alt="Pigeon Engineering"
            width={190}
            height={52}
            priority
            className={cn(
              "h-auto w-[145px] sm:w-[160px]",
              "transition-all duration-500",
              !scrolled && "brightness-0 invert",
            )}
          />
        </Link>

        {/* =======================================================
            DESKTOP NAVIGATION
        ======================================================= */}

        <nav aria-label="Main navigation" className="hidden h-full shrink-0 xl:block">
          <div className="flex h-full items-center gap-4 2xl:gap-6">
            {navigation.slice(0, 2).map((item) => (
              <DesktopNavItem
                key={item.href}
                {...item}
                active={pathname === item.href}
                scrolled={scrolled}
              />
            ))}

            {/* ---------------------------------------------------
                SERVICES
            --------------------------------------------------- */}

            <div
              ref={servicesRef}
              className="static flex h-full items-center"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setServicesOpen(false);
                }
              }}
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                aria-controls="services-mega-menu"
                aria-expanded={servicesOpen}
                onClick={(event) => setServicesOpen((value) => event.detail === 0 ? !value : true)}
                className={cn(
                  "group relative flex items-center gap-1.5",
                  "py-3",
                  "whitespace-nowrap text-[14px] font-bold",
                  "tracking-[0.06em] 2xl:tracking-[0.1em]",
                  "transition-colors duration-300",
                  scrolled
                    ? servicesActive || servicesOpen
                      ? "text-primary"
                      : "text-primary/60 hover:text-primary"
                    : servicesActive || servicesOpen
                      ? "text-white"
                      : "text-white/70 hover:text-white",
                )}
              >
                Divisions
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5",
                    "transition-transform duration-300",
                    servicesOpen && "rotate-180",
                  )}
                  strokeWidth={1.5}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px",
                    "bg-current transition-all duration-300",
                    servicesActive ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </button>

              {/* SERVICES MENU */}

              <ServicesDropdown
                servicesOpen={servicesOpen}
                services={services}
                onNavigate={() => setServicesOpen(false)}
              />
            </div>

            {navigation
              .slice(2)
              .map((item) =>
                item.label === "Insights" ? (
                  <InsightsDropdown
                    key={item.href}
                    pathname={pathname}
                    scrolled={scrolled}
                  />
                ) : (
                  <DesktopNavItem
                    key={item.href}
                    {...item}
                    active={pathname === item.href}
                    scrolled={scrolled}
                  />
                ),
              )}
          </div>
        </nav>

        {/* =======================================================
            RIGHT SIDE
        ======================================================= */}

        <div className="flex items-center gap-3">
          {/* Phone */}
          <a
            href={`tel:${theme.brand.phone}`}
            className={cn(
              "hidden items-center gap-2",
              "text-[11px] font-bold",
              "2xl:flex whitespace-nowrap",
              scrolled
                ? "text-primary/60 hover:text-primary"
                : "text-white/65 hover:text-white",
            )}
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />

            <span>{theme.brand.phone}</span>
          </a>

          {/* CTA */}
          <Link
            href="/find-job"
            className={cn(
              "group hidden shrink-0 whitespace-nowrap md:flex",
              "h-[44px] items-center gap-4",
              "px-5",
              "text-[10px] font-semibold uppercase rounded-lg",
              "tracking-[0.17em]",
              "transition-all duration-300",
              scrolled
                ? "bg-primary text-white hover:bg-primary/90"
                : "bg-white text-primary hover:bg-[#d5dfcf]",
            )}
          >
            <span>Find a Job</span>

            <ArrowUpRight
              className="
                h-3.5
                w-3.5
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
              strokeWidth={1.5}
            />
          </Link>

          {/* =====================================================
              MOBILE MENU
          ===================================================== */}

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation"
                className={cn(
                  "flex h-10 w-10 items-center",
                  "justify-center border",
                  "xl:hidden",
                  "transition-colors duration-300",
                  scrolled
                    ? "border-primary/15 text-primary"
                    : "border-white/25 text-white",
                )}
              >
                <Menu className="h-[19px] w-[19px]" strokeWidth={1.4} />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="
                w-full
                max-w-[400px]
                border-l
                border-primary/[0.08]
                bg-[#f6f4ef]
                p-0
              "
            >
              <div className="flex h-full min-h-0 flex-col">
                {/* Mobile logo */}
                <div
                  className="
                    flex
                    items-center
                    border-b
                    border-primary/[0.08]
                    px-6
                    py-6
                  "
                >
                  <Image
                    src="/images/pigeon-logo.png"
                    alt="Pigeon Engineering"
                    width={190}
                    height={52}
                    className="h-auto w-[155px]"
                  />
                </div>

                {/* Navigation */}
                <nav data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6">
                  <MobileLink href="/" label="Home" active={pathname === "/"} />

                  <MobileLink
                    href="/about"
                    label="About"
                    active={pathname === "/about"}
                  />

                  {/* Mobile Services */}
                  <div className="border-b border-primary/[0.08]">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((value) => !value)}
                      className={cn(
                        "flex w-full items-center",
                        "justify-between py-5",
                        "text-xl font-bold",
                        servicesActive ? "text-primary" : "text-primary/65",
                      )}
                    >
                      <span>Services</span>

                      <ChevronDown
                        className={cn(
                          "h-5 w-5",
                          "transition-transform duration-300",
                          mobileServicesOpen && "rotate-180",
                        )}
                        strokeWidth={1.3}
                      />
                    </button>

                    <div
                      className={cn(
                        "grid transition-all duration-300",
                        mobileServicesOpen
                          ? "grid-rows-[1fr] pb-4"
                          : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        {services.map((service, index) => (
                          <SheetClose asChild key={service.href}>
                            <Link
                              href={service.href}
                              className="
                                group
                                flex
                                items-center
                                gap-4
                                py-3
                                text-sm
                                text-primary/55
                                hover:text-primary
                              "
                            >
                              <span className="w-5 text-[9px] text-primary/25">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span className="flex-1">{service.title}</span>

                              <ArrowUpRight
                                className="
                                  h-3.5
                                  w-3.5
                                  opacity-0
                                  transition-all
                                  group-hover:translate-x-0.5
                                  group-hover:-translate-y-0.5
                                  group-hover:opacity-100
                                "
                                strokeWidth={1.5}
                              />
                            </Link>
                          </SheetClose>
                        ))}

                        <SheetClose asChild>
                          <Link
                            href="/services"
                            className="
                              mt-3
                              flex
                              items-center
                              gap-2
                              border-t
                              border-primary/[0.08]
                              pt-4
                              text-[9px]
                              font-semibold
                              uppercase
                              tracking-[0.18em]
                              text-primary
                            "
                          >
                            View all services
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              strokeWidth={1.5}
                            />
                          </Link>
                        </SheetClose>
                      </div>
                    </div>
                  </div>

                  {navigation.slice(2).map((item) =>
                    item.label === "Insights" ? (
                      <div
                        key={item.href}
                        className="border-b border-primary/[0.08]"
                      >
                        <button
                          type="button"
                          aria-expanded={mobileInsightsOpen}
                          aria-controls="mobile-insights-links"
                          onClick={() =>
                            setMobileInsightsOpen((value) => !value)
                          }
                          className={cn(
                            "flex w-full items-center justify-between py-5 text-xl font-bold",
                            isInsightActive(pathname)
                              ? "text-primary"
                              : "text-primary/65",
                          )}
                        >
                          Insights
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform duration-300",
                              mobileInsightsOpen && "rotate-180",
                            )}
                            strokeWidth={1.3}
                          />
                        </button>
                        <div
                          id="mobile-insights-links"
                          hidden={!mobileInsightsOpen}
                          className="pb-4"
                        >
                          {insightsLinks.map(({ label, href }) => (
                            <SheetClose asChild key={href}>
                              <Link
                                href={href}
                                onClick={() => setMobileInsightsOpen(false)}
                                className={cn(
                                  "flex items-center gap-4 py-3 pl-2 text-sm transition-colors hover:text-primary",
                                  pathname === href ||
                                    pathname.startsWith(`${href}/`)
                                    ? "text-primary"
                                    : "text-primary/55",
                                )}
                              >
                                <span className="flex-1">{label}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.5}
                                />
                              </Link>
                            </SheetClose>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <MobileLink
                        key={item.href}
                        {...item}
                        active={pathname === item.href}
                      />
                    ),
                  )}
                </nav>

                {/* Bottom contact */}
                <div
                  className="
                    border-t
                    border-primary/[0.08]
                    px-6
                    py-6
                  "
                >
                  <a
                    href={`tel:${theme.brand.phone}`}
                    className="
                      mb-5
                      flex
                      items-center
                      gap-2.5
                      text-sm
                      font-bold
                      text-primary
                    "
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.5} />

                    {theme.brand.phone}
                  </a>

                  <SheetClose asChild>
                    <Link
                      href="/find-job"
                      className="
                        group
                        flex
                        h-12
                        w-full
                        items-center
                        justify-between
                        bg-primary
                        px-5
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.18em]
                        text-white
                      "
                    >
                      <span>Find a Job</span>

                      <ArrowUpRight
                        className="
                          h-4
                          w-4
                          transition-transform
                          group-hover:-translate-y-0.5
                          group-hover:translate-x-0.5
                        "
                        strokeWidth={1.5}
                      />
                    </Link>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* =========================================================
          SCROLL DIVIDER
      ========================================================= */}

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-px",
          "transition-opacity duration-500",
          scrolled ? "bg-primary/10 opacity-100" : "opacity-0",
        )}
      />
    </header>
  );
}

/* ================================================================
   DESKTOP NAV ITEM
================================================================ */

function DesktopNavItem({
  href,
  label,
  active,
  scrolled,
}: {
  href: string;
  label: string;
  active: boolean;
  scrolled: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative whitespace-nowrap py-3",
        "text-[14px] font-bold",
        "tracking-[0.06em] 2xl:tracking-[0.1em]",
        "transition-colors duration-300",
        scrolled
          ? active
            ? "text-primary"
            : "text-primary/60 hover:text-primary"
          : active
            ? "text-white"
            : "text-white/70 hover:text-white",
      )}
    >
      {label}

      <span
        className={cn(
          "absolute bottom-0 left-0 h-px",
          "bg-current transition-all duration-300",
          active ? "w-full" : "w-0 group-hover:w-full",
        )}
      />
    </Link>
  );
}

/* ================================================================
   MOBILE NAV ITEM
================================================================ */

function MobileLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <SheetClose asChild>
      <Link
        href={href}
        className={cn(
          "group flex items-center",
          "justify-between",
          "border-b border-primary/[0.08]",
          "py-5",
          "text-xl font-bold",
          "transition-colors duration-300",
          active ? "text-primary" : "text-primary/65 hover:text-primary",
        )}
      >
        <span>{label}</span>

        <ArrowUpRight
          className={cn(
            "h-4 w-4 transition-all duration-300",
            active
              ? "opacity-100"
              : "opacity-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100",
          )}
          strokeWidth={1.5}
        />
      </Link>
    </SheetClose>
  );
}

/* Desktop Insights disclosure — independent of the Divisions dropdown. */
function InsightsDropdown({
  pathname,
  scrolled,
}: {
  pathname: string;
  scrolled: boolean;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const active = isInsightActive(pathname);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        if (root.current?.contains(document.activeElement))
          trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="desktop-insights-links"
        onClick={() => setOpen(true)}
        className={cn(
          "group relative flex items-center gap-1.5 whitespace-nowrap py-3 text-[14px] font-bold tracking-[0.06em] 2xl:tracking-[0.1em] transition-colors duration-300",
          scrolled
            ? active || open
              ? "text-primary"
              : "text-primary/60 hover:text-primary"
            : active || open
              ? "text-white"
              : "text-white/70 hover:text-white",
        )}
      >
        Insights
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-300",
            open && "rotate-180",
          )}
          strokeWidth={1.5}
        />
        <span
          className={cn(
            "absolute bottom-0 left-0 h-px bg-current transition-all duration-300",
            active || open ? "w-full" : "w-0 group-hover:w-full",
          )}
        />
      </button>
      {/* Padding bridges the hover gap; closed links are not focusable. */}
      <div
        id="desktop-insights-links"
        hidden={!open}
        className="absolute right-0 top-full z-50 w-56 max-w-[calc(100vw-2rem)] pt-3"
      >
        <div data-lenis-prevent className="max-h-[calc(100dvh-104px)] overflow-y-auto overscroll-contain border border-[#101914]/10 bg-[#f6f4ef] p-2 shadow-[0_18px_50px_-18px_rgba(16,25,20,0.28)]">
          {insightsLinks.map(({ label, href }) => {
            const selected =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={selected ? "page" : undefined}
                className={cn(
                  "group flex items-center gap-3 px-3 py-3 text-sm font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8A1538]",
                  selected
                    ? "bg-[#8A1538]/[0.08] text-[#8A1538]"
                    : "text-[#101914] hover:bg-[#8A1538]/[0.08] hover:text-[#8A1538]",
                )}
              >
                <span className="flex-1">{label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
