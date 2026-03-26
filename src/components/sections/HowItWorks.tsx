"use client";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";

const steps = [
  {
    number: "01",
    title: "Choose your location",
    description: "Pick the lot closest to your dorm or classes.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Select your pass",
    description: "Semester or full-year — one simple price.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Reserve online",
    description: "Lock in your spot in just a few minutes.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Park & forget",
    description: "24/7 access, no tickets, no stress.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125v-1.5c0-3.073-1.646-5.827-4.18-7.069M12.75 5.25v-.878a2.25 2.25 0 10-4.5 0v.878m4.5 0H8.25" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 md:py-32 bg-warm-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-green-50/80 to-transparent rounded-full -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-gold/5 to-transparent rounded-full translate-y-1/2 -translate-x-1/4" />

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Left heading */}
          <div className="lg:col-span-4">
            <FadeIn>
              <div className="lg:sticky lg:top-32">
                <span className="text-gold text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 block">
                  How It Works
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight mb-5 leading-[1.1]">
                  Getting started is{" "}
                  <span className="italic text-green-700">easy</span>
                </h2>
                <div className="w-12 h-0.5 bg-gold mb-6" />
                <p className="text-gray-400 leading-relaxed text-[15px]">
                  No complicated permits, no campus bureaucracy. Just pick a spot and park.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right cards */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {steps.map((step, i) => (
                <FadeIn key={step.number} delay={i * 0.1}>
                  <div className="group relative bg-white rounded-2xl p-7 border border-border/50 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5 transition-all duration-500 h-full">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-green-900 flex items-center justify-center text-gold-light group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                        {step.icon}
                      </div>
                      <span className="text-[36px] font-serif italic text-cream leading-none select-none">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-charcoal mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-[14px] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
