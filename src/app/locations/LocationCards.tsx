"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { LOCATIONS } from "@/lib/constants";
import { LOCATION_IMAGES } from "@/lib/images";

type LocationCardsProps = {
  locations: typeof LOCATIONS;
};

export default function LocationCards({ locations }: LocationCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {locations.map((location, i) => (
        <FadeIn key={location.slug} delay={i * 0.1}>
          <Link
            href={`/locations/${location.slug}`}
            className="group block rounded-2xl overflow-hidden bg-white border border-border/60 hover:shadow-xl hover:shadow-black/5 transition-all duration-500"
          >
            <div className="relative h-56 md:h-64 overflow-hidden">
              <Image
                src={LOCATION_IMAGES[i]}
                alt={location.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-5">
                <span className="text-white/70 text-xs font-medium uppercase tracking-wider">
                  {location.distance}
                </span>
              </div>
              {location.available && (
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-green-800 text-[11px] font-semibold px-3 py-1.5 rounded-full">
                    Spots Available
                  </span>
                </div>
              )}
            </div>

            <div className="p-7">
              <h2 className="text-xl font-semibold text-charcoal group-hover:text-green-800 transition-colors mb-2">
                {location.name}
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                {location.shortDescription}
              </p>
              <span className="text-green-800 text-sm font-medium group-hover:underline">
                View Details &amp; Reserve
              </span>
            </div>
          </Link>
        </FadeIn>
      ))}
    </div>
  );
}
