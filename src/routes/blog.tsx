import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/site/Reveal";

const title = "Blog — Insights, Updates & Research | NavAIgator";
const description =
  "Notes from an early-stage indoor navigation startup: product insights, development updates, research and thinking on AI and accessibility.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: BlogPage,
});

const categories = [
  "Insights",
  "Updates",
  "Development Journey",
  "Research",
  "Indoor Navigation",
  "AI",
  "Accessibility",
];

const posts = [
  {
    category: "Insights",
    title: "Why outdoor maps stop at the front door",
    excerpt:
      "Outdoor mapping solved a problem with satellites and open data. Indoors, none of those inputs exist — which is why the experience breaks the moment you walk in.",
  },
  {
    category: "Indoor Navigation",
    title: "What makes a building genuinely hard to navigate",
    excerpt:
      "Floor changes, repeated corridors, inconsistent naming and signage written for staff rather than visitors. A short field breakdown of the usual culprits.",
  },
  {
    category: "Development Journey",
    title: "Turning a floor plan into a routable map",
    excerpt:
      "An early look at how we structure walkable space, connect floors and define destinations that match the words visitors actually use.",
  },
  {
    category: "AI",
    title: "Where AI helps in wayfinding — and where it should stay quiet",
    excerpt:
      "Routing benefits from intelligence. Instructions benefit from restraint. Notes on keeping the interface calm while the logic gets smarter.",
  },
  {
    category: "Accessibility",
    title: "Designing routes for more than the fastest path",
    excerpt:
      "The shortest route is not always the right route. How step-free travel, rest points and readable guidance shape our design decisions.",
  },
  {
    category: "Updates",
    title: "Preparing for our first pilot deployments",
    excerpt:
      "What we are building toward, what we want to learn from partner buildings, and how a scoped pilot with NavAIgator works.",
  },
  {
    category: "Research",
    title: "Talking to people who give directions all day",
    excerpt:
      "Reception desks and security teams are informal navigation systems. What their daily experience tells us about designing a digital one.",
  },
  {
    category: "Insights",
    title: "The case for browser-first indoor navigation",
    excerpt:
      "Asking a one-time visitor to install an app is asking too much. Why we committed to the browser from day one.",
  },
];

function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes from the build"
        body="Insights, research and development updates as we work toward pilot deployments. Written by the NavAIgator team."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <ul className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <li
                  key={cat}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal as="article" key={post.title} delay={(i % 3) * 80}>
                <div className="surface-card flex h-full flex-col rounded-2xl p-7">
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-primary">
                    {post.category}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <span className="mt-6 text-xs text-muted-foreground">Coming soon</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}