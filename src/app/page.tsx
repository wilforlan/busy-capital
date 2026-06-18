import { AboutSection } from "@/components/about-section";
import { FocusSection } from "@/components/focus-section";
import { FoundersSection } from "@/components/founders-section";
import { HeroSection } from "@/components/hero-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThesisSection } from "@/components/thesis-section";
import { UpdatesSection } from "@/components/updates-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ThesisSection />
        <FocusSection />
        <FoundersSection />
        <UpdatesSection />
      </main>
      <SiteFooter />
    </>
  );
}
