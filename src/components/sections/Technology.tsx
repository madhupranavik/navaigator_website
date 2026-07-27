import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { techPillars } from "@/data/site";
import techArchitecture from "@/assets/tech-architecture.jpg";

export function Technology() {
  return (
    <section className="relative overflow-hidden bg-secondary py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent), transparent 65%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Technology"
          title="A cloud-ready architecture for indoor wayfinding"
          body="Floor plans in, structured maps out, routing served straight to the browser."
          tone="light"
        />

        <Reveal className="mt-14">
          <div className="glass-dark overflow-hidden rounded-3xl p-2">
            <img
              src={techArchitecture}
              alt="Isometric diagram of the NavAIgator architecture connecting map layers, an AI routing engine, QR codes and a mobile browser"
              width={1408}
              height={1008}
              loading="lazy"
              className="w-full rounded-2xl"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 70}>
              <div className="glass-dark h-full rounded-2xl p-6 transition-colors duration-300 hover:bg-white/12">
                <pillar.icon className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-base font-semibold text-secondary-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/70">
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}