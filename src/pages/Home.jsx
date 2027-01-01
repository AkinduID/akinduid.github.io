import PageShell from "../components/common/PageShell"
import HeroCard from "../components/home/HeroCard"

/**
 * Home renders the introductory portfolio hero.
 *
 * @returns {JSX.Element}
 */
export default function Home() {
  return (
    <PageShell id="home" verticallyCenter topPadding="default">
      <HeroCard />
    </PageShell>
  )
}
