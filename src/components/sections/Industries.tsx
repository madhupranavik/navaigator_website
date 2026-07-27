import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { industries } from "@/data/site";

export function Industries({ limit }: { limit?: number }) {
  const list = limit ? industries.slice(0, limit) : industries;

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Solutions"
          title="One platform, many kinds of complex buildings"
          body="Wherever people arrive somewhere unfamiliar and need to reach a specific place inside."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {list.map((item, i) => (
            <Reveal key={item.name} delay={(i % 5) * 60}>
              <div className="surface-card group relative h-full overflow-hidden rounded-2xl p-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px scale-x-0 bg-[image:var(--gradient-accent)] transition-transform duration-500 group-hover:scale-x-100"
                />
                <item.icon className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}