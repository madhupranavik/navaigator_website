import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";

const criteria = [
  "A building where visitors regularly ask staff for directions",
  "Existing floor plans in any common format",
  "A team willing to give candid feedback during the pilot",
];

export function PilotPartners() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="hero-surface relative overflow-hidden rounded-[2rem] px-6 py-16 sm:px-14 lg:px-20">
            <div
              aria-hidden="true"
              className="animate-aurora pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(circle, var(--primary), transparent 65%)" }}
            />
            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Pilot collaboration
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-secondary-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
                  Looking for pilot partners
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary-foreground/70">
                  We are inviting hospitals, universities and organizations that want to test
                  indoor navigation in a real environment. Pilots are scoped, collaborative and
                  focused on learning what visitors genuinely need.
                </p>
                <p className="mt-6 font-display text-lg text-secondary-foreground">
                  Let's build the future of indoor navigation together.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild variant="hero" size="lg">
                    <Link to="/contact" hash="pilot">
                      Become a Pilot Partner <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="glass" size="lg">
                    <Link to="/contact" hash="demo">
                      Book a Demo
                    </Link>
                  </Button>
                </div>
              </div>

              <ul className="glass-dark space-y-4 rounded-2xl p-7">
                <li className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-foreground/60">
                  A good pilot looks like
                </li>
                {criteria.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-secondary-foreground/85"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}