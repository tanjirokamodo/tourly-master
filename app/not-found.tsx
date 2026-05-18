import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-brand-600">404</p>
        <h1 className="heading-display mt-4 text-3xl sm:text-4xl">Off the map.</h1>
        <p className="mt-3 max-w-md text-[var(--fg-muted)]">
          The page you're looking for isn't where it should be. Try the catalogue instead — there
          are forty trips on it and one might catch your eye.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="outline">
            Back home
          </Button>
          <Button href="/tours" variant="primary">
            Browse tours
          </Button>
        </div>
      </div>
    </Container>
  );
}
