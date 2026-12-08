import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Lightbulb, Rocket, Workflow } from "lucide-react";
import { TechVisual } from "@/components/tech-visual";
import { CallToAction, Eyebrow, ServiceCard } from "@/components/site-sections";
import { serviceOfferings } from "@/lib/service-offerings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI, Cloud & Digital Product Development | R & J Group" },
      { name: "description", content: "R & J Group turns ambitious ideas into useful technology through IT consultancy, product development, cloud, data, AI and specialist teams." },
      { property: "og:title", content: "AI, Cloud & Digital Product Development | R & J Group" },
      { property: "og:description", content: "We build intelligence into your business. Strategy, software, cloud, data and AI from one UK technology partner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const aiModes = [
  {
    id: "automate",
    label: "Automate",
    icon: Workflow,
    title: "Give repetitive work a smarter workflow.",
    text: "Connect people, information, and AI to reduce manual handoffs and help teams complete knowledge work with greater speed and consistency.",
    examples: ["Document processing", "Workflow triage", "Knowledge retrieval"],
  },
  {
    id: "understand",
    label: "Understand",
    icon: Lightbulb,
    title: "Make your business knowledge easier to use.",
    text: "Bring trusted information into the moments people need it with intelligent search, assistants, analytics, and decision-support experiences.",
    examples: ["Knowledge assistants", "Intelligent search", "Decision support"],
  },
  {
    id: "create",
    label: "Create",
    icon: Rocket,
    title: "Build products with intelligence at the core.",
    text: "Create new digital experiences where AI feels purposeful and natural—supported by thoughtful design, evaluation, and human oversight.",
    examples: ["AI copilots", "Smart product features", "Personalised experiences"],
  },
] as const;

const process = [
  { number: "01", title: "Discover", text: "Understand the opportunity, the people, and the problem worth solving." },
  { number: "02", title: "Define", text: "Turn insight into a focused roadmap, experience, and technical direction." },
  { number: "03", title: "Build", text: "Design and engineer in iterative steps, with progress you can see." },
  { number: "04", title: "Scale", text: "Measure, improve, and grow the solution as your ambitions evolve." },
];

