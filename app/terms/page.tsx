import type { Metadata } from "next";
import { getLegalDoc } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/sections/legal-doc";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getLegalDoc("terms");
  return pageMetadata({ title: doc.title, description: doc.description, path: "/terms" });
}

export default async function TermsPage() {
  const doc = await getLegalDoc("terms");
  return <LegalDocument doc={doc} path="/terms" />;
}
