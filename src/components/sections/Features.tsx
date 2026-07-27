import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { platformFeatures } from "@/data/site";

export function Features() {
  return (
    <section className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Platform"
          title="Built around how people actually move"
          body="Every capability is shaped by one goal: a visitor should understand where to go without thinking about the technology."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platformFeatures.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 70}>
              <div className="surface-card group h-full rounded-2xl p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/8 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}