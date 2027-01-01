import { useState } from "react"
import PageShell from "../components/common/PageShell"
import SectionDetailModal from "../components/common/SectionDetailModal"
import ExperienceSection from "../components/about/ExperienceSection"
import { experienceItems } from "../data/work"

/**
 * Work renders a compact view of professional experience, with a "View more"
 * button opening the full details in a frosted-glass modal.
 *
 * @returns {JSX.Element}
 */
export default function Work() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <PageShell
      id="work"
      title="Professional Experience"
      width="narrow"
    >
      <ExperienceSection items={experienceItems} compact />

      <div className="mt-8 flex justify-center">
        <button type="button" onClick={() => setShowDetails(true)} className="op-filter">
          View more
        </button>
      </div>

      <SectionDetailModal
        open={showDetails}
        onClose={() => setShowDetails(false)}
        title="Professional Experience"
      >
        <ExperienceSection items={experienceItems} />
      </SectionDetailModal>
    </PageShell>
  )
}
