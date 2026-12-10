import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import { getFilms, getProjects } from "@/lib/data";
import VisualNarrativeView from "./VisualNarrativeView";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Visual Narrative",
  description: "Films, 3D visualization and calligraphy by Prof. Sameer Sahasrabudhe.",
};

export default async function VisualNarrativePage() {
  const [films, projects] = await Promise.all([getFilms(), getProjects()]);

  return (
    <SiteShell>
      <VisualNarrativeView films={films} projects={projects} />
    </SiteShell>
  );
}
