import { Blocks, Gauge, HeartHandshake, Rocket, ScanEye, Accessibility } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";

const reasons = [
  { icon: Gauge, title: "Simple deployment", body: "Start with floor plans and destinations — no hardware rollout required to begin." },
  { icon: ScanEye, title: "No dedicated app", body: "Visitors use the browser they already have, from the first scan." },
  { icon: HeartHandshake, title: "Intuitive experience", body: "Guidance is written and drawn for someone walking, not studying a map." },
  { icon: Rocket, title: "Built to scale", body: "Structured for more floors, more buildings and more destinations over time." },
  { icon: Accessibility, title: "Accessible by design", body: "Clear contrast, readable type and considered routing for different needs." },
  { icon: Blocks, title: "Smart building ready", body: "Designed to sit alongside the other digital layers of a modern building." },
];

export function WhyNavaigator() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why NavAIgator"
          title="Practical benefits, not promises"
          body="What an organization can reasonably expect from working with us at this stage."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 70}>
              <div className="surface-card h-full rounded-2xl p-7">
                <reason.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-base font-semibold text-foreground">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}