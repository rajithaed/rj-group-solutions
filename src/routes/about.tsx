import { createFileRoute } from "@tanstack/react-router";
import { CallToAction, Eyebrow, ServiceCard } from "@/components/site-sections";

import { serviceOfferings } from "@/lib/service-offerings";

const title = "About R & J Group | Engineering Consultancy and Senior Talent";
const description =
  "R & J Group helps companies build AI capabilities, develop products, and bring senior engineering talent into their teams across AI, cloud, data, DevSecOps, and full-stack development.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const disciplines = ["AI", "Cloud", "Data", "DevSecOps", "Full-stack development"];

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="site-container relative py-20 sm:py-28 lg:py-32">
          <Eyebrow>About R &amp; J Group</Eyebrow>
          <h1 className="display-page mt-8 max-w-6xl">
            The right engineer, in the right team,{" "}
            <span className="text-primary">changes everything.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We are an engineering partner for companies building AI capabilities, developing
            products, and growing their technical teams.
          </p>
        </div>
      </section>

      <section className="bg-paper text-paper-foreground">
        <div className="site-container grid gap-8 py-20 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div data-reveal>
            <Eyebrow dark>Experience we bring</Eyebrow>
            <p className="mt-6 font-display text-6xl font-semibold tracking-[-0.06em]">20+</p>
            <p className="mt-2 max-w-xs text-sm text-paper-foreground/70">
              Years of enterprise technology experience behind our work
            </p>
          </div>
          <div data-reveal>
            <h2 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.05em] sm:text-5xl">
              Senior engineers who share responsibility for delivery.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-foreground/70">
              We bring experience delivering technology projects in the UK and internationally. Our
              engineers work alongside your team to scale products, strengthen engineering
              capability, and solve complex technical challenges. We stay involved after contracts
              are signed and share responsibility for how the work gets delivered.
            </p>
            <ul aria-label="Engineering disciplines" className="mt-8 flex flex-wrap gap-2">
              {disciplines.map((discipline) => (
                <li
                  key={discipline}
                  className="rounded-full border border-paper-foreground/20 px-4 py-2 text-sm font-semibold"
                >
                  {discipline}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="site-container py-20 sm:py-28">
        <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
          Our core services
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {serviceOfferings.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </section>

      <div className="pb-20 sm:pb-28">
        <CallToAction
          title="What are you building next?"
          text="Tell us what you need to deliver and where senior engineering support would make a difference."
        />
      </div>
    </>
  );
}
