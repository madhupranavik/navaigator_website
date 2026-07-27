import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { Industries } from "@/components/sections/Industries";
import { Features } from "@/components/sections/Features";
import { PilotPartners } from "@/components/sections/PilotPartners";
import { Button } from "@/components/ui/button";

const title = "Solutions by Building Type | NavAIgator";
const description =
  "Indoor wayfinding for hospitals, universities, offices, malls, airports, museums, government buildings, hotels, convention centres and factories.";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Wayfinding shaped to your building"
        body="Different buildings create different kinds of confusion. NavAIgator adapts the same browser-based model to each of them."
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/contact" hash="pilot">
            Become a Pilot Partner
          </Link>
        </Button>
        <Button asChild variant="glass" size="lg">
          <Link to="/technology">See the technology</Link>
        </Button>
      </PageHero>
      <Industries />
      <Features />
      <PilotPartners />
    </>
  );
}