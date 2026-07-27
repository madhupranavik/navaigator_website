import { Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { observations } from "@/data/site";

export function Observations() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Research notes"
          title="What early conversations have taught us"
          body="We have no customers yet. These are observations gathered while researching the problem with people who work in and visit complex buildings."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {observations.map((note, i) => (
            <Reveal key={note} delay={i * 70}>
              <figure className="surface-card h-full rounded-2xl p-7">
                <Quote className="h-5 w-5 text-primary/50" />
                <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                  {note}
                </blockquote>
                <figcaption className="mt-5 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Observation
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}