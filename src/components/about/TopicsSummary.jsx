import useActiveSection from "../../hooks/useActiveSection"
import useIsDarkMode from "../../hooks/useIsDarkMode"
import { Languages, MapPin } from "lucide-react"

import darkPortrait from "../../assets/images/dp-darkmode.jpeg"
import lightPortrait from "../../assets/images/dp-lightmode.jpeg"

/** Anchor-link entries for jumping to each section of the About page. */
const TOPIC_LINKS = [
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "volunteering", label: "Volunteering" },
  { id: "hobbies", label: "Hobbies" },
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
 * TopicsSummary shows a compact profile on small screens and the full profile
 * with section links in the desktop sidebar.
 *
 * @returns {JSX.Element}
 */
export default function TopicsSummary() {
  const isDark = useIsDarkMode()
  const activeId = useActiveSection(TOPIC_IDS)
  const portraitSrc = isDark ? darkPortrait : lightPortrait

  return (
    <div className="w-full">
      <div className="flex flex-col items-center text-center lg:hidden">
        <img
          src={portraitSrc}
          alt="Akindu Delgahagoda"
          loading="lazy"
          className="h-20 w-20 rounded-full border border-[var(--op-border)] object-cover object-center sm:h-24 sm:w-24 md:h-28 md:w-28"
        />
        <div className="mt-2">
          <p className="text-sm font-semibold text-[var(--op-fg)]">Akindu Induwara Delgahagoda</p>
          <ul
            aria-label="Profile details"
            className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 text-xs leading-5 text-[var(--op-muted)]"
          >
            <li className="flex items-center justify-center gap-2">
              <Languages aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>Sinhala · English</span>
            </li>
            <li className="flex items-center justify-center gap-2">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>Sri Lanka</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="hidden lg:block">
        <img
          src={portraitSrc}
          alt="Akindu Delgahagoda"
          loading="lazy"
          className="mx-auto block h-28 w-28 rounded-full border border-[var(--op-border)] object-cover object-center"
        />

        <p className="mt-3 text-center text-sm font-semibold text-[var(--op-fg)]">Akindu Induwara Delgahagoda</p>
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

        <nav aria-label="About page sections">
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
      </div>
    </div>
  )
}
