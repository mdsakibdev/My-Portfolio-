import { ArrowUp, Mail } from "lucide-react";
import { FaGithub as GitHub, FaLinkedin as LinkedIn } from "react-icons/fa6";

import { personalInfo } from "@/lib/data/personal-info";
import CopyrightYear from "@/components/copyright-year";
import { DotText } from "@/components/dot-text";

const exploreLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Education", href: "/#education" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
];

const projectLinks = [
  { label: "ShopNest", href: "/projects/shopnest" },
  { label: "FixMate", href: "/projects/fixmate" },
  { label: "StudioSpace", href: "/projects/studiospace" },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        {/* Brand + socials */}
        <div className="max-w-sm">
          <p className="font-display text-lg font-extrabold tracking-tight">
            SAKIB<span className="text-accent">.DEV</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Building digital experiences that make an impact.
          </p>

          <div className="mt-5 flex items-center gap-2">
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Abdur Razzak Sakib"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-hairline text-muted transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Mail className="size-4.5" aria-hidden="true" />
            </a>
            <a
              href={personalInfo.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abdur Razzak Sakib on GitHub"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-hairline text-muted transition-colors hover:border-accent/60 hover:text-accent"
            >
              <GitHub className="size-4.5" aria-hidden="true" />
            </a>
            <a
              href={personalInfo.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abdur Razzak Sakib on LinkedIn"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-hairline text-muted transition-colors hover:border-accent/60 hover:text-accent"
            >
              <LinkedIn className="size-4.5" aria-hidden="true" />
            </a>
            <span className="sr-only">Follow on social media</span>
          </div>
        </div>

        {/* Explore */}
        <nav aria-label="Explore">
          <p className="text-sm font-semibold tracking-[0.18em] text-foreground uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted transition-colors hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Projects + back to top */}
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-foreground uppercase">
            Projects
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {projectLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted transition-colors hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#home"
            aria-label="Back to top of page"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="container-site flex flex-col gap-1 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {personalInfo.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-full bg-accent" aria-hidden="true" />
            Full-Stack Web Developer
          </p>
        </div>
      </div>

      {/* Giant dotted name — dots scatter away from the mouse */}
      <DotText />
    </footer>
  );
}
