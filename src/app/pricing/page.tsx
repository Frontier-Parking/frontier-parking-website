import type { Metadata } from "next";
import Pricing from "@/components/sections/Pricing";
import FinalCTA from "@/components/sections/FinalCTA";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Semester and full-year student parking passes near Michigan State University. Starting at $345.",
};

export default function PricingPage() {
  return (
    <>
      <section className="bg-green-900 text-white pt-32 pb-20 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                Pricing
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
              Simple, honest pricing
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              One price for the whole semester or year. No hidden fees.
            </p>
          </div>
        </Container>
      </section>

      <Pricing />
      <FinalCTA />
    </>
  );
}
