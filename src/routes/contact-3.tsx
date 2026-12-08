import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { Eyebrow } from "@/components/site-sections";
import { company } from "@/lib/company";
import { coreServicesDescription, serviceOfferings } from "@/lib/service-offerings";

export const Route = createFileRoute("/contact-3")({
  head: () => ({
    meta: [
      { title: "Start a Technology Project | Contact R & J Group" },
      { name: "description", content: coreServicesDescription },
      { property: "og:title", content: "Contact R & J Group | Let’s Build What’s Next" },
      { property: "og:description", content: "Bring us the challenge. We’ll help you find a practical way forward." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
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
              <p className="mt-5 leading-relaxed text-muted-foreground">Send us a WhatsApp message and tell us what you are working on.</p>
            </div>
            <div className="mt-10 space-y-4" data-reveal>
              <a href={company.whatsapp} className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><MessageCircle className="size-5" /></span>
                <span className="text-sm font-semibold">Message us on WhatsApp</span>
                <ArrowUpRight className="ml-auto size-4 shrink-0 text-primary" />
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><MapPin className="size-5" /></span>
                <span><span className="block text-xs text-muted-foreground">Based in</span><span className="mt-1 block text-sm font-semibold">{company.location}</span></span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-9" data-reveal>
            <div className="flex items-start justify-between gap-6">
              <div><p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Project enquiry</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">What can we help you build?</h2></div>
            </div>
            <p className="mt-6 leading-relaxed text-muted-foreground">Tell us what you want to deliver, what is getting in the way, and when you would like to get started.</p>
            <a href={company.whatsapp} className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-bold text-primary-foreground sm:w-auto">Start a chat on WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </>
  );
}
