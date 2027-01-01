import { Award, BriefcaseBusiness, FolderKanban, GraduationCap, Home, Toolbox, UserRound } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"
import { FloatingDock } from "@/components/ui/floating-dock"
import useActiveSection from "../../hooks/useActiveSection"
import Logo from "./Logo"
import ThemeToggle from "./ThemeToggle"

/** Primary site navigation links targeting sections on the single-page layout. */
const NAV_LINKS = [
  { id: "home", href: "#home", label: "Home", Icon: Home },
  { id: "about", href: "#about", label: "About", Icon: UserRound },
  { id: "education", href: "#education", label: "Education", Icon: GraduationCap },
  { id: "work", href: "#work", label: "Work", Icon: BriefcaseBusiness },
  { id: "projects", href: "#projects", label: "Projects", Icon: FolderKanban },
  { id: "toolbox", href: "#toolbox", label: "Toolbox", Icon: Toolbox },
  { id: "highlights", href: "#highlights", label: "Highlights", Icon: Award },
]

/** Section ids in page order, kept at module level so the scroll observer stays stable. */
const SECTION_IDS = NAV_LINKS.map(({ id }) => id)

/**
 * Navbar renders the fixed bottom chrome: the Logo in the left corner, the
 * horizontal macOS-style FloatingDock centered in the middle, and the
 * ThemeToggle in the right corner.
 *
 * @returns {JSX.Element}
 */
export default function Navbar() {
  const activeId = useActiveSection(SECTION_IDS)
  const location = useLocation()
  const navigate = useNavigate()

  const handleNavClick = (event, id) => {
    event.preventDefault()

    if (document.body.dataset.modalOpen === "true") {
      return
    }

    if (location.pathname !== "/") {
      navigate(`/#${id}`)
      return
    }

    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" })
      window.history.replaceState(null, "", `#${id}`)
    }
  }

  const items = NAV_LINKS.map(({ id, href, label, Icon }) => {
    const isActive = location.pathname === "/" && activeId === id
    return {
      title: label,
      href,
      isActive,
      onClick: (event) => handleNavClick(event, id),
      icon: (
        <Icon
          className={`h-full w-full ${
            isActive
              ? "text-neutral-900 dark:text-white"
              : "text-neutral-500 dark:text-neutral-300"
          }`}
          strokeWidth={isActive ? 2.25 : 1.75}
        />
      ),
    }
  })

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 px-5">
      <div className="relative flex h-16 items-center justify-center">
        <div className="pointer-events-auto absolute left-0 top-1/2 -translate-y-1/2">
          <Logo />
        </div>

        <div className="pointer-events-auto">
          <FloatingDock
            items={items}
            desktopClassName="theme-nav-shell"
            mobileClassName="theme-nav-shell rounded-full"
          />
        </div>

        <div className="pointer-events-auto absolute right-0 top-1/2 -translate-y-1/2">
          <ThemeToggle />
        </div>
      </div>
    </div>
  )
}
