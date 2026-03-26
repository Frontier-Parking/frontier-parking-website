import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Frontier Parking. Questions about student parking near MSU?",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-green-900 text-white pt-32 pb-20 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                Contact
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
              Get in touch
            </h1>
            <p className="text-lg text-white/50 leading-relaxed">
              Questions? We&apos;re a small team that actually responds.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28 bg-warm-white">
        <Container size="narrow">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-16">
            <div className="md:col-span-2">
              <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-[0.15em] mb-6">
                Details
              </h2>
              <div className="space-y-6 text-sm text-gray-500">
                <div>
                  <p className="font-medium text-charcoal mb-1">Email</p>
                  <p>shilohgersenson@gmail.com</p>
                </div>
                <div>
                  <p className="font-medium text-charcoal mb-1">Phone</p>
                  <p>(231) 631-3670</p>
                </div>
                <div>
                  <p className="font-medium text-charcoal mb-1">Location</p>
                  <p>East Lansing, MI</p>
                </div>
                <div>
                  <p className="font-medium text-charcoal mb-1">Hours</p>
                  <p>Mon–Fri: 9am – 5pm EST</p>
                  <p className="text-gray-400 mt-1">Lots accessible 24/7</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-3">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
