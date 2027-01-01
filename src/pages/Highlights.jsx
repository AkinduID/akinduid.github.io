import { useState } from "react"
import PageShell from "../components/common/PageShell"
import SectionDetailModal from "../components/common/SectionDetailModal"
import AchievementsSection from "../components/about/AchievementsSection"
import VolunteeringSection from "../components/about/VolunteeringSection"
import HobbiesSection from "../components/about/HobbiesSection"
import { achievementSections, volunteeringSections } from "../data/about"

/**
 * Highlights renders a compact view of achievements, volunteering, and hobbies,
 * with a "View more" button opening the full details in a frosted-glass modal.
 *
 * @returns {JSX.Element}
 */
export default function Highlights() {
  const [showDetails, setShowDetails] = useState(false)

  const content = (compact) => (
    <div className="grid gap-10">
      <div id="achievements" className="scroll-mt-28">
        <AchievementsSection sections={achievementSections} compact={compact} />
      </div>

      <div id="volunteering" className="scroll-mt-28">
        <VolunteeringSection sections={volunteeringSections} compact={compact} />
      </div>

      <div id="hobbies" className="scroll-mt-28">
        <HobbiesSection compact={compact} />
      </div>
    </div>
  )

  return (
    <PageShell
      id="highlights"
      title="Achievements & More"
      width="narrow"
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
      {content(true)}

      <SectionDetailModal
        open={showDetails}
        onClose={() => setShowDetails(false)}
        title="Achievements & More"
      >
        {content(false)}
      </SectionDetailModal>
    </PageShell>
  )
}
