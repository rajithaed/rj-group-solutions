import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { company } from "@/lib/company";
import { serviceOfferings } from "@/lib/service-offerings";

const navigation = [
  { label: "Services", to: "/services" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact-3" as const },
];

function Brand() {
  return (
    <Link to="/" className="inline-flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label="R and J Group home">
      <span
        aria-hidden="true"
        className="relative grid size-10 shrink-0 place-items-center rounded-[11px_11px_3px_11px] border border-primary/45 bg-primary/10 font-display text-[17px] leading-none font-semibold tracking-[-0.09em] text-primary sm:size-11"
      >
        <span className="pr-[0.09em]">RJ</span>
        <span className="absolute right-1.5 bottom-1.5 h-0.5 w-2 rounded-full bg-primary" />
      </span>
      <span className="whitespace-nowrap">
        <span className="block font-display text-[19px] leading-none font-semibold tracking-[-0.055em] text-foreground sm:text-[22px]">
          R <span className="text-primary">&amp;</span> J Group
        </span>
        <span className="mt-1 block font-sans text-[10px] leading-tight font-semibold tracking-[0.025em] text-muted-foreground">
          Technology, made useful
        </span>
      </span>
    </Link>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          toggleRef.current?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          toggleRef.current?.focus();
        } else if (document.activeElement === toggleRef.current) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen overflow-clip bg-background text-foreground">
      <a href="#main-content" className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform focus:translate-y-0">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="site-container flex h-20 items-center justify-between gap-6">
          <Brand />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navigation.map((item) => {
              const active = pathname === item.to || (item.to === "/services" && pathname.startsWith("/services/"));
              return (
                <Link key={item.to} to={item.to} aria-current={active ? "page" : undefined} className={`nav-link relative py-2 text-sm font-medium transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden md:block">
            <Link to="/contact-3" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:scale-105">
              Start a project <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <button ref={toggleRef} type="button" className="flex size-11 items-center justify-center rounded-full border border-border text-foreground md:hidden" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div ref={menuRef} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation menu" className="fixed inset-0 z-40 bg-background pt-24 md:hidden">
          <div className="site-container flex h-full flex-col pb-8">
            <nav className="border-t border-border" aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <Link key={item.to} to={item.to} className="flex items-center justify-between border-b border-border py-6 font-display text-4xl font-semibold tracking-[-0.05em] text-foreground">
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-primary">0{index + 1}</span>
                </Link>
              ))}
            </nav>
            <div className="mt-auto">
              <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Let’s build what’s next</p>
              <a href={`mailto:${company.email}`} className="mt-3 block break-all text-lg font-semibold text-primary">{company.email}</a>
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
                {company.socials.map((social) => <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="hover:text-primary">{social.name}</a>)}
              </div>
            </div>
          </div>
        </div>
      )}

      <main id="main-content" tabIndex={-1} className="pt-20">{children}</main>

      <footer className="border-t border-border bg-background">
        <div className="site-container py-14 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr_0.65fr]">
            <div>
              <Brand />
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">We build AI and data products, engineer secure cloud platforms, and bring senior talent into your team.</p>
              <Link to="/contact-3" className="mt-8 inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.04em] text-foreground hover:text-primary">Let’s talk <ArrowRight className="size-5 text-primary" aria-hidden="true" /></Link>
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">Expertise</h2>
              <ul className="mt-6 space-y-3">
                {serviceOfferings.map((service) => (
                  <li key={service.slug}><Link to="/services/$slug" params={{ slug: service.slug }} className="text-sm text-muted-foreground transition-colors hover:text-primary">{service.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">Connect</h2>
              <div className="mt-6 space-y-3 text-sm">
                <a href={`mailto:${company.email}`} className="block break-all text-muted-foreground hover:text-primary">{company.email}</a>
                <a href={company.phoneHref} className="block text-muted-foreground hover:text-primary">{company.phoneDisplay}</a>
                <p className="text-muted-foreground">{company.location}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                {company.socials.map((social) => <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="text-xs font-semibold text-muted-foreground hover:text-primary">{social.name}</a>)}
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} R & J Group Ltd. Registered in England and Wales.</p>
            <Link to="/privacy-and-terms-of-service" className="hover:text-primary">Privacy & terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
