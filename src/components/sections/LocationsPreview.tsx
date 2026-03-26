"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { LOCATIONS } from "@/lib/constants";
import { LOCATION_IMAGES } from "@/lib/images";

export default function LocationsPreview() {
  return (
    <section className="py-24 md:py-32 bg-green-900 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(184,154,86,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.03),transparent_50%)]" />

      <Container size="wide" className="relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <span className="text-gold text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 block">
                Locations
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-[1.1]">
                Parking across{" "}
                <span className="italic text-gold-light">campus</span>
              </h2>
            </div>
            <Button href="/locations" variant="secondary" size="sm" className="!bg-transparent !border-white/20 !text-white hover:!bg-white/10">
              View All Locations
            </Button>
          </div>
        </FadeIn>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Large featured card */}
          <FadeIn delay={0.1} className="md:col-span-7">
            <Link
              href={`/locations/${LOCATIONS[0].slug}`}
              className="group block rounded-2xl overflow-hidden relative h-full min-h-[320px] md:min-h-[420px]"
            >
              <Image
                src={LOCATION_IMAGES[0]}
                alt={LOCATIONS[0].name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {LOCATIONS[0].available && (
                <div className="absolute top-5 right-5">
                  <span className="bg-gold text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    Spots Available
                  </span>
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <span className="text-white/50 text-[11px] font-medium uppercase tracking-wider block mb-2">
                  {LOCATIONS[0].distance}
                </span>
                <h3 className="text-2xl font-semibold text-white mb-1.5">
                  {LOCATIONS[0].name}
                </h3>
                <p className="text-white/60 text-sm max-w-sm">
                  {LOCATIONS[0].shortDescription}
                </p>
              </div>
            </Link>
          </FadeIn>

          {/* Right stacked cards */}
          <div className="md:col-span-5 grid grid-rows-2 gap-4">
            {LOCATIONS.slice(1, 3).map((location, i) => (
              <FadeIn key={location.slug} delay={0.15 + i * 0.1}>
                <Link
                  href={`/locations/${location.slug}`}
                  className="group block rounded-2xl overflow-hidden relative h-full min-h-[160px] md:min-h-0"
                >
                  <Image
                    src={LOCATION_IMAGES[i + 1]}
                    alt={location.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  {location.available && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-gold text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                        Available
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 p-5">
                    <span className="text-white/50 text-[10px] font-medium uppercase tracking-wider block mb-1.5">
                      {location.distance}
                    </span>
                    <h3 className="text-lg font-semibold text-white">
                      {location.name}
                    </h3>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          {/* Bottom wide card */}
          <FadeIn delay={0.3} className="md:col-span-12">
            <Link
              href={`/locations/${LOCATIONS[3].slug}`}
              className="group block rounded-2xl overflow-hidden relative min-h-[200px] md:min-h-[220px]"
            >
              <Image
                src={LOCATION_IMAGES[3]}
                alt={LOCATIONS[3].name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
              {LOCATIONS[3].available && (
                <div className="absolute top-5 right-5">
                  <span className="bg-gold text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    Spots Available
                  </span>
                </div>
              )}
              <div className="absolute bottom-0 left-0 p-7">
                <span className="text-white/50 text-[11px] font-medium uppercase tracking-wider block mb-2">
                  {LOCATIONS[3].distance}
                </span>
                <h3 className="text-2xl font-semibold text-white mb-1">
                  {LOCATIONS[3].name}
                </h3>
                <p className="text-white/60 text-sm max-w-md">
                  {LOCATIONS[3].shortDescription}
                </p>
              </div>
            </Link>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
