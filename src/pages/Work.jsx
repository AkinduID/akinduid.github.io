import PageShell from "../components/common/PageShell"
import ExperienceSection from "../components/about/ExperienceSection"
import { experienceItems } from "../data/work"

/**
 * Work renders the professional experience page.
 *
 * @returns {JSX.Element}
 */
export default function Work() {
  return (
    <PageShell
      eyebrow="Career"
      title="Professional Experience"
      description="Professional experience across satellite communications, robotics education, and infrastructure automation."
      width="narrow"
    >
      <ExperienceSection items={experienceItems} />
    </PageShell>
  )
}