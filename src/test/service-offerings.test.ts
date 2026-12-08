import { describe, expect, it } from "vitest";
import { getServiceOffering, serviceOfferings } from "@/lib/service-offerings";

describe("Service catalogue", () => {
  it("contains the four core services in business priority order", () => {
    expect(serviceOfferings.map((service) => service.name)).toEqual([
      "AI and Data engineering",
      "Product design and development",
      "Cloud platform engineering and DevSecOps",
      "Staff augmentation",
    ]);
  });

  it("gives every service a unique public page slug and detailed content", () => {
    expect(new Set(serviceOfferings.map((service) => service.slug)).size).toBe(4);
    for (const service of serviceOfferings) {
      expect(service.capabilities.length).toBeGreaterThanOrEqual(4);
      expect(service.outcomes.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("does not resolve an unknown service", () => {
    expect(getServiceOffering("not-a-service")).toBeUndefined();
  });
});
