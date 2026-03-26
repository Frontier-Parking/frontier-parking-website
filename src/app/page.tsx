import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import LocationsPreview from "@/components/sections/LocationsPreview";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <LocationsPreview />
      <Pricing />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
