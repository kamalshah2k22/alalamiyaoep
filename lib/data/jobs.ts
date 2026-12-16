/**
 * RESERVED EXTENSION POINT: live job openings.
 *
 * Not used in this build. When a job board is added (for example backed by
 * Supabase), implement these functions against the database and add pages under
 * /app/job-seekers/openings. Page code should only ever call these functions.
 *
 * Suggested Supabase table `opportunities`:
 *   id uuid pk, slug text unique, title text, field_slug text, destination_slug text,
 *   headcount int, status text check (status in ('open','closed','draft')),
 *   summary text, requirements text[], published_at timestamptz, closes_at timestamptz
 *
 * Rules that still apply: no salary or fee figures without owner and legal
 * approval, and no guarantees of selection or visas.
 */

export type OpportunityStatus = "open" | "closed" | "draft";

export type Opportunity = {
  id: string;
  slug: string;
  title: string;
  fieldSlug: string;
  destinationSlug: string;
  headcount: number | null;
  status: OpportunityStatus;
  summary: string;
  requirements: string[];
  publishedAt: string;
  closesAt: string | null;
};

export async function getOpenOpportunities(): Promise<Opportunity[]> {
  return [];
}

export async function getOpportunityBySlug(slug: string): Promise<Opportunity | null> {
  void slug;
  return null;
}
