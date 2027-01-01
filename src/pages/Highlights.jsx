import { useState } from "react"
import PageShell from "../components/common/PageShell"
import SectionDetailModal from "../components/common/SectionDetailModal"
import AchievementsSection from "../components/about/AchievementsSection"
import VolunteeringSection from "../components/about/VolunteeringSection"
import { achievementSections, volunteeringSections } from "../data/about"

/**
 * Highlights renders compact achievements, volunteering, and hobbies. Its
 * "View more" modal switches between full achievement and volunteering details.
 *
 * @returns {JSX.Element}
 */
export default function Highlights() {
  const [showDetails, setShowDetails] = useState(false)
  const [activeDetail, setActiveDetail] = useState("achievements")

  const compactContent = (
    <div className="grid gap-10">
      <div id="achievements" className="scroll-mt-28">
        <AchievementsSection sections={achievementSections} compact />
      </div>

      <div id="volunteering" className="scroll-mt-28">
        <VolunteeringSection sections={volunteeringSections} compact />
      </div>

    </div>
  )

  const detailSections = [
    { id: "achievements", label: "Awards and Achievements" },
    { id: "volunteering", label: "Volunteering & Extracurricular" },
  ]

  return (
    <PageShell
      id="highlights"
      title="Achievements & More"
      width="narrow"
    >
      {compactContent}

      <div className="mt-8 flex justify-center">
        <button type="button" onClick={() => setShowDetails(true)} className="op-filter">
          View more
        </button>
      </div>

      <SectionDetailModal
        open={showDetails}
        onClose={() => setShowDetails(false)}
        title="Achievements & More"
        fillHeight
      >
        <div className="grid gap-6 md:grid-cols-[12rem_minmax(0,1fr)]">
          <nav
            aria-label="Achievement detail sections"
            className="md:sticky md:top-0 md:self-start md:border-r md:border-[var(--op-hairline)] md:pr-4"
          >
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-1">
              {detailSections.map(({ id, label }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setActiveDetail(id)}
                    aria-pressed={activeDetail === id}
                    className={`w-full rounded-xl border px-3 py-2.5 text-left text-sm transition-colors ${
                      activeDetail === id
                        ? "border-[var(--op-border-strong)] bg-[var(--op-glass-bg-hover)] text-[var(--op-fg)]"
                        : "border-transparent text-[var(--op-muted)] hover:bg-[var(--op-glass-bg)] hover:text-[var(--op-fg)]"
                    }`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            {activeDetail === "achievements" ? (
              <AchievementsSection sections={achievementSections} />
            ) : (
              <VolunteeringSection sections={volunteeringSections} />
            )}
          </div>
        </div>
      </SectionDetailModal>
    </PageShell>
  )
}
