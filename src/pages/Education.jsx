import { useState } from "react"
import PageShell from "../components/common/PageShell"
import SectionDetailModal from "../components/common/SectionDetailModal"
import EducationSection from "../components/about/EducationSection"
import CertificationsSection from "../components/about/CertificationsSection"
import { educationItems, certifications } from "../data/about"

/**
 * Education renders a compact view of academic background and certifications,
 * with a "View more" button opening the full details in a frosted-glass modal.
 *
 * @returns {JSX.Element}
 */
export default function Education() {
  const [showDetails, setShowDetails] = useState(false)

  const content = (compact) => (
    <div className="grid gap-10">
      <div id="education-list" className="scroll-mt-28">
        <EducationSection items={educationItems} compact={compact} />
      </div>

      <div id="certifications" className="scroll-mt-28">
        <CertificationsSection certifications={certifications} />
      </div>
    </div>
  )

  return (
    <PageShell
      id="education"
      title="Education & Certifications"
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
        title="Education & Certifications"
      >
        {content(false)}
      </SectionDetailModal>
    </PageShell>
  )
}
