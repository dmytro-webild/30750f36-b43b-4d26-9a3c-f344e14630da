import Media from "@/components/kit/Media";

export type FoldCardItem = {
  id?: string;
  title?: string;
  label?: string;
  badge?: string;
  number?: string;
  description: string;
  tags?: string[];
  imageSrc: string;
  imageAlt?: string;
  href?: string;
  hideButton?: boolean;
};

const TONES = [
  "bg-card text-card-foreground border-border shadow-2xl",
  "bg-tint-1 text-foreground border-border shadow-2xl",
  "bg-tint-2 text-foreground border-border shadow-2xl",
];

type PinnedFoldCardStackProps = {
  title?: string;
  description?: string;
  badge?: string;
  items: FoldCardItem[];
  ariaLabel?: string;
  className?: string;
};

export default function PinnedFoldCardStack({
  title = "Dealership Platform Tools",
  description = "One record from first request to closeout. Explore the core modules that accelerate commercial furniture operations.",
  badge = "[ DEALERSHIP PLATFORM TOOLS ]",
  items,
  ariaLabel,
  className = "",
}: PinnedFoldCardStackProps) {
  return (
    <section
      aria-label={ariaLabel ?? title}
      className={`relative w-full bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      {/* Header */}
      {(title || badge) && (
        <header className="mx-auto mb-12 flex w-[var(--container)] flex-col items-center text-center md:mb-16">
          {badge && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/85 px-3.5 py-1.5 font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground backdrop-blur-md shadow-sm">
              <span className="size-2 rounded-full bg-primary inline-block" />
              <span>{badge}</span>
            </div>
          )}
          {title && (
            <h2 className="m-0 text-balance text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-semibold leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]">
              {title}
            </h2>
          )}
          {description && (
            <p className="m-0 mt-3 max-w-[54ch] text-pretty text-[length:var(--text-body-lg)] text-muted-foreground font-medium leading-[1.5]">
              {description}
            </p>
          )}
        </header>
      )}

      {/* Sticky Card Stack Container */}
      <div className="relative mx-auto w-[var(--container)] space-y-8 pb-12 md:space-y-12">
        {items.map((item, i) => (
          <article
            key={item.id ?? `${item.imageSrc}-${i}`}
            data-card
            style={{
              top: `calc(5rem + ${i * 0.75}rem)`,
              zIndex: 10 + i,
            }}
            className={`sticky ${
              TONES[i % TONES.length]
            } flex w-full flex-col gap-6 overflow-hidden rounded-[var(--radius-card)] p-6 md:p-8 backdrop-blur-md transition-all duration-300 min-[880px]:grid min-[880px]:min-h-[28rem] min-[880px]:grid-cols-[2fr_3fr] min-[880px]:gap-8 min-[880px]:p-10 border border-border shadow-2xl`}
          >
            {/* Card Left Details */}
            <div className="flex min-w-0 flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <p className="m-0 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {item.number ?? `${String(i + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`}
                </p>
                {item.badge && (
                  <span className="rounded-full border border-border bg-foreground/5 px-3 py-1 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-primary">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-3">
                <h3
                  data-card-title
                  className="m-0 text-balance text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold leading-[1.08] tracking-[var(--heading-tracking)] text-foreground"
                >
                  {item.title ?? item.label ?? `Module ${i + 1}`}
                </h3>
                <p
                  data-card-content
                  className="m-0 max-w-md text-pretty text-[length:var(--text-body)] text-muted-foreground leading-relaxed font-sans font-medium"
                >
                  {item.description}
                </p>
              </div>

              {/* Tags */}
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-foreground/5 px-3 py-1 font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Explore button */}
              {!item.hideButton && (
                <div className="pt-2">
                  <a href={item.href ?? "#contact-arch-window"} className="btn-primary inline-flex items-center gap-2">
                    <span className="btn-label">Explore Module</span>
                  </a>
                </div>
              )}
            </div>

            {/* Card Right Media */}
            <div
              aria-hidden="true"
              className="relative h-full min-h-60 min-w-0 flex-none overflow-hidden rounded-[calc(var(--radius-image)-0.5rem)] bg-black/60 max-[879px]:h-60 md:max-[879px]:h-80 border border-border shadow-lg"
            >
              <Media
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title ?? ""}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top rounded-[calc(var(--radius-image)-0.5rem)]"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
