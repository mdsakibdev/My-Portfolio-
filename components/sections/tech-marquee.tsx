import { technologies } from "@/lib/data/technologies";

/**
 * A slow, endlessly scrolling strip of technology logos — the same icons
 * and brand colors used in the Skills section. The list is rendered twice
 * and the track slides by exactly half its width, so the loop is seamless.
 * Hovering pauses the movement; the global reduced-motion rule in
 * globals.css stops it entirely for visitors who prefer that.
 */
export function TechMarquee() {
  const row = [...technologies, ...technologies];

  return (
    <section
      aria-label="Technologies I work with"
      className="tech-marquee overflow-hidden border-y border-hairline bg-surface/40 py-6 mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="tech-marquee-track flex w-max items-center gap-12 pr-12">
        {row.map((tech, index) => (
          <span
            key={`${tech.name}-${index}`}
            className="flex items-center gap-2.5"
            aria-hidden={index >= technologies.length || undefined}
          >
            <tech.Icon className="size-6" style={{ color: tech.color }} aria-hidden="true" />
            <span className="text-sm font-medium whitespace-nowrap text-muted">{tech.name}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
