import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FinalCTA from "@/components/sections/FinalCTA";
import { LOCATIONS } from "@/lib/constants";
import LocationCards from "./LocationCards";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Find student parking near Michigan State University. Browse our lots across East Campus, Brody, North, and South neighborhoods.",
};

export default function LocationsPage() {
  return (
    <>
      <section className="bg-green-900 text-white pt-32 pb-20 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                Locations
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
              Find parking near you
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Four locations across campus. Pick the one closest to where you
              live or take classes.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28 bg-warm-white">
        <Container>
          <LocationCards locations={LOCATIONS} />
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
