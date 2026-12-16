/**
 * Lists every placeholder value in /content.
 *
 *   npm run check:placeholders            report only, always exits 0
 *   STRICT_PLACEHOLDERS=true ...          exits 1 if any placeholder remains
 *
 * Strict mode also turns on automatically for Vercel production builds
 * (VERCEL_ENV=production) unless STRICT_PLACEHOLDERS=false is set explicitly.
 * It runs before every `npm run build` (see "prebuild" in package.json).
 */
import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

type Found = { file: string; key: string; preview: string; note?: string };

const contentDir = join(process.cwd(), "content");

function preview(v: unknown): string {
  const s = typeof v === "string" ? v : JSON.stringify(v);
  if (s === "" || s === '""') return "(empty)";
  return s.length > 70 ? `${s.slice(0, 67)}...` : s;
}

function walk(node: unknown, path: string, file: string, out: Found[]) {
  if (Array.isArray(node)) {
    node.forEach((item, i) => walk(item, `${path}[${i}]`, file, out));
    return;
  }
  if (node && typeof node === "object") {
    const obj = node as Record<string, unknown>;
    if (obj.status === "placeholder") {
      const shown = "value" in obj ? obj.value : (obj.title ?? obj.name ?? obj.intro ?? "(section)");
      out.push({ file, key: path, preview: preview(shown), note: typeof obj.note === "string" ? obj.note : undefined });
    }
    for (const [k, v] of Object.entries(obj)) {
      if (k === "value" && obj.status) continue; // do not descend into a placeholder's own value
      walk(v, path ? `${path}.${k}` : k, file, out);
    }
  }
}

async function main() {
  const files = readdirSync(contentDir).filter((f) => f.endsWith(".ts") && !f.startsWith("_"));
  const found: Found[] = [];
  for (const f of files) {
    const mod = (await import(pathToFileURL(join(contentDir, f)).href)) as Record<string, unknown>;
    for (const [exportName, value] of Object.entries(mod)) {
      walk(value, exportName, relative(process.cwd(), join(contentDir, f)).replace(/\\/g, "/"), found);
    }
  }

  const flag = process.env.STRICT_PLACEHOLDERS;
  const strict = flag === "true" || (flag !== "false" && process.env.VERCEL_ENV === "production");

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
