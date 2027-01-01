/**
 * ProjectCard renders a single engineering project as a hairline-separated
 * row: a small thumbnail beside the title, date/type meta line, description,
 * technology tags, and an optional external link.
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
      className={`project-card-enter op-glass-card flex h-full flex-col gap-3 rounded-[14px] ${compact ? "p-3" : "p-4"}`}
      data-category={category}
      style={{ animationDelay }}
    >
      <div className="op-thumb aspect-[16/10] w-full shrink-0">
        <img src={image} alt={title} loading="lazy" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[0.9375rem] font-bold tracking-tight text-[var(--op-fg)]">{title}</h3>
        <p className="mt-0.5 text-xs text-[var(--op-faint)]">
          {date} · {type}
        </p>

        {!compact && (
          <p className="mt-2 text-[0.8125rem] leading-6 text-[var(--op-muted)]">{description}</p>
        )}

        <div className="mt-auto pt-3">
          {!compact && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="op-chip op-chip-sm">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              className={`op-text-link inline-flex items-center gap-1.5 ${compact ? "" : "mt-3"}`}
            >
              View on GitHub
              <span aria-hidden="true">→</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
