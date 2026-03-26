"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { IMAGES } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden">
      <Image
        src={IMAGES.hero}
        alt={IMAGES.heroAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/85 via-green-900/65 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-green-900/50 via-transparent to-transparent" />

      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <FadeIn delay={0.2}>
                <div className="inline-flex items-center gap-2.5 bg-white/[0.08] backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/70 text-xs font-medium tracking-wide">
                    Spots available for Fall 2026
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.08] tracking-tight mb-7">
                  Affordable
                  <br />
                  long-term parking
                  <br />
                  <span className="italic text-gold-light">near MSU</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.4}>
                <p className="text-base sm:text-lg text-white/50 leading-relaxed mb-10 max-w-lg">
                  Long-term semester and full-year parking passes for Michigan
                  State students. Close to campus, available 24/7, and no permits
                  required.
                </p>
              </FadeIn>

              <FadeIn delay={0.5}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    href="/reserve"
                    size="lg"
                    variant="gold"
                    className="!font-semibold !px-10"
                  >
                    Reserve a Spot
                  </Button>
                  <Button
                    href="/pricing"
                    size="lg"
                    variant="outline"
                    className="!border-white/20 !text-white hover:!bg-white/10 !font-medium"
                  >
                    View Pricing
                  </Button>
                </div>
              </FadeIn>
            </div>

            {/* Desktop stats card */}
            <FadeIn delay={0.6} direction="left">
              <div className="hidden lg:block">
                <div className="bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-3xl p-8 ml-auto max-w-sm">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center">
                        <svg className="w-6 h-6 text-gold-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">24/7</div>
                        <div className="text-xs text-white/35">Lot Access</div>
                      </div>
                    </div>

                    <div className="h-px bg-white/[0.06]" />

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center">
                        <svg className="w-6 h-6 text-gold-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">$345</div>
                        <div className="text-xs text-white/35">Per Semester</div>
                      </div>
                    </div>

                    <div className="h-px bg-white/[0.06]" />

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center">
                        <svg className="w-6 h-6 text-gold-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">4</div>
                        <div className="text-xs text-white/35">Campus Locations</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Mobile stats */}
          <FadeIn delay={0.6}>
            <div className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/10 max-w-sm lg:hidden">
              <div>
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-xs text-white/30 mt-1">Lot Access</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">$345</div>
                <div className="text-xs text-white/30 mt-1">Per Semester</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">4</div>
                <div className="text-xs text-white/30 mt-1">Locations</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-warm-white to-transparent" />
    </section>
  );
}
