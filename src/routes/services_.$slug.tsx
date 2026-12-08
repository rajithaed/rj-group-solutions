import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ChevronRight } from "lucide-react";
import { CallToAction, Eyebrow } from "@/components/site-sections";
import { ServiceIcon } from "@/components/service-icon";
import { getServiceOffering, serviceOfferings, type ServiceSlug } from "@/lib/service-offerings";

export const Route = createFileRoute("/services_/$slug")({
  beforeLoad: ({ params }) => {
    if (params.slug === "data") {
      throw redirect({ to: "/services/$slug", params: { slug: "ai" }, statusCode: 301 });
    }
    if (params.slug === "it-consultancy") {
      throw redirect({ to: "/services", statusCode: 301 });
    }
    if (!getServiceOffering(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const service = getServiceOffering(params.slug);
    const title = service ? `${service.name} Services | R & J Group` : "Service not found | R & J Group";
    const description = service?.description ?? "The requested service could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ServiceNotFound,
  component: ServiceDetailPage,
});

function ServiceNotFound() {
  return (
    <div className="site-container flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-primary">Service not found</p>
      <h1 className="mt-6 font-display text-5xl font-semibold tracking-[-0.055em]">Let’s find the right expertise.</h1>
      <Link to="/services" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"><ArrowLeft className="size-4" /> View all services</Link>
    </div>
  );
}

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const service = getServiceOffering(slug);
  if (!service) return null;
  const serviceIndex = serviceOfferings.findIndex((item) => item.slug === service.slug);
  const nextService = serviceOfferings[(serviceIndex + 1) % serviceOfferings.length]!;

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute -right-40 -top-40 size-[700px]" aria-hidden="true" />
        <div className="site-container relative py-14 sm:py-20 lg:py-24">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
            <Link to="/services" className="hover:text-primary">Services</Link><ChevronRight className="size-3" aria-hidden="true" /><span className="text-foreground">{service.name}</span>
          </nav>
          <div className="mt-12 grid items-end gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <Eyebrow>{service.eyebrow}</Eyebrow>
              <h1 className="display-page mt-7 max-w-5xl">{service.name}<span className="text-primary">.</span></h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{service.description}</p>
            </div>
            <div className="hidden size-44 items-center justify-center rounded-[2.5rem] border border-primary/30 bg-card text-primary lg:flex">
              <ServiceIcon slug={service.slug as ServiceSlug} className="size-20" />
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {service.areas.map((area) => <span key={area} className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground">{area}</span>)}
          </div>
        </div>
      </section>

      <section className="bg-paper text-paper-foreground">
        <div className="site-container grid gap-10 py-20 sm:py-28 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <div data-reveal><Eyebrow dark>Our approach</Eyebrow></div>
          <div data-reveal>
            <h2 className="font-display text-3xl leading-[1.15] font-semibold tracking-[-0.045em] sm:text-5xl">{service.statement}</h2>
            <Link to="/contact-3" reloadDocument className="mt-10 inline-flex items-center gap-2 border-b border-paper-foreground/30 pb-2 text-sm font-bold">Discuss your project <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="site-container py-24 sm:py-32">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end" data-reveal>
          <div>
            <Eyebrow>What we can help with</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">Capability that connects.</h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground lg:justify-self-end">Focused expertise, shaped around your context and delivered in a way that works for your team.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {service.capabilities.map((capability, index) => (
            <div key={capability.title} className="rounded-3xl border border-border bg-card p-7 sm:p-9" data-reveal>
              <span className="font-mono text-xs text-primary">/{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.04em]">{capability.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{capability.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/35">
        <div className="site-container grid gap-14 py-24 sm:py-28 lg:grid-cols-2 lg:gap-24">
          <div data-reveal>
            <Eyebrow>What this unlocks</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.05em]">Outcomes over output.</h2>
            <ul className="mt-9 space-y-5">
              {service.outcomes.map((outcome) => <li key={outcome} className="flex items-start gap-3 text-lg"><span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3.5" /></span>{outcome}</li>)}
            </ul>
          </div>
          <div data-reveal>
            <Eyebrow>Common starting points</Eyebrow>
            <div className="mt-6 space-y-3">
              {service.useCases.map((useCase, index) => (
                <div key={useCase} className="flex items-center gap-5 rounded-2xl border border-border bg-card p-5">
                  <span className="font-mono text-xs text-primary">0{index + 1}</span><span className="font-medium">{useCase}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-16" data-reveal>
        <Link to="/services/$slug" params={{ slug: nextService.slug }} className="group flex flex-col gap-5 rounded-3xl border border-border p-7 transition-colors hover:border-primary/50 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div><p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">Next service</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">{nextService.name}</h2></div>
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1"><ArrowRight className="size-5" /></span>
        </Link>
      </section>

      <div className="py-8 sm:py-12"><CallToAction title={`Let’s talk ${service.name.toLowerCase()}.`} text="Share your goal, your current challenge, or an early idea. We’ll help you identify a practical next step." /></div>
    </>
  );
}
