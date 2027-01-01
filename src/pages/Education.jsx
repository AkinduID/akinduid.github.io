import { useState } from "react"
import PageShell from "../components/common/PageShell"
import SectionDetailModal from "../components/common/SectionDetailModal"
import EducationSection from "../components/about/EducationSection"
import CertificationsSection from "../components/about/CertificationsSection"
import { educationItems, certifications } from "../data/about"

/**
 * Education renders a compact academic overview. The "View more" modal
 * switches between full education and certification details.
 *
 * @returns {JSX.Element}
 */
export default function Education() {
  const [showDetails, setShowDetails] = useState(false)
  const [activeDetail, setActiveDetail] = useState("education")

  const detailSections = [
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
  ]

  return (
    <PageShell
      id="education"
      title="Education"
      width="narrow"
    >
      <div className="grid gap-10">
        <EducationSection items={educationItems} compact />
        <CertificationsSection certifications={certifications} limit={3} columns={3} />
      </div>

      <div className="mt-8 flex justify-center">
        <button type="button" onClick={() => setShowDetails(true)} className="op-filter">
          View more
        </button>
      </div>

      <SectionDetailModal
        open={showDetails}
        onClose={() => setShowDetails(false)}
        title="Education & Certifications"
        fillHeight
      >
        <div className="grid gap-6 md:grid-cols-[12rem_minmax(0,1fr)]">
          <nav
            aria-label="Education detail sections"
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
            {activeDetail === "education" ? (
              <EducationSection items={educationItems} />
            ) : (
              <CertificationsSection certifications={certifications} />
            )}
          </div>
        </div>
      </SectionDetailModal>
    </PageShell>
  )
}
