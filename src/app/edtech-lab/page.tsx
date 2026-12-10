import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import { getResearch } from "@/lib/data";
import EdtechLabView from "./EdtechLabView";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "EdTech Lab",
  description: "EdTech research and learner-centric MOOC design by Prof. Sameer Sahasrabudhe.",
};

export default async function EdtechLabPage() {
  const research = await getResearch();

  return (
    <SiteShell>
      <EdtechLabView research={research} />
    </SiteShell>
  );
}
