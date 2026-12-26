// Regenerates public/downloads/4u-diesel-generator-size-chart-{en,ar}.pdf from the print page
// /[locale]/generators/sizes/chart. Run against a local build: `npx next start -p 3130` then
// `node scripts/size-chart-pdf.mjs http://localhost:3130`.
import { createRequire } from "node:module";

// playwright is installed globally in CI/dev sandboxes, not a project dependency
const { chromium } = createRequire(import.meta.url)("playwright");

const base = process.argv[2] ?? "http://localhost:3130";
const browser = await chromium.launch();
for (const locale of ["en", "ar"]) {
  const page = await browser.newPage();
  await page.goto(`${base}/${locale}/generators/sizes/chart`, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  const out = `public/downloads/4u-diesel-generator-size-chart-${locale}.pdf`;
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  console.log("wrote", out);
  await page.close();
}
await browser.close();
