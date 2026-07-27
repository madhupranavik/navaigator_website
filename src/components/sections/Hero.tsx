import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBuilding from "@/assets/hero-building.jpg";

export function Hero() {
  return (
    <section className="hero-surface relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -top-40 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, var(--primary), transparent 60%), radial-gradient(circle at 70% 60%, var(--accent), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:px-8">
        <div>
          <span className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-secondary-foreground/90">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Currently accepting pilot collaborations
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] text-secondary-foreground sm:text-6xl lg:text-[4.2rem]">
            Indoor Navigation,
            <br />
            <span className="text-gradient">Reimagined.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary-foreground/70 sm:text-lg">
            Helping organizations make complex buildings easier to navigate through intelligent,
            browser-based indoor wayfinding powered by AI.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact" hash="demo">
                Book a Demo <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link to="/technology">Explore the Platform</Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="animate-float glass-dark overflow-hidden rounded-3xl p-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.7)]">
            <img
              src={heroBuilding}
              alt="Isometric cutaway of a multi-floor building with glowing indoor navigation routes between floors"
              width={1408}
              height={1104}
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}