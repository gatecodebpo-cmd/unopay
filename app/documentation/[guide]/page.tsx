import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocsPage from "@/components/product/DocsPage";
import { GUIDES, getGuide } from "@/lib/docs";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.filter((g) => g.slug !== "getting-started").map((g) => ({ guide: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  const g = getGuide((await params).guide);
  return { title: `${g?.nav ?? "Documentation"} — UNOPE Documentation`, description: g?.lead };
}

export default async function Page({ params }: { params: Promise<{ guide: string }> }) {
  const g = getGuide((await params).guide);
  if (!g) notFound();
  return <DocsPage guide={g} />;
}
