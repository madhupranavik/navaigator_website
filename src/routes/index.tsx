import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Features } from "@/components/sections/Features";
import { Industries } from "@/components/sections/Industries";
import { Technology } from "@/components/sections/Technology";
import { WhyNavaigator } from "@/components/sections/WhyNavaigator";
import { Roadmap } from "@/components/sections/Roadmap";
import { Observations } from "@/components/sections/Observations";
import { PilotPartners } from "@/components/sections/PilotPartners";
import { Faq } from "@/components/sections/Faq";

const title = "NavAIgator — Indoor Navigation, Reimagined";
const description =
  "AI-powered, browser-based indoor wayfinding for hospitals, universities, airports and campuses. An early-stage startup now accepting pilot collaborations.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Features />
      <Industries />
      <Technology />
      <WhyNavaigator />
      <Roadmap />
      <Observations />
      <PilotPartners />
      <Faq />
    </>
  );
}
