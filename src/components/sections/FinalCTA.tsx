"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { IMAGES } from "@/lib/images";

export default function FinalCTA() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      <Image
        src={IMAGES.campus1}
        alt="University campus"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/90 via-green-900/80 to-green-900/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(184,154,86,0.08),transparent_50%)]" />

      <Container className="relative z-10">
        <FadeIn>
          <div className="max-w-xl">
            <span className="text-gold text-[11px] font-semibold uppercase tracking-[0.2em] mb-5 block">
              Limited Spots
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6">
              Secure your spot
              <br />
              <span className="italic text-gold-light">before they&apos;re gone</span>
            </h2>
            <div className="w-12 h-0.5 bg-gold mb-6" />
            <p className="text-white/45 text-lg leading-relaxed mb-10 max-w-md">
              Spots fill up every semester. Reserve now and start the year with
              one less thing to worry about.
            </p>
            <Button
              href="/reserve"
              size="lg"
              variant="gold"
              className="!px-10"
            >
              Reserve a Spot
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
