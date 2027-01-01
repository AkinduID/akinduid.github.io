import { useLocation, useNavigate } from "react-router-dom"
import logo from "../../assets/images/logo.png"

/**
 * Logo renders the site logo as a link back to the top (home) section.
 *
 * @returns {JSX.Element}
 */
export default function Logo() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleClick = (event) => {
    event.preventDefault()

    if (location.pathname !== "/") {
      navigate("/#home")
      return
    }

    document
      .getElementById("home")
      ?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" })
    window.history.replaceState(null, "", "#home")
  }

  return (
    <a
      href="#home"
      onClick={handleClick}
      aria-label="Go to home"
      className="theme-icon-button inline-flex h-10 w-10 overflow-hidden"
    >
      <img
        src={logo}
        alt="Akindu logo"
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </a>
  )
}
