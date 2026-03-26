import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ReserveForm from "./ReserveForm";

export const metadata: Metadata = {
  title: "Reserve Your Spot",
  description:
    "Reserve your student parking spot near Michigan State University. Choose your location and pass, and secure your spot today.",
};

export default function ReservePage() {
  return (
    <>
      <section className="bg-green-900 text-white pt-32 pb-20 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                Reserve
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
              Secure your spot
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Choose your location and pass below. You&apos;ll have your parking
              sorted in under two minutes.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <Container size="narrow">
          <ReserveForm />
        </Container>
      </section>
    </>
  );
}
