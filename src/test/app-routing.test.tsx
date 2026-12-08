import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { serviceOfferings } from "@/lib/service-offerings";

function match(path: string) {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path).at(-1)?.routeId;
}

describe("App routing", () => {
  it.each(["/", "/services", "/about", "/contact-3", "/privacy-and-terms-of-service"])("matches a real page for %s", (path) => {
    expect(match(path)).not.toBe(rootRouteId);
  });

  it.each(serviceOfferings.map((service) => `/services/${service.slug}`))("matches service detail page %s", (path) => {
    expect(match(path)).toBe("/services_/$slug");
  });
});
