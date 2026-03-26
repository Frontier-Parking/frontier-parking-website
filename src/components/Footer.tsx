import Link from "next/link";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(184,154,86,0.05),transparent_50%)]" />

      <Container size="wide" className="relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex mb-5">
              <Logo variant="light" />
            </Link>
            <p className="text-sm text-white/30 max-w-xs leading-relaxed">
              Long-term student parking near Michigan State University.
              Semester and full-year passes.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                ["Locations", "/locations"],
                ["Pricing", "/pricing"],
                ["Reserve a Spot", "/reserve"],
                ["FAQ", "/faq"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/40 hover:text-gold-light transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold mb-4">
              Contact
            </h3>
            <div className="text-sm text-white/40 space-y-2">
              <p>East Lansing, MI</p>
              <p>shilohgersenson@gmail.com</p>
              <p>(231) 631-3670</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] text-center">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} Frontier Parking LLC. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
