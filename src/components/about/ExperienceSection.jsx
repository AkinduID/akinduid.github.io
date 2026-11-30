import SectionBlock from "../common/SectionBlock"
import ExperienceCard from "../common/ExperienceCard"

/**
 * ExperienceSection renders the Experience block on the About page as a
 * timeline of ExperienceCard rows.
 *
 * @param {object} props
 * @param {Array<object>} props.items - Experience entries to render (see ExperienceCard for shape).
 * @returns {JSX.Element}
 */
export default function ExperienceSection({ items }) {
  return (
    <SectionBlock title="Experience">
      <ul aria-label="Experience timeline" className="grid">
        {items.map((item, index) => (
          <li key={item.company} className="relative pl-6">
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
            <ExperienceCard {...item} />
          </li>
        ))}
      </ul>
    </SectionBlock>
  )
}
