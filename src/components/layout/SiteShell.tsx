import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getNavigation, getSettings } from "@/lib/data";

/** Server-rendered navbar + footer around a public page's content. */
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const [navigation, settings] = await Promise.all([getNavigation(), getSettings()]);

  return (
    <>
      <Navbar navigation={navigation} settings={settings} />
      {children}
      <Footer navigation={navigation} settings={settings} />
    </>
  );
}
