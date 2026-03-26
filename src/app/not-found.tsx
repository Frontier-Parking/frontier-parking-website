import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-warm-white">
      <Container>
        <div className="text-center max-w-md mx-auto">
          <span className="text-7xl font-serif font-bold text-green-800/10 block mb-4">
            404
          </span>
          <h1 className="font-serif text-3xl md:text-4xl text-charcoal tracking-tight mb-4">
            Page not found
          </h1>
          <p className="text-gray-500 leading-relaxed mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href="/">Back to Home</Button>
            <Button href="/locations" variant="secondary">
              View Locations
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
