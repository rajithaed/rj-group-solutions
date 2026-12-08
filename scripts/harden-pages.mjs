import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

async function hardenDirectory(directory) {
  let pages = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      pages += await hardenDirectory(path);
    } else if (entry.isFile() && entry.name === "index.html") {
      await hardenPage(path);
      pages++;
    }
  }
  return pages;
}

async function hardenPage(path) {
  const html = await readFile(path, "utf8");
  const head = /<head>\s*<meta charset="utf-8"\s*\/?\s*>/i;
  if (!head.test(html)) throw new Error(`Missing document head in ${path}`);
  if (/http-equiv="Content-Security-Policy"/i.test(html)) {
    throw new Error(`Duplicate Content Security Policy in ${path}`);
  }

  // Hash the exact inline scripts emitted by TanStack for each prerendered page.
  const hashes = new Set();
  for (const [, attributes, script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!script || /\s+src\s*=/i.test(attributes)) continue;
    const digest = createHash("sha256").update(script.replace(/\r\n?/g, "\n")).digest("base64");
    hashes.add(`'sha256-${digest}'`);
  }

  const hasEnquiryForm = /<form\b[^>]*\saction="https:\/\/formspree\.io\/f\/[a-z0-9]{6,32}"/i.test(html);
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...hashes].join(" ")}${hasEnquiryForm ? " https://challenges.cloudflare.com" : ""}`.trimEnd(),
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    hasEnquiryForm ? "connect-src 'self' https://formspree.io https://challenges.cloudflare.com" : "connect-src 'self'",
    ...(hasEnquiryForm ? ["frame-src https://challenges.cloudflare.com"] : []),
    "base-uri 'none'",
    hasEnquiryForm ? "form-action https://formspree.io" : "form-action 'none'",
  ].join("; ");
  const securityMeta =
    `<meta http-equiv="Content-Security-Policy" content="${policy}">` +
    `<meta name="referrer" content="${hasEnquiryForm ? "strict-origin-when-cross-origin" : "no-referrer"}">`;
  await writeFile(path, html.replace(head, (prefix) => prefix + securityMeta));
}

const pages = await hardenDirectory("dist/client");
if (!pages) throw new Error("No prerendered HTML pages found");
console.log(`Applied Content Security Policy to ${pages} pages.`);
