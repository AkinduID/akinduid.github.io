import SectionBlock from "../common/SectionBlock"
import EducationCard from "../common/EducationCard"

/**
 * EducationSection renders the Education block on the About page as a
 * timeline of EducationCard rows.
 *
 * @param {object} props
 * @param {Array<object>} props.items - Education entries to render (see EducationCard for shape).
 * @returns {JSX.Element}
 */
export default function EducationSection({ items }) {
  return (
    <SectionBlock title="Education">
      <ul aria-label="Education timeline" className="grid">
        {items.map((item, index) => (
          <li key={item.institution} className="relative pl-6">
            {index < items.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute bottom-[-25px] left-[4.5px] top-[25px] w-px bg-[var(--op-border-strong)]"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute left-0 top-5 z-10 h-2.5 w-2.5 rounded-full border-2 border-[var(--op-muted)] bg-[var(--op-bg)]"
            />
            <EducationCard {...item} />
          </li>
        ))}
      </ul>
    </SectionBlock>
  )
}
