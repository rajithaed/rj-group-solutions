import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow } from "@/components/site-sections";
import { company } from "@/lib/company";

export const Route = createFileRoute("/privacy-and-terms-of-service")({
  head: () => ({
    meta: [
      { title: "Privacy Policy & Terms of Service | R & J Group" },
      { name: "description", content: "Read how R & J Group handles personal information and the terms that apply when using our website and services." },
      { property: "og:title", content: "Privacy Policy & Terms of Service | R & J Group" },
      { property: "og:description", content: "Privacy information and service terms for R & J Group Ltd, registered in England and Wales." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LegalPage,
});

const privacySections = [
  { title: "1. Introduction", paragraphs: ["At R & J Group Ltd, we are committed to protecting your privacy and handling your data transparently and securely. This Privacy Policy outlines how we collect, use, store, and protect your personal information in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018."] },
  { title: "2. Information We Collect", paragraphs: ["We may collect and process the following types of personal data:"], list: ["Name, email address, and contact details", "Company or job information", "Usage data (e.g., website visits, IP address, browser type)", "Any other information you voluntarily provide through our website or services"] },
  { title: "3. How We Use Your Information", paragraphs: ["We use your personal data to:"], list: ["Provide and manage our products and services", "Communicate with you, including responding to inquiries", "Improve our website and services", "Comply with legal obligations"] },
  { title: "4. Data Sharing", paragraphs: ["We do not sell your personal data. We may share it with:"], list: ["Trusted third-party service providers who help us operate our business", "Authorities when required by law or regulation"] },
  { title: "5. Data Retention", paragraphs: ["We only keep your data for as long as necessary to fulfil the purposes outlined in this policy or to comply with legal obligations."] },
  { title: "6. Your Rights", paragraphs: ["You have the right to:"], list: ["Access the personal data we hold about you", "Request correction or deletion of your data", "Object to or restrict processing", "Withdraw consent at any time"] },
  { title: "7. Cookies", paragraphs: ["Our website uses cookies to enhance your browsing experience. You can manage your cookie preferences through your browser settings."] },
  { title: "8. Changes to This Policy", paragraphs: ["We may update this Privacy Policy from time to time. The latest version will always be posted on our website."] },
];

const termsSections = [
  { title: "1. Acceptance of Terms", paragraphs: ["By accessing or using any part of our website or services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services."] },
  { title: "2. Services", paragraphs: ["R & J Group Ltd provides software products and related services. The use of our services is subject to these terms and any applicable agreements you may enter into with us."] },
  { title: "3. User Responsibilities", paragraphs: ["You agree to:"], list: ["Use our services lawfully and responsibly", "Not engage in harmful or illegal activities", "Provide accurate information when requested"] },
  { title: "4. Intellectual Property", paragraphs: ["All content, code, trademarks, and intellectual property on this website are owned by or licensed to R & J Group Ltd. You may not reproduce or redistribute any part without our prior written consent."] },
  { title: "5. Limitation of Liability", paragraphs: ["R & J Group Ltd will not be liable for any indirect or consequential losses, or loss of data, revenue, or profits arising from the use of our services.", "We make every effort to ensure reliability, but we do not guarantee that our services will be error-free or uninterrupted."] },
  { title: "6. Termination", paragraphs: ["We reserve the right to suspend or terminate your access to our services if you violate these terms or use the service in a harmful manner."] },
  { title: "7. Governing Law", paragraphs: ["These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England."] },
];

function LegalSection({ section }: { section: (typeof privacySections)[number] }) {
  return (
    <section className="border-t border-border py-8 first:border-t-0 first:pt-0">
      <h3 className="font-display text-2xl font-semibold tracking-[-0.035em]">{section.title}</h3>
      {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{paragraph}</p>)}
      {section.list && <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">{section.list.map((item) => <li key={item} className="pl-1 leading-relaxed">{item}</li>)}</ul>}
      {section.title === "6. Your Rights" && <p className="mt-4 leading-relaxed text-muted-foreground">To exercise these rights, contact us at <a className="text-primary" href={`mailto:${company.email}`}>{company.email}</a>.</p>}
    </section>
  );
}

function LegalPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="site-container py-20 sm:py-24">
          <Eyebrow>The important details</Eyebrow>
          <h1 className="display-page mt-8 max-w-5xl">Privacy &<br /><span className="text-primary">terms of service.</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">R & J Group Ltd · Registered in England and Wales</p>
        </div>
      </section>
      <div className="site-container grid gap-12 py-20 sm:py-24 lg:grid-cols-[240px_1fr] lg:gap-20">
        <aside className="h-fit lg:sticky lg:top-28">
          <p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">On this page</p>
          <nav className="mt-5 flex flex-col items-start gap-3 text-sm" aria-label="Legal page sections">
            <a href="#privacy" className="text-foreground hover:text-primary">Privacy Policy</a>
            <a href="#terms" className="text-muted-foreground hover:text-primary">Terms of Service</a>
            <a href={`mailto:${company.email}`} className="text-muted-foreground hover:text-primary">Privacy questions</a>
          </nav>
        </aside>
        <div className="max-w-3xl">
          <section id="privacy" className="scroll-mt-28">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-primary">Privacy Policy</h2>
            <div className="mt-10">{privacySections.map((section) => <LegalSection key={section.title} section={section} />)}</div>
          </section>
          <section id="terms" className="mt-20 scroll-mt-28 border-t border-border pt-16">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-primary">Terms of Service</h2>
            <div className="mt-10">{termsSections.map((section) => <LegalSection key={section.title} section={section} />)}</div>
          </section>
        </div>
      </div>
    </>
  );
}
