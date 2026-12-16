/**
 * RESERVED EXTENSION POINT: lead persistence.
 *
 * Today, form submissions are delivered by email only (see app/api/contact/route.ts).
 * To store leads later, implement `saveLead` (for example an insert into a Supabase
 * `leads` table using a server-only service key) and call it from the route handler
 * before sending the email. Keep CNIC and passport numbers out of any stored data.
 *
 * Suggested Supabase table `leads`:
 *   id uuid pk, kind text check (kind in ('employer','job-seeker')), payload jsonb,
 *   created_at timestamptz default now(), handled boolean default false
 */
import type { ContactPayload } from "@/lib/contact-schema";

export type StoredLead = { id: string; kind: ContactPayload["kind"]; createdAt: string };

export async function saveLead(payload: ContactPayload): Promise<StoredLead | null> {
  void payload;
  return null;
}
