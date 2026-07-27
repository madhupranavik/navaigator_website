import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import solutionPhone from "@/assets/solution-phone.jpg";

const highlights = [
  "No app installation",
  "AI-powered routing",
  "Step-by-step guidance",
  "Works across multiple building types",
  "Designed for accessibility",
];

export function Solution() {
  return (
    <section className="relative overflow-hidden bg-card py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal className="order-2 lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            The solution
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
            Scan a QR code. Start walking.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            NavAIgator turns a building's floor plans into a navigable indoor map. Visitors scan a
            QR code at an entrance or lobby and receive intuitive, step-by-step directions in their
            mobile browser.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/12 text-success">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Button asChild variant="hero" size="lg" className="mt-9">
            <Link to="/solutions">
              See where it fits <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={120}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full opacity-30 blur-3xl"
              style={{ background: "var(--gradient-accent)" }}
            />
            <img
              src={solutionPhone}
              alt="Isometric illustration of a phone showing an indoor route beside a QR code stand"
              width={1200}
              height={912}
              loading="lazy"
              className="animate-float relative w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}