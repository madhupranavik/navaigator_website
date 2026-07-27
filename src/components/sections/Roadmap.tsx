import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { roadmap } from "@/data/site";

export function Roadmap() {
  return (
    <section className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Roadmap"
          title="Where we are, honestly"
          body="NavAIgator is early. Current stage: Prototype & Pilot Readiness."
        />

        <ol className="mt-16 grid gap-4 lg:grid-cols-5">
          {roadmap.map((item, i) => {
            const current = item.status === "Current";
            return (
              <Reveal as="li" key={item.stage} delay={i * 80}>
                <div
                  className={`surface-card relative h-full rounded-2xl p-6 ${
                    current ? "border-primary/50 shadow-[var(--shadow-lift)]" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        current ? "bg-primary" : i === 0 ? "bg-success" : "bg-border"
                      }`}
                    />
                    <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">{item.stage}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}