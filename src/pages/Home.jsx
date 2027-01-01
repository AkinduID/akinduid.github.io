import PageShell from "../components/common/PageShell"
import HeroCard from "../components/home/HeroCard"
import SummaryGrid from "../components/home/SummaryGrid"
import { projects } from "../data/projects"
import { experienceItems } from "../data/work"

/**
 * Home renders an introductory hero followed by at-a-glance work highlights.
 *
 * @returns {JSX.Element}
 */
export default function Home() {
  return (
    <PageShell id="home" width="wide">
      <HeroCard />
      <SummaryGrid project={projects[0]} experience={experienceItems[0]} />
    </PageShell>
  )
}
