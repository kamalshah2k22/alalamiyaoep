/**
 * Finds placeholder values (`status: "placeholder"`) anywhere in a content
 * export. Shared by `scripts/check-placeholders.ts` and the site build status.
 */
export type FoundPlaceholder = { key: string; shown: unknown; note?: string };

export function findPlaceholders(node: unknown, path = "", out: FoundPlaceholder[] = []): FoundPlaceholder[] {
  if (Array.isArray(node)) {
    node.forEach((item, i) => findPlaceholders(item, `${path}[${i}]`, out));
    return out;
  }
  if (node && typeof node === "object") {
    const obj = node as Record<string, unknown>;
    if (obj.status === "placeholder") {
      const shown = "value" in obj ? obj.value : (obj.title ?? obj.name ?? obj.intro ?? "(section)");
      out.push({ key: path, shown, note: typeof obj.note === "string" ? obj.note : undefined });
    }
    for (const [k, v] of Object.entries(obj)) {
      if (k === "value" && obj.status) continue; // do not descend into a placeholder's own value
      findPlaceholders(v, path ? `${path}.${k}` : k, out);
    }
  }
  return out;
}
