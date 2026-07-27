import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";

const title = "Terms of Use | NavAIgator";
const description = "The terms that apply to using the NavAIgator website and contacting our team.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: TermsPage,
});

const sections = [
  {
    h: "About this website",
    p: "This site describes an early-stage product in development. Descriptions of capabilities reflect current intent and may change as the product evolves.",
  },
  {
    h: "No warranty",
    p: "Content is provided as-is, without warranties of any kind. Nothing here forms a binding offer or service commitment.",
  },
  {
    h: "Pilot collaborations",
    p: "Any pilot deployment is governed by a separate written agreement between NavAIgator and the participating organization.",
  },
  {
    h: "Intellectual property",
    p: "The NavAIgator name, branding, illustrations and site content belong to NavAIgator unless stated otherwise.",
  },
  {
    h: "Contact",
    p: "Questions about these terms can be sent to navaigator.team@gmail.com.",
  },
];

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        body="The basic terms that apply while NavAIgator is in its prototype and pilot-readiness stage."
      />
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl space-y-8 px-5 lg:px-8">
          {sections.map((section) => (
            <div key={section.h}>
              <h2 className="text-xl font-semibold">{section.h}</h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{section.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}