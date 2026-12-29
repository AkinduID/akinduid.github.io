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
      id="work"
      title="Professional Experience"
      width="narrow"
    >
      <ExperienceSection items={experienceItems} />
    </PageShell>
  )
}