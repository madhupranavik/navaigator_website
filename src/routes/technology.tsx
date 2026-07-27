import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { Technology } from "@/components/sections/Technology";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyNavaigator } from "@/components/sections/WhyNavaigator";
import { Faq } from "@/components/sections/Faq";
import { Button } from "@/components/ui/button";

const title = "Technology & Platform Architecture | NavAIgator";
const description =
  "How NavAIgator works: smart indoor maps, AI-powered routing, QR-enabled entry points and a cloud-ready, browser-first architecture.";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: TechnologyPage,
});

function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="Explore the platform"
        body="A high-level look at how floor plans become live indoor navigation delivered straight to a mobile browser."
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/contact" hash="demo">
            Book a Demo
          </Link>
        </Button>
      </PageHero>
      <HowItWorks />
      <Technology />
      <WhyNavaigator />
      <Faq />
    </>
  );
}