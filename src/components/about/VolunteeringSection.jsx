import SectionBlock from "../common/SectionBlock"
import VolunteeringCard from "../common/VolunteeringCard"

/**
 * VolunteeringSection renders a compact two-column preview or the full
 * Volunteering and Extra-curricular Activities list.
 *
 * @param {object} props
 * @param {Array<object>} props.sections - Volunteering entries to render (see VolunteeringCard for shape).
 * @returns {JSX.Element}
 */
export default function VolunteeringSection({ sections, compact = false }) {
  const visibleSections = compact ? sections.slice(0, 4) : sections

  return (
    <SectionBlock title="Volunteering & Extra-curricular Activities">
      <div className={`mt-3 grid ${compact ? "grid-cols-2 gap-2.5" : "gap-3"}`}>
        {visibleSections.map((section) => (
          <VolunteeringCard key={section.organization} {...section} compact={compact} />
        ))}
      </div>
    </SectionBlock>
  )
}
