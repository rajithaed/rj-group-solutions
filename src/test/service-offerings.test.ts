import { describe, expect, it } from "vitest";
import { getServiceOffering, serviceOfferings } from "@/lib/service-offerings";

describe("Service catalogue", () => {
  it("contains exactly the six services named by the business", () => {
    expect(serviceOfferings.map((service) => service.name)).toEqual([
      "IT consultancy",
      "Product development",
      "Cloud",
      "Data",
      "Artificial intelligence",
      "Staff augmentation",
    ]);
  });

  it("gives every service a unique public page slug and detailed content", () => {
    expect(new Set(serviceOfferings.map((service) => service.slug)).size).toBe(6);
    for (const service of serviceOfferings) {
      expect(service.capabilities.length).toBeGreaterThanOrEqual(4);
      expect(service.outcomes.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("does not resolve an unknown service", () => {
    expect(getServiceOffering("not-a-service")).toBeUndefined();
  });
});
