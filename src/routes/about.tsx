import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Eye, Users } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Roadmap } from "@/components/sections/Roadmap";
import { Observations } from "@/components/sections/Observations";
import { PilotPartners } from "@/components/sections/PilotPartners";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";

const title = "About NavAIgator | Indoor Navigation Startup";
const description =
  "NavAIgator is an early-stage startup solving indoor navigation through thoughtful technology and user-centered design, preparing for its first pilot deployments.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Compass,
    title: "Clarity over complexity",
    body: "If a visitor has to think about the interface, the design has failed. Simplicity is the product.",
  },
  {
    icon: Users,
    title: "Human-centric by default",
    body: "We design for people who are late, stressed or unfamiliar with the building — not for ideal users.",
  },
  {
    icon: Eye,
    title: "Honest about our stage",
    body: "We are early. We would rather show a credible prototype than claim results we have not earned.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A startup focused on one overlooked problem"
        body="Indoor navigation has been left behind while outdoor mapping became effortless. NavAIgator exists to close that gap."
      />

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-semibold sm:text-4xl">Our story</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                NavAIgator began with a simple observation: digital maps get people to a building
                and then stop. Inside, people fall back on signage, printed directories and asking
                whoever is nearest.
              </p>
              <p>
                We are building a browser-based indoor wayfinding platform that treats a building's
                interior as something worth mapping properly — structured floor plans, meaningful
                destinations and AI-assisted routing that produces directions a person can follow
                while walking.
              </p>
              <p>
                The company is in its early stage. Our focus right now is a strong prototype,
                careful design work, and a small set of pilot deployments that teach us how the
                product behaves in real buildings with real visitors.
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <div className="surface-card rounded-3xl p-8">
              <h3 className="font-display text-xl font-semibold">Our vision</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                A future where arriving somewhere unfamiliar — a hospital, a campus, a terminal —
                never means feeling lost. Indoor navigation should be a standard layer of every
                smart building, accessible to anyone with a phone and no app to install.
              </p>
              <Button asChild variant="hero" className="mt-7">
                <Link to="/contact" hash="pilot">
                  Work with us on a pilot
                </Link>
              </Button>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 80}>
                <div className="surface-card h-full rounded-2xl p-6">
                  <value.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-4 text-base font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Roadmap />
      <Observations />
      <PilotPartners />
    </>
  );
}