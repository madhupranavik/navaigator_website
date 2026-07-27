import { Reveal } from "@/components/site/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      )}
      <h2
        className={`mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
          tone === "light" ? "text-secondary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {body && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            tone === "light" ? "text-secondary-foreground/70" : "text-muted-foreground"
          }`}
        >
          {body}
        </p>
      )}
    </Reveal>
  );
}