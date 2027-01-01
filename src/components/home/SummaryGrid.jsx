import ExperienceSummaryCard from "./ExperienceSummaryCard"
import ProjectSummaryCard from "./ProjectSummaryCard"

/**
 * SummaryGrid lays out the featured role and project on the Home page.
 *
 * @param {object} props
 * @param {object} props.project - Data for the featured project entry.
 * @param {object} props.experience - Data for the featured experience entry.
 * @returns {JSX.Element}
 */
export default function SummaryGrid({ project, experience }) {
  return (
    <div className="mt-6 flex flex-col gap-6">
      <div className="grid items-start gap-6 sm:grid-cols-12">
        <div className="sm:col-span-4">
          <ExperienceSummaryCard experience={experience} />
        </div>
        <div className="sm:col-span-8">
          <ProjectSummaryCard project={project} />
        </div>
      </div>
    </div>
  )
}
