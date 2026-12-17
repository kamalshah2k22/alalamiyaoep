/**
 * WCAG 2.2 contrast check for the design tokens in app/globals.css.
 * Run: npm run check:contrast. Exits 1 if any required pair fails.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");

function block(selector: string): Record<string, string> {
  const re = new RegExp(`${selector.replace(".", "\\.")}\\s*\\{([^}]*)\\}`);
  const body = re.exec(css)?.[1] ?? "";
  const vars: Record<string, string> = {};
  for (const m of body.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) vars[m[1]] = m[2].toLowerCase();
  return vars;
}

function lum(hex: string) {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

// [foreground, background, minimum, purpose]
const pairs: [string, string, number, string][] = [
  ["text", "bg", 4.5, "body text"],
  ["text", "surface", 4.5, "body text on cards"],
  ["text", "surface-alt", 4.5, "body text on alt sections"],
  ["text-muted", "bg", 4.5, "muted text"],
  ["text-muted", "surface", 4.5, "muted text on cards"],
  ["text-muted", "surface-alt", 4.5, "muted text on alt sections"],
  ["primary", "bg", 4.5, "links"],
  ["primary", "surface", 4.5, "links on cards"],
  ["primary", "primary-soft", 4.5, "icon tiles and badges"],
  ["on-primary", "primary", 4.5, "primary button label"],
  ["on-primary", "primary-hover", 4.5, "primary button hover"],
  ["accent-text", "bg", 4.5, "gold eyebrow text"],
  ["accent-text", "surface", 4.5, "gold text on cards"],
  ["accent", "bg", 3, "gold rules and icons (non-text)"],
  ["accent", "band", 3, "gold icons in the footer band (non-text)"],
  ["danger", "bg", 4.5, "error text"],
  ["danger", "surface", 4.5, "error text on cards"],
  ["border-strong", "surface", 3, "form field borders (non-text)"],
  ["band-text", "band", 4.5, "footer text"],
  ["band-muted", "band", 4.5, "footer muted text"],
];

const extra: [string, string, number, string][] = [
  ["#ffffff", "#0e6b4d", 4.5, "WhatsApp button (light)"],
  ["#06261a", "#25d366", 4.5, "WhatsApp button (dark)"],
];

let failed = 0;
const themes: [string, Record<string, string>][] = [
  ["Light", block(":root")],
  ["Dark", block(".dark")],
  ["Dark section (ink), light theme", block(".ink")],
  ["Dark section (ink), dark theme", { ...block(".ink"), ...block(".dark .ink") }],
];
for (const [theme, t] of themes) {
  console.log(`\n${theme}`);
  for (const [fg, bg, min, purpose] of pairs) {
    if (!t[fg] || !t[bg]) {
      console.log(`  ?  ${fg} on ${bg}: token missing`);
      failed++;
      continue;
    }
    const r = ratio(t[fg], t[bg]);
    const pass = r >= min;
    if (!pass) failed++;
    console.log(
      `  ${pass ? "ok  " : "FAIL"} ${r.toFixed(2).padStart(5)}:1  (min ${min})  ${fg} on ${bg}  - ${purpose}`,
    );
  }
}
console.log("\nFixed colours");
for (const [fg, bg, min, purpose] of extra) {
  const r = ratio(fg, bg);
  const pass = r >= min;
  if (!pass) failed++;
  console.log(`  ${pass ? "ok  " : "FAIL"} ${r.toFixed(2).padStart(5)}:1  (min ${min})  ${purpose}`);
}

if (failed) {
  console.error(`\n${failed} contrast check(s) failed.`);
  process.exit(1);
}
console.log("\nAll contrast checks passed.");
