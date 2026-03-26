"use client";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { PRICING } from "@/lib/constants";

export default function Pricing() {
  return (
    <section className="py-24 md:py-32 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(184,154,86,0.06),transparent_60%)]" />

      <Container size="narrow" className="relative z-10">
        <FadeIn>
          <div className="text-center mb-14">
            <span className="text-gold text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 block">
              Pricing
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight mb-4">
              Simple, transparent{" "}
              <span className="italic text-green-700">pricing</span>
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto mb-5" />
            <p className="text-gray-400 text-base max-w-md mx-auto">
              One price. No hidden fees. No surprises.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Semester */}
          <FadeIn delay={0.1}>
            <div className="rounded-2xl border border-border bg-white p-8 md:p-10 h-full flex flex-col">
              <span className="text-[11px] font-semibold text-sage uppercase tracking-[0.15em]">
                {PRICING.semester.name}
              </span>
              <div className="mt-4 mb-5">
                <span className="text-5xl font-bold text-charcoal tracking-tight">
                  ${PRICING.semester.price}
                </span>
                <span className="text-sage ml-2 text-sm">/semester</span>
              </div>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                {PRICING.semester.description}
              </p>
              <ul className="space-y-3.5 mb-10 flex-1">
                {PRICING.semester.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-gray-500">
                    <svg className="w-4 h-4 text-gold shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Button href="/reserve" variant="outline" className="w-full">
                Reserve Now
              </Button>
            </div>
          </FadeIn>

          {/* Full Year */}
          <FadeIn delay={0.2}>
            <div className="rounded-2xl bg-green-900 p-8 md:p-10 relative overflow-hidden h-full flex flex-col">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gold/10 to-transparent" />
              <div className="absolute top-5 right-5 z-10">
                <span className="bg-gold text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                  Best Value
                </span>
              </div>
              <span className="text-[11px] font-semibold text-green-300/40 uppercase tracking-[0.15em]">
                {PRICING.year.name}
              </span>
              <div className="mt-4 mb-5">
                <span className="text-5xl font-bold text-white tracking-tight">
                  ${PRICING.year.price}
                </span>
                <span className="text-green-300/40 ml-2 text-sm">/year</span>
              </div>
              <p className="text-green-100/40 text-sm mb-8 leading-relaxed">
                {PRICING.year.description}
              </p>
              <ul className="space-y-3.5 mb-10 flex-1">
                {PRICING.year.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-green-100/60">
                    <svg className="w-4 h-4 text-gold shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                href="/reserve"
                variant="gold"
                className="w-full"
              >
                Reserve Now
              </Button>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.3}>
          <p className="text-center text-sm text-gray-400 mt-8">
            Pricing may vary slightly by location. Limited availability each semester.
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
