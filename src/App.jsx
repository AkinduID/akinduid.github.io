import { useEffect, useRef } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./components/common/Navbar"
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
 * Vertical hairline divider separating full-width sections in the horizontal layout.
 *
 * @returns {JSX.Element}
 */
function SectionDivider() {
  return (
    <div
      className="h-2/3 w-px shrink-0 self-center bg-[var(--op-hairline)]"
      aria-hidden="true"
    />
  )
}

/**
 * SinglePage renders all portfolio sections side by side in a horizontal
 * scroll-snap container. Vertical wheel events scroll inside a panel first
 * and spill over into horizontal navigation once at its edge.
 *
 * @returns {JSX.Element}
 */
function SinglePage() {
  const { hash } = useLocation()
  const trackRef = useRef(null)

  useEffect(() => {
    if (!hash) {
      return
    }

    const id = hash.slice(1)
    const target = document.getElementById(id)
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" })
      })
    }
  }, [hash])

  useEffect(() => {
    const track = trackRef.current
    if (!track) {
      return undefined
    }

    const handleWheel = (event) => {
      if (document.body.dataset.modalOpen === "true") {
        return
      }

      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
        return
      }

      const panel = event.target.closest?.("[data-scroll-panel]")
      if (panel) {
        const canScrollDown =
          event.deltaY > 0 && panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1
        const canScrollUp = event.deltaY < 0 && panel.scrollTop > 1

        if (canScrollDown || canScrollUp) {
          return
        }
      }

      event.preventDefault()
      track.scrollBy({ left: event.deltaY, behavior: "auto" })
    }

    track.addEventListener("wheel", handleWheel, { passive: false })
    return () => track.removeEventListener("wheel", handleWheel)
  }, [])

  return (
    <div
      ref={trackRef}
      data-scroll-track
      className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth"
    >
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
    </div>
  )
}

/**
 * App is the root component: it renders the persistent bottom navigation bar
 * (logo, floating dock, theme toggle) around the horizontal single-page
 * portfolio, with redirects from legacy section paths.
 *
 * @returns {JSX.Element}
 */
export default function App() {
  return (
    <AuroraBackground className="theme-page-root h-[100dvh] overflow-hidden">
      <main className="theme-main h-full overflow-hidden">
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

      <Navbar />
    </AuroraBackground>
  )
}
