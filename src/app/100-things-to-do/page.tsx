import type { Metadata } from "next";
import ComingSoon from "@/components/coming-soon";
import { siteUrl } from "@/data/structured-data";

export const metadata: Metadata = {
  title: "100 Things to do — Chetana Patel",
  description: "100 Things to do is coming soon.",
  alternates: { canonical: `${siteUrl}100-things-to-do/` },
};

export default function HundredThingsPage() {
  return <ComingSoon title="100 Things to do" />;
}
