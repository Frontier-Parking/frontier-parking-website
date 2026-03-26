"use client";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-green-900 text-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn direction="right">
            <div>
              <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4">
                About Frontier Parking
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                Built around a real
                <br />
                student problem
              </h2>
              <div className="space-y-4 text-green-100/80 text-lg leading-relaxed">
                <p>
                  Frontier Parking started because we saw how many MSU students
                  were stuck without parking. Freshmen can&apos;t get campus permits.
                  Street parking is unreliable. Tickets pile up. And most
                  &ldquo;solutions&rdquo; are either sketchy or overpriced.
                </p>
                <p>
                  We partnered with private lot owners near campus to offer
                  students something better: a dedicated, affordable parking
                  spot they can count on all semester — or all year.
                </p>
                <p>
                  We&apos;re not a giant parking corporation. We&apos;re a small, focused
                  company that understands the MSU student experience and built
                  something specifically for it.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  stat: "500+",
                  label: "Students served",
                },
                {
                  stat: "4",
                  label: "Campus locations",
                },
                {
                  stat: "24/7",
                  label: "Lot access",
                },
                {
                  stat: "98%",
                  label: "Renewal rate",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white/5 rounded-xl p-6 border border-white/10"
                >
                  <div className="text-3xl font-bold text-white mb-1">
                    {item.stat}
                  </div>
                  <div className="text-sm text-green-200/60">{item.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
