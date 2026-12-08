import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { CallToAction, Eyebrow } from "@/components/site-sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Our Family-Founded Technology Team | R & J Group" },
      { name: "description", content: "Meet Rajitha and Jonathan Edirisinghe and discover the family-founded UK technology company behind R & J Group." },
      { property: "og:title", content: "About R & J Group | Family-Founded Technology Company" },
      { property: "og:description", content: "Senior technology experience, fresh product thinking, and a shared commitment to building useful software." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Lightbulb, title: "Stay curious", text: "Continuous learning keeps our thinking fresh and helps us find better answers to unfamiliar problems." },
  { icon: ShieldCheck, title: "Build with integrity", text: "Clear communication, thoughtful choices, and honest guidance are part of the work from the start." },
  { icon: HeartHandshake, title: "Make it human", text: "Technology matters most when it works for the people who use it and the teams who sustain it." },
];

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="site-container relative py-20 sm:py-28 lg:py-32">
          <Eyebrow>About R & J Group</Eyebrow>
          <h1 className="display-page mt-8 max-w-6xl">Small team.<br />Senior thinking.<br /><span className="text-primary">Big ambition.</span></h1>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">A family-founded UK technology company driven by curiosity, integrity, and a shared vision for building software that makes a difference.</p>
        </div>
      </section>

      <section className="bg-paper text-paper-foreground">
        <div className="site-container grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div data-reveal><Eyebrow dark>Our story</Eyebrow></div>
          <div data-reveal>
            <h2 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.05em] sm:text-5xl">Experience and fresh perspective, around the same table.</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-paper-foreground/65">
              <p>R & J Group brings together Rajitha’s extensive enterprise technology experience and Jonathan’s hands-on web development focus. The result is a complementary approach: strategic enough to see the whole picture, practical enough to build the details.</p>
              <p>Whether you’re a startup looking for a trusted technology partner or an established organisation seeking scalable solutions, we’re here to help you build what’s next.</p>
            </div>
            <div className="mt-12 grid gap-6 border-t border-paper-foreground/15 pt-8 sm:grid-cols-2">
              <div><p className="font-display text-5xl font-semibold tracking-[-0.06em]">20+</p><p className="mt-2 text-sm text-paper-foreground/60">Years of enterprise technology experience</p></div>
              <div><p className="font-display text-5xl font-semibold tracking-[-0.06em]">UK</p><p className="mt-2 text-sm text-paper-foreground/60">Based, with international project experience</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-24 sm:py-32">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between" data-reveal>
          <div>
            <Eyebrow>The people behind the work</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">Meet R & J.</h2>
          </div>
          <p className="max-w-md text-muted-foreground">Two complementary perspectives. One shared commitment to technology that matters.</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <article className="group overflow-hidden rounded-3xl border border-border bg-card" data-reveal>
            <div className="grid h-full sm:grid-cols-[0.75fr_1.25fr]">
              <div className="min-h-80 overflow-hidden bg-secondary">
                <img src="/site-assets/eca003ae9a77fa3c.avif" alt="Rajitha Edirisinghe, IT consultant" width={200} height={200} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col p-7 sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">IT consultant</p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">Rajitha Edirisinghe</h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">An accomplished IT consultant with over 20 years of experience delivering digital and cloud solutions for enterprise clients across the UK and internationally. Rajitha brings strategic insight across IT consultancy, cloud transformation, application development, and modernisation.</p>
                <a href="https://uk.linkedin.com/in/rajithaedirisinghe" target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-foreground hover:text-primary">Connect on LinkedIn <ArrowUpRight className="size-4" /></a>
              </div>
            </div>
          </article>
          <article className="group overflow-hidden rounded-3xl border border-border bg-card" data-reveal>
            <div className="grid h-full sm:grid-cols-[0.75fr_1.25fr]">
              <div className="min-h-80 overflow-hidden bg-secondary">
                <img src="/site-assets/e36a5caa9a82a543.avif" alt="Jonathan Edirisinghe, web developer" width={200} height={200} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col p-7 sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Web developer</p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">Jonathan Edirisinghe</h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">A dedicated web developer specialising in modern, responsive, and user-centric web applications. With front-end and back-end foundations, Jonathan helps develop robust digital solutions that help clients establish and grow their online presence.</p>
                <Link to="/services/$slug" params={{ slug: "product-development" }} className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-foreground hover:text-primary">Explore product development <ArrowRight className="size-4 text-primary" /></Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/35">
        <div className="site-container py-24 sm:py-28">
          <div data-reveal><Eyebrow>What guides us</Eyebrow><h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Values with practical meaning.</h2></div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-3xl border border-border bg-card p-7 sm:p-9" data-reveal>
                <value.icon className="size-7 text-primary" aria-hidden="true" />
                <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.04em]">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-24 sm:py-32"><CallToAction title="Let’s build something that matters." text="Bring your ambition, your toughest technology question, or the idea you can’t stop thinking about." /></div>
    </>
  );
}
