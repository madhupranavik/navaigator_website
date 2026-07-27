import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-surface relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -top-52 left-1/3 h-[36rem] w-[36rem] rounded-full opacity-35 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--primary), transparent 65%)" }}
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] text-secondary-foreground sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-secondary-foreground/70 sm:text-lg">
          {body}
        </p>
        {children && <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
