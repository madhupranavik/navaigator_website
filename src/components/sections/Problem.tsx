import { Clock, HelpCircle, MapPinOff, SignpostBig } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import problemLobby from "@/assets/problem-lobby.jpg";

const points = [
  { icon: HelpCircle, title: "Visitors get lost", body: "Arriving somewhere new usually means guessing, backtracking or asking for help." },
  { icon: SignpostBig, title: "Static signage confuses", body: "Signboards age quickly and rarely reflect how a building is actually used today." },
  { icon: Clock, title: "Large buildings waste time", body: "Minutes lost in corridors add up for visitors, patients, students and staff alike." },
  { icon: MapPinOff, title: "Maps stop at the entrance", body: "Outdoor mapping gets people to the door — and then guidance disappears." },
];

export function Problem() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="The problem"
          title="Getting inside the building is the easy part"
          body="Hospitals are stressful. Universities are sprawling. Terminals and public institutions are dense. The moment people step indoors, guidance disappears."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="surface-card overflow-hidden rounded-3xl">
              <img
                src={problemLobby}
                alt="Isometric illustration of a visitor standing confused among signboards in a hospital lobby"
                width={1200}
                height={912}
                loading="lazy"
                className="w-full"
              />
            </div>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {points.map((point, i) => (
              <Reveal as="li" key={point.title} delay={i * 80}>
                <div className="surface-card h-full rounded-2xl p-6">
                  <point.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-4 text-base font-semibold text-foreground">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}