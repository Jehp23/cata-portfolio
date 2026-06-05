"use client";

import { CursorGlow } from "@/components/effects/CursorGlow";
import { Fireflies } from "@/components/effects/Fireflies";
import { FloatingLeaves } from "@/components/effects/FloatingLeaves";
import { ForestCanopy } from "@/components/effects/ForestCanopy";
import { OrganicDivider } from "@/components/effects/OrganicDivider";
import { ScrollBee } from "@/components/effects/ScrollBee";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedProject } from "@/components/home/FeaturedProject";
import { Hero } from "@/components/home/Hero";
import { SkillsSection } from "@/components/home/SkillsSection";
import { WorkGrid } from "@/components/home/WorkGrid";
import { MusicPlayer } from "@/components/layout/MusicPlayer";
import { Navigation } from "@/components/layout/Navigation";
import { AmbientAudioProvider } from "@/contexts/AmbientAudioContext";
import { LocaleProvider } from "@/contexts/LocaleContext";

function HomeContent() {
  return (
    <>
      <ScrollProgress />
      <ForestCanopy />
      <FloatingLeaves count={12} />
      <Fireflies count={18} />
      <ScrollBee />
      <CursorGlow />
      <Navigation />
      <MusicPlayer />
      <main className="relative">
        <Hero />
        <OrganicDivider />
        <FeaturedProject />
        <OrganicDivider flip />
        <WorkGrid />
        <OrganicDivider />
        <AboutSection />
        <SkillsSection />
        <OrganicDivider flip />
        <ContactSection />
      </main>
    </>
  );
}

export function HomePage() {
  return (
    <LocaleProvider>
      <AmbientAudioProvider>
        <HomeContent />
      </AmbientAudioProvider>
    </LocaleProvider>
  );
}
