import type { Metadata } from "next";
import DocsPage from "@/components/product/DocsPage";
import { getGuide } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Documentation — UNOPE",
  description: "Your first payment workflow, from a sandbox key to a reviewable outcome.",
};

export default function Page() {
  return <DocsPage guide={getGuide("getting-started")!} />;
}
