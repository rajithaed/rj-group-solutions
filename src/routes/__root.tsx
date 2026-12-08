import { useEffect, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteShell } from "@/components/site-shell";

function NotFoundComponent() {
  return (
    <div className="site-container flex min-h-[75vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-primary">404 / Page not found</p>
      <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">This page has moved beyond the map.</h1>
      <p className="mt-6 max-w-lg text-muted-foreground">The page you’re looking for doesn’t exist or may have moved. Let’s get you back to something useful.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back home
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="site-container flex min-h-[75vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-primary">Something interrupted the page</p>
      <h1 className="mt-6 font-display text-5xl font-semibold tracking-[-0.055em]">Let’s try that again.</h1>
      <p className="mt-6 max-w-lg text-muted-foreground">This page didn’t load correctly. You can retry or return to the home page.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground">Try again</button>
        <Link to="/" className="rounded-full border border-border px-6 py-3 text-sm font-bold text-foreground">Go home</Link>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "R & J Group | Technology, made useful" },
      { name: "description", content: "IT consultancy, product development, cloud, data, AI and staff augmentation from UK-based R & J Group." },
      { name: "author", content: "R & J Group Ltd" },
      { property: "og:title", content: "R & J Group | Technology, made useful" },
      { property: "og:description", content: "Strategy, software, cloud, data and AI—brought together to move your business forward." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Syne:wght@500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteShell><Outlet /></SiteShell>
    </QueryClientProvider>
  );
}
