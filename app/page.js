import dynamic from "next/dynamic";
import LazySection from "@/components/LazySection";

import Hero from "@/components/Hero";

const AboutCards = dynamic(() => import("@/components/AboutCards"));
const SectionTitle = dynamic(() => import("@/components/SectionTitle"));
const ProjectShowcase = dynamic(() => import("@/components/ProjectShowcase"));
const SkillSet = dynamic(() => import("@/components/SkillSet"));
const CrimeSceneEffect = dynamic(() => import("@/components/CrimeSceneEffect"));
const ProfileSection = dynamic(() => import("@/components/ProfileSection"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const LastWord = dynamic(() => import("@/components/LastWord"));

const Page = () => {
  return (
    <main className="overflow-x-clip">
      <Hero />

      <LazySection>
        <AboutCards />
      </LazySection>

      <LazySection>
        <SectionTitle />
      </LazySection>

      <LazySection>
        <ProjectShowcase />
      </LazySection>

      <LazySection>
        <SkillSet />
      </LazySection>

      <LazySection>
        <CrimeSceneEffect />
      </LazySection>

      <LazySection>
        <ProfileSection />
      </LazySection>

      <LazySection>
        <Testimonials />
      </LazySection>

      <LazySection>
        <LastWord />
      </LazySection>
    </main>
  );
};

export default Page;