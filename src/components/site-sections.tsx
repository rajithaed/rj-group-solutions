import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ServiceIcon } from "./service-icon";
import { company } from "@/lib/company";
import type { ServiceOffering, ServiceSlug } from "@/lib/service-offerings";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase ${dark ? "text-paper-foreground/60" : "text-muted-foreground"}`}>
      <span className="h-px w-8 bg-primary" aria-hidden="true" />
      {children}
    </p>
  );
}

export function ServiceCard({ service, index, featured = false }: { service: ServiceOffering; index: number; featured?: boolean }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className={`service-card group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 transition duration-500 hover:-translate-y-1 hover:border-primary/60 sm:p-8 ${featured ? "md:col-span-2" : ""}`}
      data-reveal
    >
      <div className="flex items-start justify-between gap-6">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary transition duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
          <ServiceIcon slug={service.slug as ServiceSlug} className="size-6" />
        </span>
        <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">/{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="mt-12 flex flex-1 flex-col">
        <p className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">{service.eyebrow}</p>
        <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-foreground">{service.name}</h3>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{service.summary}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
          Explore service
          <ArrowUpRight className="size-4 text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function CallToAction({ title = "Ready to build what’s next?", text = "Tell us where you want to go. We’ll help you find the smartest way forward." }: { title?: string; text?: string }) {
  return (
    <section className="site-container pb-8 sm:pb-12" data-reveal>
      <div className="cta-panel relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-primary-foreground sm:px-12 sm:py-20 lg:px-20">
        <div className="cta-grid" aria-hidden="true" />
        <div className="relative z-10 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase opacity-70">Your next move</p>
            <h2 className="mt-5 max-w-4xl font-display text-4xl leading-[1.02] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl">{title}</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed opacity-75 sm:text-lg">{text}</p>
          </div>
          <Link to="/contact-3" className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-background px-7 py-4 text-sm font-bold text-foreground transition-transform duration-300 hover:scale-105">
            Start a conversation
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <a href={`mailto:${company.email}`} className="relative z-10 mt-12 inline-block border-b border-primary-foreground/30 pb-1 text-sm font-semibold">{company.email}</a>
      </div>
    </section>
  );
}
