import "./globals.css";
import Footer from "@/components/Footer";
import AboutUsSection from "@/components/landing-page/AboutUsSection";
import BackToTopButton from "@/components/landing-page/BackToTopButton";
import CreateProjectCard from "@/components/landing-page/CreateProjectCard";
import Dashboard from "@/components/landing-page/Dashboard";
import FeatureCard from "@/components/landing-page/FeatureCard";
import HeroSection from "@/components/landing-page/HeroSection";
import NavbarBeforeLoginLandingPage from "@/components/landing-page/NavbarBeforeLoginLandingPage";
import { Questions } from "@/components/landing-page/Question";
import StepCard from "@/components/landing-page/StepCard";

const LandingPage = async () => {
  return (
    <>
      
        <NavbarBeforeLoginLandingPage />
     
      <main className="relative w-full max-w-560 overflow-hidden min-h-screen bg-transparent">
        <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#ffffff_0%,#f0fdf4_35%,#ecfdf5_65%,#ffffff_100%)]" />

        <div className="relative z-10">



          <section id="hero" className="px-10">
              <HeroSection />
          </section>
          <section className="z-50 bottom-10 right-15 fixed">
              <BackToTopButton/>
          </section>

          <section id="howitwork" className="scroll-mt-24">
            <StepCard />
          </section>

          <section id="feature" className="scroll-mt-24">
            <FeatureCard />
          </section>

          <section id="dashboard" className="scroll-mt-24">
            <Dashboard />
          </section>

          <section id="about-us" className="scroll-mt-24">
            <AboutUsSection/>
          </section>

          <Questions />
          <CreateProjectCard />
        </div>
      </main>
      <div className="z-1">
        <Footer />
      </div>
    </>
  );
};

export default LandingPage;
