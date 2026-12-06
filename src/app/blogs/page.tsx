import type { Metadata } from "next";
import ComingSoon from "@/components/coming-soon";
import { siteUrl } from "@/data/structured-data";

export const metadata: Metadata = {
  title: "Blogs — Chetana Patel",
  description: "Blogs are coming soon.",
  alternates: { canonical: `${siteUrl}blogs/` },
};

export default function BlogsPage() {
  return <ComingSoon title="Blogs" />;
}
