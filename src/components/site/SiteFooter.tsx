import { Link } from "@tanstack/react-router";
import { Linkedin, Mail } from "lucide-react";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" as const },
      { label: "Blog", to: "/blog" as const },
      { label: "Contact", to: "/contact" as const },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Solutions", to: "/solutions" as const },
      { label: "Technology", to: "/technology" as const },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy" as const },
      { label: "Terms", to: "/terms" as const },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              An early-stage startup building browser-based indoor navigation for complex
              buildings. Currently preparing for pilot deployments.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/navaigator-in/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="NavAIgator on LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:navaigator.team@gmail.com"
                aria-label="Email NavAIgator"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-foreground/80 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NavAIgator. All rights reserved.</p>
          <p>Indoor navigation, reimagined.</p>
        </div>
      </div>
    </footer>
  );
}