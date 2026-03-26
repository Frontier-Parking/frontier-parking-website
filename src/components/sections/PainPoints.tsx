"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";

const painPoints = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    title: "No campus parking for freshmen",
    description:
      "MSU typically doesn't let freshmen buy parking permits. You bring your car to school, but there's nowhere to officially put it.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Constantly moving your car",
    description:
      "Street parking means time limits, meters, and shuffling your car around. It's a daily headache you shouldn't have to deal with.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
    title: "Tickets and towing risk",
    description:
      "Park in the wrong spot for five minutes and you're hit with a $50 ticket — or worse, your car gets towed. It adds up fast.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    title: "Parking far from campus",
    description:
      "The free spots are always far away. Walking 20 minutes in Michigan winter to get to your car isn't exactly ideal.",
  },
];

export default function PainPoints() {
  return (
    <section className="py-20 md:py-28 bg-warm-white">
      <Container>
        <SectionHeading
          label="The Problem"
          title="Student parking at MSU is broken"
          subtitle="If you've brought a car to campus, you already know the drill. The university can't give you a spot, so you're stuck figuring it out on your own."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {painPoints.map((point, i) => (
            <FadeIn key={point.title} delay={i * 0.1}>
              <div className="bg-white rounded-xl p-8 border border-border hover:border-green-700/20 transition-colors group">
                <div className="w-12 h-12 rounded-lg bg-red-50 text-red-500 flex items-center justify-center mb-5 group-hover:bg-red-100 transition-colors">
                  {point.icon}
                </div>
                <h3 className="text-lg font-semibold text-charcoal mb-2">
                  {point.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
