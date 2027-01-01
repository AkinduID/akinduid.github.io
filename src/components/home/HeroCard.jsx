import PortraitCard from "./PortraitCard"

/**
 * HeroCard renders the Home page introduction as a centered single column:
 * the avatar, name, short bio, and call-to-action buttons. It sits directly
 * on the page (no card container).
 *
 * @returns {JSX.Element}
 */
export default function HeroCard() {
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="mb-[clamp(1.25rem,2vw,1.75rem)] text-[clamp(2rem,3vw,3rem)] font-bold tracking-tight text-[var(--op-fg)]">
        Hi, I&apos;m Akindu
      </h1>

      <PortraitCard />

      <p className="mt-[clamp(1rem,1.6vw,1.5rem)] max-w-lg text-[clamp(0.8125rem,1.05vw,1rem)] leading-7 text-[var(--op-muted)]">
        Software engineer building intelligent systems at the intersection of embedded engineering,
        robotics, and AI.
      </p>

      <div className="mt-[clamp(1.5rem,2.2vw,2rem)] flex flex-wrap items-center justify-center gap-[clamp(0.625rem,1vw,0.875rem)]">
        <a
          href="#about"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" })
            window.history.replaceState(null, "", "#about")
          }}
          className="op-btn op-btn-primary text-[clamp(0.78rem,0.9vw,0.9rem)]"
        >
          About me <span aria-hidden="true">→</span>
        </a>
        <a
          href="https://akinduid.github.io/my-cv/"
          target="_blank"
          rel="noreferrer noopener"
          className="op-btn op-btn-secondary text-[clamp(0.78rem,0.9vw,0.9rem)]"
        >
          Download CV
        </a>
      </div>
    </div>
  )
}
