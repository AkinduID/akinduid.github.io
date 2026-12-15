import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"
import { applyTheme, getInitialTheme, THEME_STORAGE_KEY } from "../../lib/theme"

/**
 * ThemeToggle switches between light and dark theme, persisting the choice
 * in localStorage and defaulting to the user's system preference on first
 * visit.
 *
 * @returns {JSX.Element}
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
    applyTheme(theme)
  }, [theme])

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark"

    setTheme(nextTheme)
  }

  const isDark = theme === "dark"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="theme-icon-button inline-flex h-10 w-10"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}
