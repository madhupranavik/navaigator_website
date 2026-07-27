import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { FloorMap } from "@/components/site/FloorMap";

const steps = [
  { title: "Upload building floor plans", body: "Share existing plans for the floors you want covered." },
  { title: "Configure destinations", body: "Define the rooms, departments and facilities visitors ask for." },
  { title: "Generate indoor navigation", body: "Plans become a structured indoor map with AI-assisted routing." },
  { title: "Visitors scan and navigate", body: "A QR code at the entrance opens guidance instantly in the browser." },
];

export function HowItWorks() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Four steps from floor plan to live wayfinding"
          body="A deliberately simple deployment path, designed to fit around the way facilities teams already work."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <ol className="relative space-y-3">
            <span
              aria-hidden="true"
              className="absolute left-[1.4rem] top-6 bottom-6 w-px bg-gradient-to-b from-primary/40 via-accent/40 to-transparent"
            />
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90}>
                <div className="surface-card relative flex items-start gap-4 rounded-2xl p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-accent)] font-display text-sm font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={140}>
            <div className="surface-card rounded-3xl p-6 sm:p-10">
              <FloorMap className="w-full text-foreground/60" />
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Floor plans become routable indoor maps with clear start and destination points.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}