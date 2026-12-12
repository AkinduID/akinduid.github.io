import PageShell from "../components/common/PageShell"
import TopicsSummary from "../components/about/TopicsSummary"
import EducationSection from "../components/about/EducationSection"
import CertificationsSection from "../components/about/CertificationsSection"
import AchievementsSection from "../components/about/AchievementsSection"
import VolunteeringSection from "../components/about/VolunteeringSection"
import HobbiesSection from "../components/about/HobbiesSection"
import { educationItems, achievementSections, certifications, volunteeringSections } from "../data/about"

/**
 * About renders the About page: a sticky identity + table-of-contents column
 * beside the education, certifications, achievements, volunteering, and
 * hobbies sections. Sections are separated by hairlines, not cards.
 *
 * @returns {JSX.Element}
 */
export default function About() {
  return (
    <PageShell
      eyebrow="About"
      title="Education & more"
      description="Education, achievements, activities, and personal interests."
      width="medium"
    >
      <div className="lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        {/* Left column: sticky identity block + table of contents (desktop only) */}
        <aside className="hidden lg:sticky lg:top-[157px] lg:block lg:self-start">
          <TopicsSummary />
        </aside>

        {/* Right column: all sections */}
        <div className="grid gap-12">
          <div id="education" className="scroll-mt-28">
            <EducationSection items={educationItems} />
          </div>

          <div id="certifications" className="scroll-mt-28">
            <CertificationsSection certifications={certifications} />
          </div>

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
      </div>
    </PageShell>
  )
}
