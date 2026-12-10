import useActiveSection from "../../hooks/useActiveSection"
import useIsDarkMode from "../../hooks/useIsDarkMode"
import { Languages, MapPin } from "lucide-react"

import darkPortrait from "../../assets/images/dp-darkmode.jpeg"
import lightPortrait from "../../assets/images/dp-lightmode.jpeg"

/** Anchor-link entries for jumping to each section of the About page. */
const TOPIC_LINKS = [
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "volunteering", label: "Volunteering" },
]

/** Section ids in page order, kept at module level so the scroll observer stays stable. */
const TOPIC_IDS = TOPIC_LINKS.map(({ id }) => id)

/**
 * Smoothly scrolls the page to the element with the given id.
 *
 * @param {string} id - Target element id.
 */
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

/**
 * TopicsSummary renders the sticky left column of the About page: a compact
 * identity block (avatar, name, profile details) above a plain-text table of
 * contents. The entry for the section currently in view is highlighted with a
 * dot marker.
 *
 * @returns {JSX.Element}
 */
export default function TopicsSummary() {
  const isDark = useIsDarkMode()
  const activeId = useActiveSection(TOPIC_IDS)
  const portraitSrc = isDark ? darkPortrait : lightPortrait

  return (
    <nav aria-label="About page sections" className="w-full">
      <img
        src={portraitSrc}
        alt="Akindu Delgahagoda"
        loading="lazy"
        className="mx-auto block h-28 w-28 rounded-full border border-[var(--op-border)] object-cover object-center"
      />

      <p className="mt-3 text-center text-sm font-semibold text-[var(--op-fg)]">Akindu Delgahagoda</p>
      <ul aria-label="Profile details" className="mt-2 grid justify-items-center gap-1 text-xs leading-5 text-[var(--op-muted)]">
        <li className="flex items-center gap-2">
          <Languages aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>Sinhala · English</span>
        </li>
        <li className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>Sri Lanka</span>
        </li>
      </ul>

      <div className="op-hairline my-5" />

      <ul className="grid gap-3">
        {TOPIC_LINKS.map(({ id, label }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => scrollToSection(id)}
              className={`op-toc-link ${activeId === id ? "op-toc-link-active" : ""}`}
              aria-current={activeId === id ? "true" : undefined}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
