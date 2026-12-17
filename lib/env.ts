/**
 * Public environment configuration. Values are read at build time for static
 * pages. See .env.example for every variable.
 */

import { placeholdersRemain } from "./build-status";

const PRODUCTION_URL = "https://alalamiyaoep.com";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  // Canonical URLs must never point at localhost or a preview host by accident.
  if (!raw || /localhost|127\.0\.0\.1/.test(raw)) return PRODUCTION_URL;
  return raw.replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();

/** "production" | "preview" | "development" */
export const deployEnv: "production" | "preview" | "development" = (() => {
  const vercel = process.env.NEXT_PUBLIC_VERCEL_ENV;
  if (vercel === "production" || vercel === "preview" || vercel === "development") return vercel;
  return process.env.NODE_ENV === "production" ? "production" : "development";
})();

/**
 * The real, public site: a production deployment with no placeholders left.
 * Anything else is a review copy (kept out of search engines).
 */
export const isLaunched: boolean = deployEnv === "production" && !placeholdersRemain;

/** Placeholder markers: on everywhere except the launched site, unless set explicitly. */
export const showPlaceholderMarkers: boolean = (() => {
  const flag = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_MARKERS;
  if (flag === "true") return true;
  if (flag === "false") return false;
  return !isLaunched;
})();

export const publicWhatsAppOverride = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || undefined;
export const publicEmailOverride = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined;
