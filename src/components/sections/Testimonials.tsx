"use client";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";

const testimonials = [
  {
    quote:
      "I brought my car to MSU as a freshman and had nowhere to put it. Frontier saved me — I just park and forget about it.",
    name: "Jordan M.",
    detail: "Sophomore",
  },
  {
    quote:
      "As a parent, I just wanted something safe and reliable. Frontier was straightforward and gave us total peace of mind.",
    name: "Sarah L.",
    detail: "Parent",
  },
  {
    quote:
      "I used to circle around looking for street parking and got two tickets in one month. This was the obvious move.",
    name: "Marcus T.",
    detail: "Junior",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-warm-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(184,154,86,0.04),transparent_50%)]" />

      <Container size="wide" className="relative z-10">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-gold text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 block">
              Testimonials
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight mb-4">
              Trusted by{" "}
              <span className="italic text-green-700">students</span>
            </h2>
            <div className="w-12 h-0.5 bg-gold mx-auto" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.12}>
              <div className="bg-white rounded-2xl border border-border/50 p-8 h-full flex flex-col relative">
                {/* Quote mark */}
                <svg className="w-8 h-8 text-gold/30 mb-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>
                <p className="text-gray-500 leading-relaxed text-[15px] mb-8 flex-1">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 pt-6 border-t border-border/50">
                  <div className="w-10 h-10 rounded-full bg-green-900 flex items-center justify-center">
                    <span className="text-gold-light text-sm font-semibold">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-charcoal text-sm">
                      {t.name}
                    </div>
                    <div className="text-sage text-xs">
                      {t.detail}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
