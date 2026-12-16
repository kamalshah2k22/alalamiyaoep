/**
 * Placeholder system.
 *
 * Any value the owner has not yet confirmed is wrapped with `ph()`. Confirmed
 * values use `ok()`. `npm run check:placeholders` lists every `ph()` value,
 * and the production build fails while any remain (see scripts/check-placeholders.ts).
 *
 * To verify a value: replace `ph(...)` with `ok(...)` and update the text if needed.
 */
export type Status = "placeholder" | "verified";

export type Val<T = string> = {
  value: T;
  status: Status;
  /** Why it is a placeholder, or what the owner must confirm. */
  note?: string;
};

export function ph<T>(value: T, note?: string): Val<T> {
  return note ? { value, status: "placeholder", note } : { value, status: "placeholder" };
}

export function ok<T>(value: T): Val<T> {
  return { value, status: "verified" };
}

export function isPlaceholder(v: { status: Status } | null | undefined): boolean {
  return v?.status === "placeholder";
}
