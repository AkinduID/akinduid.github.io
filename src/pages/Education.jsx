import PageShell from "../components/common/PageShell"
import EducationSection from "../components/about/EducationSection"
import CertificationsSection from "../components/about/CertificationsSection"
import { educationItems, certifications } from "../data/about"

/**
 * Education renders the academic background and certifications section.
 *
 * @returns {JSX.Element}
 */
export default function Education() {
  return (
    <PageShell
      id="education"
      title="Education & Certifications"
      width="narrow"
    >
      <div className="grid gap-12">
        <div id="education-list" className="scroll-mt-28">
          <EducationSection items={educationItems} />
        </div>

        <div id="certifications" className="scroll-mt-28">
          <CertificationsSection certifications={certifications} />
        </div>
      </div>
    </PageShell>
  )
}
