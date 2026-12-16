import type { Metadata } from "next";
import { getLegalDoc } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/sections/legal-doc";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getLegalDoc("privacy");
  return pageMetadata({ title: doc.title, description: doc.description, path: "/privacy" });
}

export default async function PrivacyPage() {
  const doc = await getLegalDoc("privacy");
  return <LegalDocument doc={doc} path="/privacy" />;
}
