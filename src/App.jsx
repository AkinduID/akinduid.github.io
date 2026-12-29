import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import TopHeader from "./components/common/TopHeader"
import Navbar from "./components/common/Navbar"
import Footer from "./components/common/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Education from "./pages/Education"
import Highlights from "./pages/Highlights"
import Toolbox from "./pages/Toolbox"
import Projects from "./pages/Projects"
import Work from "./pages/Work"
import NotFound from "./pages/NotFound"
import { AuroraBackground } from "./components/ui/aurora-background"

/**
 * Hairline divider separating major sections on the single-page layout.
 *
 * @returns {JSX.Element}
 */
function SectionDivider() {
  return (
    <div className="mx-auto w-full max-w-[44rem] px-6" aria-hidden="true">
      <div className="op-hairline" />
    </div>
  )
}

/**
 * SinglePage renders all portfolio sections stacked vertically with hairline
 * dividers, and scrolls to any hash target present on load or navigation.
 *
 * @returns {JSX.Element}
 */
function SinglePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      return
    }

    const id = hash.slice(1)
    const target = document.getElementById(id)
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      })
    }
  }, [hash])

  return (
    <>
      <Home />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Education />
      <SectionDivider />
      <Work />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Toolbox />
      <SectionDivider />
      <Highlights />
    </>
  )
}

/**
 * App is the root component: it renders the persistent header/footer shell
 * around the single-page portfolio, with redirects from legacy section paths.
 *
 * @returns {JSX.Element}
 */
export default function App() {
  return (
    <AuroraBackground className="theme-page-root">
      <TopHeader />

      <main className="theme-main">
        <Routes>
          <Route path="/" element={<SinglePage />} />
          <Route path="/home" element={<Navigate to="/#home" replace />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/education" element={<Navigate to="/#education" replace />} />
          <Route path="/work" element={<Navigate to="/#work" replace />} />
          <Route path="/projects" element={<Navigate to="/#projects" replace />} />
          <Route path="/toolbox" element={<Navigate to="/#toolbox" replace />} />
          <Route path="/highlights" element={<Navigate to="/#highlights" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <Navbar />
    </AuroraBackground>
  )
}