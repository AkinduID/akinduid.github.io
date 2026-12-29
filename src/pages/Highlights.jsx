import PageShell from "../components/common/PageShell"
import AchievementsSection from "../components/about/AchievementsSection"
import VolunteeringSection from "../components/about/VolunteeringSection"
import HobbiesSection from "../components/about/HobbiesSection"
import { achievementSections, volunteeringSections } from "../data/about"

/**
 * Highlights renders achievements, volunteering experience, and hobbies.
 *
 * @returns {JSX.Element}
 */
export default function Highlights() {
  return (
    <PageShell
      id="highlights"
      title="Achievements & More"
      width="narrow"
    >
      <div className="grid gap-12">
        <div id="achievements" className="scroll-mt-28">
          <AchievementsSection sections={achievementSections} />
        </div>

        <div id="volunteering" className="scroll-mt-28">
          <VolunteeringSection sections={volunteeringSections} />
        </div>

        <div id="hobbies" className="scroll-mt-28">
          <HobbiesSection />
        </div>
      </div>
    </PageShell>
  )
}
