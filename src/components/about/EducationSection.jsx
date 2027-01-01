import SectionBlock from "../common/SectionBlock"
import EducationCard from "../common/EducationCard"

/**
 * EducationSection renders education entries as a timeline of EducationCard
 * rows. The compact view shows summaries; the expanded view shows details for
 * every entry.
 *
 * @param {object} props
 * @param {Array<object>} props.items - Education entries to render (see EducationCard for shape).
 * @returns {JSX.Element}
 */
export default function EducationSection({ items, compact = false }) {
  return (
    <SectionBlock title="Education">
      <ul aria-label="Education timeline" className={`mt-3 grid ${compact ? "gap-3" : "gap-4"}`}>
        {items.map((item, index) => (
          <li key={item.institution} className="relative pl-6">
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
            <EducationCard {...item} compact={compact} />
          </li>
        ))}
      </ul>
    </SectionBlock>
  )
}
