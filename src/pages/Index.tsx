import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import RankSystem from "@/components/RankSystem";
import HunterClasses from "@/components/HunterClasses";
import AboutSection from "@/components/AboutSection";
import SocialLinks from "@/components/SocialLinks";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <RankSystem />
        <section id="classes">
          <HunterClasses />
        </section>
        <section id="about">
          <AboutSection />
        </section>
        <SocialLinks />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
