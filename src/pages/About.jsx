import PageShell from "../components/common/PageShell"
import HeroCard from "../components/home/HeroCard"
import { SOCIAL_LINKS } from "../data/home"

/**
 * About renders the introductory profile content (avatar, name, bio, actions
 * and social links).
 *
 * @returns {JSX.Element}
 */
export default function About() {
  return (
    <PageShell id="about" verticallyCenter>
      <HeroCard connectItems={SOCIAL_LINKS} />
    </PageShell>
  )
}
