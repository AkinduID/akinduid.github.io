import ExperienceCard from "../common/ExperienceCard"

/**
 * ExperienceSection renders work entries as a timeline of ExperienceCard
 * rows. The compact view keeps the Thakshana role expanded; the full view
 * expands every role.
 *
 * @param {object} props
 * @param {Array<object>} props.items - Experience entries to render (see ExperienceCard for shape).
 * @returns {JSX.Element}
 */
export default function ExperienceSection({ items, compact = false }) {
  return (
    <ul aria-label="Experience timeline" className={`mt-3 grid ${compact ? "gap-3" : "gap-4"}`}>
      {items.map((item, index) => (
        <li key={item.company} className="relative pl-6">
          {index < items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute bottom-[-2.5rem] left-[4.5px] top-[1.875rem] w-px bg-[var(--op-border-strong)]"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute left-0 top-6 z-10 h-2.5 w-2.5 rounded-full border-2 border-[var(--op-muted)] bg-[var(--op-bg)]"
          />
          <ExperienceCard
            {...item}
            compact={compact && item.company !== "Thakshana Technologies (Pvt) Ltd"}
          />
        </li>
      ))}
    </ul>
  )
}
