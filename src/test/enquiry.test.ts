import { describe, expect, it } from "vitest";
import { buildEnquiryUrl } from "@/lib/enquiry";

describe("Email enquiry", () => {
  it("prepares an email to the published address with the entered project details", () => {
    const url = buildEnquiryUrl({
      name: "Alex Morgan",
      email: "alex@example.com",
      companyName: "Northstar Ltd",
      service: "Artificial intelligence",
      message: "We need a knowledge assistant for our support team.",
    });
    const [address, query] = url.split("?");
    expect(address).toBe("mailto:rjgroup22@gmail.com");
    const params = new URLSearchParams(query);
    expect(params.get("subject")).toBe("Project enquiry: Artificial intelligence — Alex Morgan");
    expect(params.get("body")).toContain("alex@example.com");
    expect(params.get("body")).toContain("Northstar Ltd");
    expect(params.get("body")).toContain("We need a knowledge assistant for our support team.");
  });

  it("marks an optional blank company as not provided", () => {
    const url = buildEnquiryUrl({ name: "Sam", email: "sam@example.com", companyName: "", service: "Cloud", message: "Migrate our platform." });
    expect(new URLSearchParams(url.split("?")[1]).get("body")).toContain("Company: Not provided");
  });
});
