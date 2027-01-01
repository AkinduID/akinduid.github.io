import SectionBlock from "../common/SectionBlock"
import VolunteeringCard from "../common/VolunteeringCard"

/**
 * VolunteeringSection renders the Volunteering and Extra-curricular
 * Activities block on the About page as a list of VolunteeringCard rows.
 *
 * @param {object} props
 * @param {Array<object>} props.sections - Volunteering entries to render (see VolunteeringCard for shape).
 * @returns {JSX.Element}
 */
export default function VolunteeringSection({ sections, compact = false }) {
  return (
    <SectionBlock title="Volunteering & Extra-curricular Activities">
      <div className={`mt-3 grid ${compact ? "gap-2.5 sm:grid-cols-2" : "gap-3"}`}>
        {sections.map((section) => (
          <VolunteeringCard key={section.organization} {...section} compact={compact} />
        ))}
      </div>
    </SectionBlock>
  )
}
