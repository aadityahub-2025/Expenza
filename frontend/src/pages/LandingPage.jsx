import { useAuth } from "../context/AuthContext";
import LandingNavbar from "../components/landing/LandingNavbar";
import HeroSection from "../components/landing/HeroSection";
import ValueSection from "../components/landing/ValueSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import ProductShowcase from "../components/landing/ProductShowcase";
import HowItWorks from "../components/landing/HowItWorks";
import BenefitsSection from "../components/landing/BenefitsSection";
import FinalCTA from "../components/landing/FinalCTA";
import LandingFooter from "../components/landing/LandingFooter";

export default function LandingPage() {
  const { token } = useAuth();

  return (
    <main className="fintech-canvas min-h-screen overflow-x-hidden text-[#0F172A] dark:text-[#F9FAFB]">
      <LandingNavbar isAuthenticated={Boolean(token)} />
      <HeroSection isAuthenticated={Boolean(token)} />
      <ValueSection />
      <FeaturesSection />
      <ProductShowcase />
      <HowItWorks />
      <BenefitsSection />
      <FinalCTA isAuthenticated={Boolean(token)} />
      <LandingFooter />
    </main>
  );
}