function HomePage() {
  const [activeMode, setActiveMode] = useState<(typeof aiModes)[number]["id"]>("automate");
  const selectedMode = aiModes.find((mode) => mode.id === activeMode) ?? aiModes[0];
  const SelectedIcon = selectedMode.icon;

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="hero-glow absolute top-0 right-0 size-[60vw]" aria-hidden="true" />
        <div className="site-container relative grid min-h-[calc(100svh-5rem)] items-center gap-12 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:py-10">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-xs font-semibold text-muted-foreground backdrop-blur-md">
              <span className="size-2 rounded-full bg-primary shadow-[0_0_16px_var(--primary)]" aria-hidden="true" />
              UK-based technology partner
            </div>
            <h1 className="display-hero mt-8 max-w-5xl">We build <span className="text-primary">intelligence</span> into your business.</h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">Strategy, software, cloud, data and AI—one team from first idea to lasting impact.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:scale-105">
                Explore our expertise <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to="/contact-3" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-border bg-card/50 px-7 py-4 text-sm font-bold text-foreground backdrop-blur-sm transition-colors hover:border-primary/60">
                Start a project <ArrowUpRight className="size-4 text-primary" aria-hidden="true" />
              </Link>
            </div>
            <a href="#expertise" className="mt-12 hidden items-center gap-3 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase lg:inline-flex">
              <span className="flex size-9 items-center justify-center rounded-full border border-border"><ArrowDown className="size-4 text-primary" aria-hidden="true" /></span>
              Discover what we do
            </a>
          </div>
          <TechVisual />
        </div>
      </section>

      <div className="marquee border-y border-border py-5" aria-label="Our services">
        <div className="marquee-track">
          {[...serviceOfferings, ...serviceOfferings].map((service, index) => (
            <span key={`${service.slug}-${index}`} className="flex items-center gap-8 pr-8 font-display text-lg font-medium tracking-[-0.03em] text-muted-foreground" aria-hidden={index >= serviceOfferings.length}>
              {service.name}<span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <section className="bg-paper text-paper-foreground">
        <div className="site-container grid gap-10 py-24 sm:py-32 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div data-reveal><Eyebrow dark>Technology, made useful</Eyebrow></div>
          <div data-reveal>
            <h2 className="font-display text-4xl leading-[1.05] font-semibold tracking-[-0.055em] sm:text-6xl">The gap between a bold idea and a working product? <span className="text-paper-foreground/45">We close it.</span></h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-xl text-lg leading-relaxed text-paper-foreground/65">We bring strategic thinking and hands-on engineering together. That means fewer disconnected suppliers, clearer decisions, and technology designed around your business—not the other way around.</p>
              <Link to="/about" className="inline-flex items-center gap-2 border-b border-paper-foreground/30 pb-2 text-sm font-bold">Why R & J Group <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="expertise" className="site-container py-24 sm:py-32">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end" data-reveal>
          <div>
            <Eyebrow>Connected expertise</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.055em] sm:text-6xl">Six capabilities.<br /><span className="text-muted-foreground">One technology partner.</span></h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground lg:justify-self-end">Start with one challenge or bring us the whole transformation. Our services connect to create lasting value.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceOfferings.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} featured={index === 1 || index === 4} />)}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/35">
        <div className="site-container py-24 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div data-reveal>
              <Eyebrow>AI with a purpose</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-[1.03] font-semibold tracking-[-0.055em] sm:text-6xl">Beyond the hype.<br /><span className="text-primary">Into the work.</span></h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">Explore how practical AI can create value across your business.</p>
              <Link to="/services/$slug" params={{ slug: "ai" }} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary">Explore AI services <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
            <div data-reveal>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="AI opportunities">
                {aiModes.map((mode) => (
                  <button key={mode.id} type="button" role="tab" aria-selected={activeMode === mode.id} aria-controls="ai-mode-panel" onClick={() => setActiveMode(mode.id)} className={`rounded-full px-5 py-3 text-sm font-bold transition-colors ${activeMode === mode.id ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                    {mode.label}
                  </button>
                ))}
              </div>
              <div id="ai-mode-panel" role="tabpanel" className="mt-5 rounded-3xl border border-border bg-card p-7 sm:p-10">
                <SelectedIcon className="size-9 text-primary" aria-hidden="true" />
                <h3 className="mt-8 max-w-xl font-display text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-4xl">{selectedMode.title}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{selectedMode.text}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {selectedMode.examples.map((example) => <li key={example} className="flex items-center gap-2 text-sm text-foreground"><Check className="size-4 shrink-0 text-primary" aria-hidden="true" />{example}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper text-paper-foreground">
        <div className="site-container py-24 sm:py-32">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between" data-reveal>
            <div>
              <Eyebrow dark>How we work</Eyebrow>
              <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">Clear from day one.</h2>
            </div>
            <p className="max-w-md text-paper-foreground/60">A collaborative process that keeps the outcome in sight and complexity under control.</p>
          </div>
          <div className="relative mt-16 grid gap-10 md:grid-cols-4">
            <div className="process-line absolute top-4 right-0 left-0 hidden h-px md:block" aria-hidden="true" />
            {process.map((step) => (
              <div key={step.number} className="relative" data-reveal>
                <span className="relative z-10 flex size-8 items-center justify-center rounded-full bg-paper-foreground font-mono text-[10px] text-paper">{step.number}</span>
                <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.04em]">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper-foreground/60">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 grid gap-6 border-t border-paper-foreground/15 pt-10 sm:grid-cols-[auto_1fr_auto] sm:items-center" data-reveal>
            <p className="font-display text-6xl font-semibold tracking-[-0.07em]">20+</p>
            <p className="max-w-lg text-lg text-paper-foreground/65">Years of enterprise technology experience behind your next move.</p>
            <Link to="/about" className="inline-flex items-center gap-2 text-sm font-bold">Meet the team <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <div className="py-24 sm:py-32"><CallToAction /></div>
    </>
  );
}
