import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Mail, MapPin, Phone, Send } from "lucide-react";
import { Eyebrow } from "@/components/site-sections";
import { company } from "@/lib/company";
import { buildEnquiryUrl } from "@/lib/enquiry";
import { serviceOfferings } from "@/lib/service-offerings";

export const Route = createFileRoute("/contact-3")({
  head: () => ({
    meta: [
      { title: "Start a Technology Project | Contact R & J Group" },
      { name: "description", content: "Contact R & J Group about IT consultancy, product development, cloud, data, AI or staff augmentation. Call or prepare an email enquiry." },
      { property: "og:title", content: "Contact R & J Group | Let’s Build What’s Next" },
      { property: "og:description", content: "Bring us the challenge. We’ll help you find a practical way forward." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const url = buildEnquiryUrl({
      name: value("name"),
      email: value("email"),
      companyName: value("company"),
      service: value("service"),
      message: value("message"),
    });
    setPrepared(true);
    window.location.href = url;
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-40 -top-40 size-[700px]" aria-hidden="true" />
        <div className="site-container relative py-20 sm:py-28 lg:py-32">
          <Eyebrow>Start a conversation</Eyebrow>
          <h1 className="display-page mt-8 max-w-6xl">Bring us the problem.<br /><span className="text-primary">We’ll bring the possibilities.</span></h1>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">A new product, a complex transformation, an AI opportunity, or extra expertise for your team—tell us what you’re working towards.</p>
        </div>
      </section>

      <section className="site-container py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <div data-reveal>
              <Eyebrow>Direct contact</Eyebrow>
              <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.05em]">Talk to a real person.</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">Prefer email or a call? Use the details below. You’ll reach the people behind the work.</p>
            </div>
            <div className="mt-10 space-y-4" data-reveal>
              <a href={`mailto:${company.email}`} className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><Mail className="size-5" /></span>
                <span className="min-w-0"><span className="block text-xs text-muted-foreground">Email us</span><span className="mt-1 block break-all text-sm font-semibold">{company.email}</span></span>
                <ArrowUpRight className="ml-auto size-4 shrink-0 text-primary" />
              </a>
              <a href={company.phoneHref} className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><Phone className="size-5" /></span>
                <span><span className="block text-xs text-muted-foreground">Call us</span><span className="mt-1 block text-sm font-semibold">{company.phoneDisplay}</span></span>
                <ArrowUpRight className="ml-auto size-4 shrink-0 text-primary" />
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><MapPin className="size-5" /></span>
                <span><span className="block text-xs text-muted-foreground">Based in</span><span className="mt-1 block text-sm font-semibold">{company.location}</span></span>
              </div>
            </div>
            <div className="mt-10" data-reveal>
              <p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">Follow R & J Group</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {company.socials.map((social) => <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-muted-foreground hover:text-primary">{social.name}</a>)}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-9" data-reveal>
            <div className="flex items-start justify-between gap-6">
              <div><p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Project enquiry</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">What can we help you build?</h2></div>
              <span className="hidden size-12 items-center justify-center rounded-full bg-primary text-primary-foreground sm:flex"><Send className="size-5" /></span>
            </div>
            <form className="mt-9 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">Name<input className="field mt-2" type="text" name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
                <label className="block text-sm font-semibold">Work email<input className="field mt-2" type="email" name="email" autoComplete="email" placeholder="you@company.com" required maxLength={250} /></label>
              </div>
              <label className="block text-sm font-semibold">Company <span className="font-normal text-muted-foreground">(optional)</span><input className="field mt-2" type="text" name="company" autoComplete="organization" placeholder="Your organisation" maxLength={150} /></label>
              <label className="block text-sm font-semibold">What are you interested in?
                <select className="field mt-2" name="service" defaultValue="Product development" required>
                  <option>General enquiry</option>
                  {serviceOfferings.map((service) => <option key={service.slug}>{service.name}</option>)}
                </select>
              </label>
              <label className="block text-sm font-semibold">Tell us about the challenge<textarea className="field mt-2 min-h-36 resize-y" name="message" placeholder="A little about your goal, current situation, and what you’d like to change…" required minLength={10} maxLength={3000} /></label>
              <button type="submit" className="inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:scale-[1.02]">
                Prepare my email <ArrowUpRight className="size-4" />
              </button>
              <p className="text-xs leading-relaxed text-muted-foreground">This opens your email app with your enquiry filled in. Nothing is sent until you review and send it yourself.</p>
              {prepared && (
                <div role="status" className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-4 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <p className="text-muted-foreground">Your email app should now be open with the message ready. If it didn’t open, email <a href={`mailto:${company.email}`} className="font-semibold text-primary">{company.email}</a>.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
