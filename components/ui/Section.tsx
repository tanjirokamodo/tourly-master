import { cn } from "@/lib/cn";
import { Container } from "./Container";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, eyebrow, title, intro, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", className)}>
      <Container>
        {(eyebrow || title || intro) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && (
              <h2 className="heading-display text-3xl text-[var(--fg)] sm:text-4xl">{title}</h2>
            )}
            {intro && <p className="mt-4 text-[var(--fg-muted)]">{intro}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
