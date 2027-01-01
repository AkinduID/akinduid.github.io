/**
 * ProjectCard renders a project tile. Compact cards overlay the title,
 * metadata, and link on the image; full cards show the description and tags.
 *
 * @param {object} props
 * @param {string} props.image - Project image source.
 * @param {string} props.title - Project title.
 * @param {string} props.date - Date range text.
 * @param {string} props.type - Project type/context text (e.g. "Final Year Project | Team").
 * @param {string} props.description - Short project description.
 * @param {string[]} props.tags - Technology tags associated with the project.
 * @param {string} [props.link] - Optional external link (e.g. GitHub repo).
 * @param {string} props.category - Category key used for filtering on the Projects page.
 * @param {string} [props.animationDelay] - CSS animation-delay value for the staggered fade-in.
 * @returns {JSX.Element}
 */
export default function ProjectCard({
  image,
  title,
  date,
  type,
  description,
  tags,
  link,
  category,
  animationDelay,
  compact = false,
}) {
  return (
    <article
      className={`project-card-enter op-glass-card flex h-full flex-col rounded-[14px] ${
        compact ? "p-0" : "gap-3 p-4"
      }`}
      data-category={category}
      style={{ animationDelay }}
    >
      {compact ? (
        <div className="op-thumb relative aspect-[16/10] w-full shrink-0">
          <img src={image} alt={title} loading="lazy" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/95 via-white/65 to-white/10 dark:from-black/90 dark:via-black/45 dark:to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-4">
            <h3 className="text-sm font-bold tracking-tight text-black dark:text-white sm:text-base">
              {title}
            </h3>
            <p className="mt-0.5 text-xs leading-4 text-black/75 dark:text-white/80">
              {date} · {type}
            </p>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-black transition-opacity hover:opacity-70 dark:text-white"
              >
                View on GitHub
                <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="op-thumb aspect-[16/10] w-full shrink-0">
            <img src={image} alt={title} loading="lazy" />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <h3 className="text-[0.9375rem] font-bold tracking-tight text-[var(--op-fg)]">
              {title}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--op-faint)]">
              {date} · {type}
            </p>

            <p className="mt-2 text-[0.8125rem] leading-6 text-[var(--op-muted)]">
              {description}
            </p>

            <div className="mt-auto pt-3">
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span key={tag} className="op-chip op-chip-sm">
                    {tag}
                  </span>
                ))}
              </div>

              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="op-text-link mt-3 inline-flex items-center gap-1.5"
                >
                  View on GitHub
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </article>
  )
}
