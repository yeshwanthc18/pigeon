"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone, Loader2 } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";
import { PageHeader, Reveal } from "@/components/site/animated";
import { theme } from "@/lib/theme";
import { services } from "@/lib/site-data";

// EDIT LOCATION HERE. The short share URL is for navigation, not iframe embedding.
const MAP_LINK = "https://maps.app.goo.gl/cnojbSittNy6DL9FA";
const OFFICE_ADDRESS = "Office 419, 4th Floor, Royal Plaza Mall, Al Sadd, Doha, Qatar";
const MAP_QUERY = "Pigeon Engineering Projects, Royal Plaza Mall, Al Sadd, Doha, Qatar";
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;
const FIELD = "block h-12 w-full min-w-0 rounded-none border border-[#101914]/15 bg-[#FAF9F6] px-3.5 text-sm text-[#101914] outline-none transition-colors placeholder:text-[#101914]/40 focus:border-[#8A1538] focus:ring-1 focus:ring-[#8A1538] disabled:opacity-60";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A1538]";
const CONTACT = "/api/contact";

function Field({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return <div className="min-w-0"><label htmlFor={id} className="mb-2 block text-xs font-medium text-[#101914]/80">{label}</label>{children}</div>;
}

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [service, setService] = useState("");
  const pending = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);
  const phone = theme.brand.phone;
  const email = theme.brand.email;
  const tel = `tel:${String(phone).replace(/[^\d+]/g, "")}`;

  // Service detail pages can pass ?division=... or ?service=... to this form.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("division") || params.get("service") || "";
    const match = services.find((item) => item.title.toLowerCase() === requested.toLowerCase() || item.href === requested);
    if (match) setService(match.title);
  }, []);
  useEffect(() => { if (reference) successRef.current?.focus({ preventScroll: true }); }, [reference]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    setError("");
    const form = new FormData(event.currentTarget);
    const fullName = `${String(form.get("firstName") || "").trim()} ${String(form.get("lastName") || "").trim()}`.trim();
    if (!String(form.get("firstName") || "").trim() || !String(form.get("lastName") || "").trim() || !String(form.get("message") || "").trim()) {
      setError("Please enter your name and enquiry.");
      return;
    }
    // Match the existing Neon form-server.ts contract. No database credentials in the browser.
    const data = new FormData();
    data.set("name", fullName);
    data.set("email", String(form.get("email") || "").trim());
    data.set("phone", String(form.get("phone") || "").trim());
    data.set("subject", service && service !== "other" ? service : "General enquiry");
    data.set("message", String(form.get("message") || "").trim());
    pending.current = true;
    setLoading(true);
    try {
      const response = await fetch(CONTACT, { method: "POST", body: data });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true || typeof result.submissionId !== "string" || !result.submissionId) {
        throw new Error(typeof result?.message === "string" ? result.message : "Unable to send your enquiry. Please try again.");
      }
      setReference(result.submissionId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send your enquiry. Please try again.");
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }

  const socials = [
    { label: "LinkedIn", icon: FaLinkedinIn, href: theme.brand.social.linkedin },
    { label: "Facebook", icon: FaFacebookF, href: theme.brand.social.facebook },
    { label: "Instagram", icon: FaInstagram, href: theme.brand.social.instagram },
  ].filter((item) => typeof item.href === "string" && item.href.trim() && item.href !== "https://www.facebook.com/PEPTGS");

  return (
    <main className="overflow-x-clip bg-[#F5F2EC] text-[#101914]">
      <PageHeader title="Let's Talk" subtitle="Tell us about your project, engineering requirements or manpower needs. Our team is ready to start the conversation." breadcrumb="Contact" bgImage="/videos/contact.mp4" />

      {/* One compact contact area. No duplicate contact cards or closing banner. */}
      <section className="py-10 sm:py-14 lg:py-20" aria-labelledby="contact-heading">
        <div className="container-pigeon min-w-0">
          <Reveal>
            <header className="mb-7 grid gap-4 border-b border-[#101914]/15 pb-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] md:items-end lg:mb-9">
              <div className="min-w-0">
                <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538]"><span className="h-px w-8 shrink-0 bg-[#8A1538]" />Get in touch</p>
                <h2 id="contact-heading" className="font-display text-[clamp(2.25rem,4.8vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.05em]">Let's build <span className="text-[#8A1538]">together.</span></h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-[#101914]/65 md:justify-self-end sm:text-base">Share your requirements with our team, or visit us at our Doha office to discuss your next project.</p>
            </header>
          </Reveal>

          <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] lg:gap-5">
            <div className="min-w-0 border border-[#101914]/10 bg-white p-5 sm:p-7 lg:p-8">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[#101914]/10 pb-5">
                <div><h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">Send an enquiry</h3><p className="mt-2 text-xs leading-6 text-[#101914]/60">Tell us how we can help.</p></div>
                <span className="text-xs text-[#101914]/60">* Required fields</span>
              </div>
              {reference ? (
                <div ref={successRef} tabIndex={-1} role="status" className="py-8 outline-none">
                  <CheckCircle2 size={36} strokeWidth={1.5} className="text-[#8A1538]" />
                  <h3 className="mt-5 font-display text-3xl font-medium">Thank you for reaching out.</h3>
                  <p className="mt-3 text-sm leading-7 text-[#101914]/70">Your enquiry has been received by Pigeon Engineering.</p>
                  <div className="mt-5 border border-[#101914]/10 bg-[#F5F2EC] p-4"><p className="text-[10px] font-semibold uppercase tracking-wider text-[#8A1538]">Enquiry reference</p><p className="mt-2 break-all text-xs">{reference}</p></div>
                  <button type="button" onClick={() => {setReference(""); setError("");}} className={`mt-6 inline-flex items-center gap-3 border-b border-[#8A1538] pb-2 text-sm font-medium text-[#8A1538] ${FOCUS}`}>Send another enquiry <ArrowRight size={16} /></button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} aria-busy={loading}>
                  <fieldset disabled={loading} className="grid min-w-0 gap-x-4 gap-y-5 sm:grid-cols-2">
                    <Field label="First name *" id="firstName"><input id="firstName" name="firstName" required maxLength={75} autoComplete="given-name" placeholder="First name" className={FIELD} /></Field>
                    <Field label="Last name *" id="lastName"><input id="lastName" name="lastName" required maxLength={74} autoComplete="family-name" placeholder="Last name" className={FIELD} /></Field>
                    <Field label="Email address *" id="email"><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" className={FIELD} /></Field>
                    <Field label="Phone number" id="phone"><input id="phone" name="phone" type="tel" maxLength={50} autoComplete="tel" placeholder="+974" className={FIELD} /></Field>
                    <div className="min-w-0 sm:col-span-2"><Field label="Service of interest" id="service"><select id="service" name="service" value={service} onChange={(e) => setService(e.target.value)} className={`${FIELD} pr-8`}><option value="">Choose a service (optional)</option>{services.map((item) => <option key={item.href} value={item.title}>{item.title}</option>)}<option value="other">Other / General enquiry</option></select></Field></div>
                    <div className="min-w-0 sm:col-span-2"><Field label="How can we help? *" id="message"><textarea id="message" name="message" required maxLength={5000} rows={5} placeholder="Tell us about your project or requirements..." className={`${FIELD} h-auto min-h-32 resize-y py-3`} /></Field></div>
                  </fieldset>
                  {error && <p role="alert" className="mt-4 border border-[#8A1538]/20 bg-[#FFF5F7] px-4 py-3 text-sm text-[#8A1538]">{error}</p>}
                  <button type="submit" disabled={loading} className={`group mt-6 flex min-h-12 w-full items-center justify-between gap-3 bg-[#8A1538] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#101914] disabled:cursor-wait disabled:opacity-60 ${FOCUS}`}>{loading ? "Sending enquiry…" : "Send enquiry"}{loading ? <Loader2 size={18} className="motion-safe:animate-spin" /> : <ArrowRight size={18} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />}</button>
                </form>
              )}
            </div>

            {/* Direct contacts and the map share one continuous panel. */}
            <aside id="office" className="flex min-w-0 scroll-mt-28 flex-col border border-[#101914]/10 bg-[#EFEBE3]">
              <div className="p-5 sm:p-7 lg:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A1538]">Doha, Qatar</p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight sm:text-3xl">Visit our office</h3>
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className={`mt-4 flex items-start gap-3 text-sm leading-6 text-[#101914]/75 hover:text-[#8A1538] ${FOCUS}`}><MapPin size={18} strokeWidth={1.6} className="mt-1 shrink-0 text-[#8A1538]" /><span className="min-w-0 flex-1">{OFFICE_ADDRESS}</span><ArrowUpRight size={15} className="mt-1 shrink-0 text-[#8A1538]" /></a>
                <dl className="mt-5 divide-y divide-[#101914]/10 border-y border-[#101914]/10">
                  <div className="flex min-w-0 items-start gap-3 py-3"><Phone size={17} strokeWidth={1.6} className="mt-1 shrink-0 text-[#8A1538]" /><div className="min-w-0"><dt className="text-[10px] font-medium uppercase tracking-wider text-[#101914]/55">Phone</dt><dd className="mt-1 text-sm"><a href={tel} className={`break-words hover:text-[#8A1538] ${FOCUS}`}>{phone}</a></dd></div></div>
                  <div className="flex min-w-0 items-start gap-3 py-3"><Mail size={17} strokeWidth={1.6} className="mt-1 shrink-0 text-[#8A1538]" /><div className="min-w-0"><dt className="text-[10px] font-medium uppercase tracking-wider text-[#101914]/55">Email</dt><dd className="mt-1 text-sm"><a href={`mailto:${email}`} className={`break-all hover:text-[#8A1538] ${FOCUS}`}>{email}</a></dd></div></div>
                  <div className="flex min-w-0 items-start gap-3 py-3"><Clock size={17} strokeWidth={1.6} className="mt-1 shrink-0 text-[#8A1538]" /><div className="min-w-0"><dt className="text-[10px] font-medium uppercase tracking-wider text-[#101914]/55">Working hours</dt><dd className="mt-1 whitespace-pre-line break-words text-sm leading-6">{theme.brand.hours}</dd></div></div>
                </dl>
              </div>
              <div className="relative min-h-[250px] flex-1 overflow-hidden border-y border-[#101914]/10 bg-[#E0DDD3] sm:min-h-[280px]">
                <iframe title="Pigeon Engineering office location in Doha" src={MAP_EMBED} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FAF9F6] px-5 py-4 sm:px-7 lg:px-8">
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-xs font-semibold text-[#8A1538] hover:text-[#101914] ${FOCUS}`}>Get directions <ArrowUpRight size={15} /></a>
                {socials.length > 0 && <div className="flex items-center gap-2" aria-label="Social media">{socials.map(({label, icon: Icon, href}) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`flex h-9 w-9 items-center justify-center border border-[#101914]/15 text-[#101914]/75 transition-colors hover:border-[#8A1538] hover:bg-[#8A1538] hover:text-white ${FOCUS}`}><Icon size={14} /></a>)}</div>}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
