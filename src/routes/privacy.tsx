import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";

const title = "Privacy Policy | NavAIgator";
const description =
  "How NavAIgator handles information collected through this website and during pilot conversations.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    h: "Information we collect",
    p: "We only collect the details you choose to send us — typically your name, organization, email address and the content of your message.",
  },
  {
    h: "How we use it",
    p: "We use your information to respond to enquiries, arrange demos and discuss potential pilot collaborations. We do not sell it.",
  },
  {
    h: "Website analytics",
    p: "If analytics are used on this site, they are limited to aggregate usage data that helps us understand which pages are useful.",
  },
  {
    h: "Data retention",
    p: "Enquiry correspondence is kept only as long as needed for the conversation and any resulting collaboration.",
  },
  {
    h: "Your choices",
    p: "You can ask us to correct or delete the information you have shared by emailing navaigator.ai@gmail.com.",
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        body="A short, plain-language summary of how we handle information at this stage of the company."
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