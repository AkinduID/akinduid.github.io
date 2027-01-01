import ExperienceSummaryCard from "./ExperienceSummaryCard"
import ProjectSummaryCard from "./ProjectSummaryCard"

/**
 * SummaryGrid lays out the featured role and project on the About page.
 *
 * @param {object} props
 * @param {object} props.project - Data for the featured project entry.
 * @param {object} props.experience - Data for the featured experience entry.
 * @returns {JSX.Element}
 */
export default function SummaryGrid({ project, experience }) {
  return (
    <div className="grid gap-4 sm:col-span-2 sm:grid-cols-12 xl:col-span-12">
      <div className="sm:col-span-4">
        <ExperienceSummaryCard experience={experience} />
      </div>
      <div className="sm:col-span-8">
        <ProjectSummaryCard project={project} />
      </div>
    </div>
  )
}
