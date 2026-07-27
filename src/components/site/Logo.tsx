import { Link } from "@tanstack/react-router";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="NavAIgator home">
      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-accent)] shadow-[var(--shadow-soft)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 3.2 19.4 20 12 16.3 4.6 20Z"
            fill="white"
            className="transition-transform duration-500 group-hover:rotate-12"
            style={{ transformOrigin: "center" }}
          />
        </svg>
      </span>
      <span
        className={`font-display text-lg font-semibold tracking-tight ${
          tone === "light" ? "text-secondary-foreground" : "text-foreground"
        }`}
      >
        Nav<span className="text-gradient">AI</span>gator
      </span>
    </Link>
  );
}