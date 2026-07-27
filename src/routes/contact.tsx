import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Handshake, Linkedin, Mail, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const title = "Contact NavAIgator — Book a Demo or Pilot";
const description =
  "Book a demo, apply to become a pilot partner, or send a general enquiry to the NavAIgator team.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ContactPage,
});

const channels = [
  {
    id: "demo",
    icon: CalendarCheck,
    title: "Book a Demo",
    body: "See the prototype in action and walk through how it would map your building.",
    subject: "Demo request",
  },
  {
    id: "pilot",
    icon: Handshake,
    title: "Become a Pilot Partner",
    body: "Test indoor navigation in a real environment with close support from our team.",
    subject: "Pilot partnership enquiry",
  },
  {
    id: "general",
    icon: MessageSquare,
    title: "General Enquiries",
    body: "Questions about the platform, the roadmap, or working with us.",
    subject: "General enquiry",
  },
];

function ContactPage() {
  const [topic, setTopic] = useState("Demo request");

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your building"
        body="Tell us where people get lost. We'll show you how NavAIgator would approach it."
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {channels.map((channel, i) => (
              <Reveal key={channel.id} delay={i * 80}>
                <div id={channel.id} className="surface-card h-full scroll-mt-28 rounded-2xl p-7">
                  <channel.icon className="h-5 w-5 text-primary" />
                  <h2 className="mt-4 text-lg font-semibold">{channel.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {channel.body}
                  </p>
                  <Button
                    variant="subtle"
                    size="sm"
                    className="mt-5"
                    onClick={() => {
                      setTopic(channel.subject);
                      document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Start here
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <Reveal>
              <form
                id="enquiry"
                className="surface-card scroll-mt-28 rounded-3xl p-7 sm:p-9"
                onSubmit={(e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);
                  const body = [
                    `Name: ${data.get("name")}`,
                    `Organization: ${data.get("organization")}`,
                    `Email: ${data.get("email")}`,
                    "",
                    String(data.get("message") ?? ""),
                  ].join("\n");
                  window.location.href = `mailto:navaigator.team@gmail.com?subject=${encodeURIComponent(
                    topic,
                  )}&body=${encodeURIComponent(body)}`;
                }}
              >
                <h2 className="font-display text-xl font-semibold">Send us a message</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Topic: <span className="font-medium text-foreground">{topic}</span>
                </p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required autoComplete="name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="organization">Organization</Label>
                    <Input id="organization" name="organization" autoComplete="organization" />
                  </div>
                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required autoComplete="email" />
                  </div>
                  <div className="grid gap-2 sm:col-span-2">
                    <Label htmlFor="message">How can we help?</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your building and where visitors struggle."
                      required
                    />
                  </div>
                </div>

                <Button type="submit" variant="hero" size="lg" className="mt-7 w-full sm:w-auto">
                  Send message
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  This opens your email client with the details filled in.
                </p>
              </form>
            </Reveal>

            <Reveal delay={120}>
              <div className="surface-card h-full rounded-3xl p-7 sm:p-9">
                <h2 className="font-display text-xl font-semibold">Other ways to reach us</h2>
                <ul className="mt-6 space-y-4">
                  <li>
                    <a
                      href="mailto:navaigator.team@gmail.com"
                      className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-primary"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/8 text-primary">
                        <Mail className="h-4 w-4" />
                      </span>
                      navaigator.team@gmail.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/company/navaigator-in/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-primary"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/8 text-primary">
                        <Linkedin className="h-4 w-4" />
                      </span>
                      NavAIgator on LinkedIn
                    </a>
                  </li>
                </ul>
                <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                  We are a small, early-stage team, so replies come directly from the people
                  building the product.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}