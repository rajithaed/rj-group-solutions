import { company } from "./company";

export type EnquiryDetails = {
  name: string;
  email: string;
  companyName: string;
  service: string;
  message: string;
};

export function buildEnquiryUrl(details: EnquiryDetails) {
  const subject = `Project enquiry: ${details.service} — ${details.name}`;
  const body = [
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Company: ${details.companyName || "Not provided"}`,
    `Service: ${details.service}`,
    "",
    "Project details:",
    details.message,
  ].join("\n");

  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
