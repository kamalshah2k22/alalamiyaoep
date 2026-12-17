/**
 * Whether any content is still a placeholder. While it is, the site is a review
 * copy: search engines are kept out and placeholder markers are shown, even on
 * a production deployment. The real-domain launch build cannot get here with
 * placeholders, because scripts/check-placeholders.ts stops it.
 */
import * as company from "../content/company";
import * as destinations from "../content/destinations";
import * as faqs from "../content/faqs";
import * as fields from "../content/fields";
import * as legal from "../content/legal";
import * as licence from "../content/licence";
import * as navigation from "../content/navigation";
import * as pages from "../content/pages";
import * as processContent from "../content/process";
import * as services from "../content/services";
import * as site from "../content/site";
import * as testimonials from "../content/testimonials";
import { findPlaceholders } from "./placeholders";

const modules = [
  company,
  destinations,
  faqs,
  fields,
  legal,
  licence,
  navigation,
  pages,
  processContent,
  services,
  site,
  testimonials,
];

export const placeholderCount = modules.reduce((n, mod) => n + findPlaceholders(mod).length, 0);
export const placeholdersRemain = placeholderCount > 0;
