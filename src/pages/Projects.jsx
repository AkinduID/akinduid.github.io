import { useMemo, useState } from "react"
import PageShell from "../components/common/PageShell"
import SectionDetailModal from "../components/common/SectionDetailModal"
import ProjectCard from "../components/projects/ProjectCard"
import { projects, PROJECT_FILTERS } from "../data/projects"

/**
 * Projects renders a filterable 3-column grid of compact project cards, with
 * a "View more" button opening the full details in a frosted-glass modal.
 *
 * @returns {JSX.Element}
 */
export default function Projects() {
  const [filter, setFilter] = useState("all")
  const [showDetails, setShowDetails] = useState(false)

  const filteredProjects = useMemo(() => {
    if (filter === "all") {
      return projects
    }

    return projects.filter((project) => project.category.includes(filter))
  }, [filter])

  const renderFilters = () => (
    <div className="mb-6 flex flex-wrap justify-center gap-1.5">
      {PROJECT_FILTERS.map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => setFilter(item.key)}
          aria-pressed={filter === item.key}
          className={`op-filter ${filter === item.key ? "op-filter-active" : ""}`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )

  const renderGrid = (compact) => (
    <div key={`${filter}-${compact}`} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filteredProjects.map((project, index) => (
        <ProjectCard
          key={`${filter}-${project.title}`}
          animationDelay={`${Math.min(index * 60, 240)}ms`}
          compact={compact}
          {...project}
        />
      ))}
    </div>
  )

  return (
    <PageShell
      id="projects"
      title="Projects"
      width="wide"
      headerAction={
        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="op-filter"
        >
          View more
        </button>
      }
    >
      {renderFilters()}
      {renderGrid(true)}

      <SectionDetailModal
        open={showDetails}
        onClose={() => setShowDetails(false)}
        title="Projects"
      >
        {renderFilters()}
        {renderGrid(false)}
      </SectionDetailModal>
    </PageShell>
  )
}
