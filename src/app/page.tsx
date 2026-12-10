import SiteShell from "@/components/layout/SiteShell";
import HeroSection from "@/components/home/HeroSection";
import TraitsWheel from "@/components/home/TraitsWheel";
import ImpactCounter from "@/components/home/ImpactCounter";
import PortfolioCards from "@/components/home/PortfolioCards";
import { getSettings, getTraits } from "@/lib/data";

// Re-render at most every 5 minutes; admin edits revalidate immediately.
export const revalidate = 300;

export default async function Home() {
  const [traits, settings] = await Promise.all([getTraits(), getSettings()]);

  return (
    <SiteShell>
      <main className="flex-1">
        <HeroSection traits={traits} settings={settings} />
        <TraitsWheel traits={traits} />
        <PortfolioCards />
        <ImpactCounter stats={settings?.stats} />
      </main>
    </SiteShell>
  );
}
