import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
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

const enquiryAction = "https://formspree.io/f/mgayvjgd";

const turnstileSiteKey = "0x4AAAAAAGmq4yKFgbQ93xI0";
const turnstileUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

function ContactPage() {
  const widgetContainer = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: Turnstile; id: string } | null>(null);
  const submitting = useRef(false);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready");
  const [error, setError] = useState("");

  const sent = status === "sent";

  useEffect(() => {
    const container = widgetContainer.current;
    if (!container || sent) return;

    const script = document.createElement("script");
    script.src = turnstileUrl;
    script.async = true;
    script.onerror = () => setError("The security check couldn’t load. Reload the page or message us on WhatsApp.");
    script.onload = () => {
      const api = (window as Window & { turnstile?: Turnstile }).turnstile;
      if (!api) {
        setError("The security check couldn’t load. Reload the page or message us on WhatsApp.");
        return;
      }
      const id = api.render(container, {
        sitekey: turnstileSiteKey,
        theme: "auto",
        size: "flexible",
        "response-field": false,
        callback: (value: string) => setToken(value),
        "expired-callback": () => setToken(""),
        "error-callback": () => {
          setToken("");
          setError("The security check couldn’t complete. Reload the page or message us on WhatsApp.");
        },
      });
      widget.current = { api, id };
    };
    document.head.append(script);
    return () => {
      script.onload = null;
      script.onerror = null;
      script.remove();
      const current = widget.current;
      if (current) current.api.remove(current.id);
      widget.current = null;
    };
  }, [sent]);

  async function handleEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || submitting.current) return;
    const data = new FormData(event.currentTarget);
    data.set("cf-turnstile-response", token);
    submitting.current = true;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch(enquiryAction, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const result: { ok?: boolean } = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("Submission was not confirmed");
      setStatus("sent");
    } catch {
      setError("We couldn’t confirm your enquiry. Please try again or message us on WhatsApp.");
      setToken("");
      const current = widget.current;
      if (current) current.api.reset(current.id);
      setStatus("ready");
    } finally {
      submitting.current = false;
    }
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
            <div role="status" aria-live="polite">
              {status === "sent" && (
                <div className="mt-8 rounded-2xl border border-primary/30 bg-secondary p-6">
                  <p className="font-display text-2xl font-semibold">Thank you!</p>
                  <p className="mt-2 text-muted-foreground">We’ve received your enquiry and will get in touch with you soon.</p>
                </div>
              )}
            </div>
            {status !== "sent" && (
              <form action={enquiryAction} method="post" onSubmit={handleEnquiry} className="mt-8 space-y-5">
                <input type="hidden" name="_subject" value="Website project enquiry" />
                <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-semibold">
                    Name
                    <input className="field mt-2" name="name" autoComplete="name" required maxLength={100} />
                  </label>
                  <label className="block text-sm font-semibold">
                    Email
                    <input className="field mt-2" type="email" name="email" autoComplete="email" required maxLength={254} />
                  </label>
                </div>
                <label className="block text-sm font-semibold">
                  Company <span className="font-normal text-muted-foreground">(optional)</span>
                  <input className="field mt-2" name="company" autoComplete="organization" maxLength={150} />
                </label>
                <label className="block text-sm font-semibold">
                  What are you interested in?
                  <select className="field mt-2" name="service" defaultValue="General enquiry">
                    <option>General enquiry</option>
                    {serviceOfferings.map((service) => <option key={service.slug}>{service.name}</option>)}
                  </select>
                </label>
                <label className="block text-sm font-semibold">
                  Tell us about your project
                  <textarea className="field mt-2 min-h-36 resize-y" name="message" required minLength={10} maxLength={3000} />
                </label>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Formspree processes this form. Cloudflare Turnstile checks for automated submissions.{" "}
                  <Link to="/privacy-and-terms-of-service" className="underline">Privacy policy</Link>
                </p>
                <div ref={widgetContainer} />
                {error && <p role="alert" className="text-sm text-muted-foreground">{error}</p>}
                <button type="submit" disabled={!token || status === "sending"} className="disabled:opacity-50 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-bold text-primary-foreground">
                  {status === "sending" ? "Sending enquiry…" : "Send enquiry"} <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
