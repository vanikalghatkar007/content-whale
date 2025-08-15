
import Hero from "@/components/Hero";
import SolutionsGrid from "@/components/SolutionsGrid";
import PricingCalculator from "@/components/PricingCalculator";
import TopFeatures from "@/components/TopFeatures";
import Metrics from "@/components/Metrics";
import Mentions from "@/components/Mentions";
import CaseStudyStrip from "@/components/CaseStudyStrip";
import Testimonials from "@/components/Testimonials";
import Resources from "@/components/Resources";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export default function Page() {
  return (
    <>
      <Hero />
      <SolutionsGrid />
      <PricingCalculator />
      <TopFeatures />
      <Metrics />
      <Mentions />
      <CaseStudyStrip />
      <Testimonials />
      <Resources />
      <FAQ />
      <FinalCTA />
    </>
  );
}
