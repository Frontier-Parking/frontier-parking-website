import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Frontier Parking — student parking near Michigan State University.",
};

export default function FAQPage() {
  return (
    <>
      <section className="bg-green-900 text-white pt-32 pb-20 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                FAQ
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
              Common questions
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Everything you need to know about parking with Frontier.
            </p>
          </div>
        </Container>
      </section>

      <FAQ />
      <FinalCTA />
    </>
  );
}
