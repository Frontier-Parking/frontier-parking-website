import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FinalCTA from "@/components/sections/FinalCTA";
import { LOCATIONS, PRICING } from "@/lib/constants";
import { LOCATION_IMAGES } from "@/lib/images";
import LocationFeatures from "./LocationFeatures";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return LOCATIONS.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = LOCATIONS.find((l) => l.slug === slug);
  if (!location) return {};
  return {
    title: `${location.name} Parking`,
    description: location.description,
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const locationIndex = LOCATIONS.findIndex((l) => l.slug === slug);
  if (locationIndex === -1) notFound();
  const location = LOCATIONS[locationIndex];

  return (
    <>
      <section className="relative pt-20">
        <div className="relative h-[50vh] min-h-[400px]">
          <Image
            src={LOCATION_IMAGES[locationIndex]}
            alt={location.name}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
          <div className="absolute bottom-0 left-0 right-0">
            <Container className="pb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10 bg-gold" />
                <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                  {location.neighborhood}
                </span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white tracking-tight mb-3">
                {location.name}
              </h1>
              <p className="text-white/50 text-sm">{location.distance}</p>
            </Container>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <p className="text-gray-600 text-lg leading-relaxed mb-12">
                {location.description}
              </p>

              <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.15em] mb-6">
                What&apos;s Included
              </h2>
              <LocationFeatures features={location.features} />
            </div>

            <div>
              <div className="bg-white rounded-2xl border border-border p-7 sticky top-28">
                <h3 className="font-semibold text-charcoal mb-1">
                  Parking Passes
                </h3>
                <p className="text-xs text-gray-400 mb-6">
                  {location.name}
                </p>

                <div className="space-y-3 mb-6">
                  <div className="p-4 rounded-xl border border-border">
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm font-medium text-charcoal">Semester</span>
                      <span className="text-lg font-bold text-charcoal">${PRICING.semester.price}</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border-2 border-green-700 bg-green-50/30 relative">
                    <span className="absolute -top-2 right-3 bg-gold text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                      Best Value
                    </span>
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm font-medium text-charcoal">Full Year</span>
                      <span className="text-lg font-bold text-charcoal">${PRICING.year.price}</span>
                    </div>
                  </div>
                </div>

                <Button href={`/reserve?location=${location.slug}`} className="w-full mb-3">
                  Reserve This Spot
                </Button>
                <p className="text-[11px] text-center text-gray-400">
                  Limited spots. Pricing may vary.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
