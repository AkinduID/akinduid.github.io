export const THEME_STORAGE_KEY = "portfolio-theme"

export function getInitialTheme() {
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function applyTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
}
