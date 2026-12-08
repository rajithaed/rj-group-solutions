import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Layers3, UsersRound, Waypoints } from "lucide-react";
import { CallToAction, Eyebrow, ServiceCard } from "@/components/site-sections";
import { serviceOfferings } from "@/lib/service-offerings";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Technology Services: AI, Cloud, Data & Software | R & J Group" },
      { name: "description", content: "Explore IT consultancy, product development, cloud, data, artificial intelligence and staff augmentation services from R & J Group." },
      { property: "og:title", content: "Technology Services | R & J Group" },
      { property: "og:description", content: "Six connected capabilities to take your business from technology ambition to working solution." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const engagementModels = [
  { icon: Waypoints, title: "Advise", text: "Get senior technology guidance, an independent review, or a practical roadmap for a critical decision." },
  { icon: Layers3, title: "Build", text: "Bring us a defined challenge or an early idea. We assemble the product, design, and engineering capability around it." },
  { icon: UsersRound, title: "Embed", text: "Add specialist expertise to your existing team, aligned with your priorities and ways of working." },
];

const faqs = [
  { question: "Can we start with one service?", answer: "Yes. You can engage us for a focused consultancy review, a product build, an AI opportunity assessment, or specialist team support. We can connect other capabilities only when they add value." },
  { question: "Can you work with our existing systems and team?", answer: "Absolutely. We begin by understanding your current technology, constraints, and ways of working. Our role can be advisory, delivery-focused, or embedded alongside your internal team." },
  { question: "Do you work with early-stage ideas?", answer: "Yes. Product discovery helps turn an early idea into a clear problem definition, a prioritised first release, and a practical technical approach before significant build investment." },
  { question: "How do you approach responsible AI?", answer: "We start with a real user and business need, then consider data readiness, quality, privacy, security, human oversight, and evaluation as part of the solution—not as an afterthought." },
];

function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="site-container relative py-20 sm:py-28 lg:py-32">
          <Eyebrow>What we do</Eyebrow>
          <h1 className="display-page mt-8 max-w-6xl">One partner.<br /><span className="text-primary">Six ways</span> to move forward.</h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">From the first strategic question to a launched product and the team behind it, we connect the expertise needed to make technology useful.</p>
            <Link to="/contact-3" className="inline-flex items-center gap-2 text-sm font-bold text-foreground lg:justify-self-end">Discuss your challenge <ArrowRight className="size-4 text-primary" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="site-container py-20 sm:py-28">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceOfferings.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} featured={index === 1 || index === 4} />)}
        </div>
      </section>

      <section className="bg-paper text-paper-foreground">
        <div className="site-container py-24 sm:py-32">
          <div data-reveal>
            <Eyebrow dark>Ways to work together</Eyebrow>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.04] font-semibold tracking-[-0.055em] sm:text-6xl">The right shape for your challenge.</h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-paper-foreground/15 md:grid-cols-3">
            {engagementModels.map((model, index) => (
              <div key={model.title} className="bg-paper p-7 sm:p-9" data-reveal>
                <div className="flex items-center justify-between">
                  <model.icon className="size-7" aria-hidden="true" />
                  <span className="font-mono text-xs text-paper-foreground/45">0{index + 1}</span>
                </div>
                <h3 className="mt-12 font-display text-3xl font-semibold tracking-[-0.04em]">{model.title}</h3>
                <p className="mt-4 leading-relaxed text-paper-foreground/60">{model.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div data-reveal>
            <Eyebrow>Common questions</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A little more clarity.</h2>
          </div>
          <div className="border-t border-border" data-reveal>
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-semibold tracking-[-0.03em] marker:hidden">
                  {faq.question}<ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="pb-24 sm:pb-32"><CallToAction title="Not sure where to start?" text="Bring us the challenge, even if it’s not fully defined yet. We’ll help you find the clearest next step." /></div>
    </>
  );
}
