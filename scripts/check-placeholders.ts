/**
 * Lists every placeholder value in /content.
 *
 *   npm run check:placeholders            report only, always exits 0
 *   STRICT_PLACEHOLDERS=true ...          exits 1 if any placeholder remains
 *
 * Strict mode also turns on automatically for a Vercel production build once
 * the project has a custom domain (the real launch), unless
 * STRICT_PLACEHOLDERS=false is set explicitly. While production is only on a
 * *.vercel.app address, the build is a review copy: it is allowed, shows
 * placeholder markers and is kept out of search engines (see lib/env.ts).
 * It runs before every `npm run build` (see "prebuild" in package.json).
 */
import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { findPlaceholders } from "../lib/placeholders";

type Found = { file: string; key: string; preview: string; note?: string };

const contentDir = join(process.cwd(), "content");

function preview(v: unknown): string {
  const s = typeof v === "string" ? v : JSON.stringify(v);
  if (s === "" || s === '""') return "(empty)";
  return s.length > 70 ? `${s.slice(0, 67)}...` : s;
}

async function main() {
  const files = readdirSync(contentDir).filter((f) => f.endsWith(".ts") && !f.startsWith("_"));
  const found: Found[] = [];
  for (const f of files) {
    const mod = (await import(pathToFileURL(join(contentDir, f)).href)) as Record<string, unknown>;
    for (const [exportName, value] of Object.entries(mod)) {
      const file = relative(process.cwd(), join(contentDir, f)).replace(/\\/g, "/");
      for (const p of findPlaceholders(value, exportName))
        found.push({ file, key: p.key, preview: preview(p.shown), note: p.note });
    }
  }

  const flag = process.env.STRICT_PLACEHOLDERS;
  // VERCEL_PROJECT_PRODUCTION_URL is the custom domain once one is attached,
  // otherwise the *.vercel.app address. If it is missing, assume the real launch.
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "";
  const launchBuild = process.env.VERCEL_ENV === "production" && !productionHost.endsWith(".vercel.app");
  const strict = flag === "true" || (flag !== "false" && launchBuild);

  if (found.length === 0) {
    console.log("check:placeholders: no placeholders remain.");
    return;
  }

  let current = "";
  for (const item of found) {
    if (item.file !== current) {
      current = item.file;
      console.log(`\n${current}`);
    }
    console.log(`  - ${item.key}: ${item.preview}${item.note ? `\n      note: ${item.note}` : ""}`);
  }
  console.log(`\n${found.length} placeholder(s) found.`);

  if (!strict && process.env.VERCEL_ENV === "production") {
    console.log(
      `\nReview build: production is on ${productionHost}, so placeholders are allowed. The site will show placeholder markers and be kept out of search engines. Builds become strict once a custom domain is attached.`,
    );
  }

  if (strict) {
    console.error("\nSTRICT_PLACEHOLDERS is on: refusing to continue while placeholders remain.");
    console.error(
      "Verify each value in /content (replace ph(...) with ok(...)) or set STRICT_PLACEHOLDERS=false for non-production builds.",
    );
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
