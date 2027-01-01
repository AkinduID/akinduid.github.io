import SectionBlock from "../common/SectionBlock"
import useIsDarkMode from "../../hooks/useIsDarkMode"

import darkPortrait from "../../assets/images/dp-darkmode.jpeg"
import lightPortrait from "../../assets/images/dp-lightmode.jpeg"

/**
 * PersonalStatementSection renders an "About Me" introduction pairing a
 * personal statement with a theme-aware portrait.
 *
 * @returns {JSX.Element}
 */
export default function PersonalStatementSection() {
  const isDark = useIsDarkMode()
  const portraitSrc = isDark ? darkPortrait : lightPortrait

  return (
    <SectionBlock title="Personal Statement">
      <div className="flex flex-col items-center gap-5 pt-3 sm:flex-row sm:items-start">
        <img
          src={portraitSrc}
          alt="Akindu Delgahagoda"
          loading="lazy"
          className="h-36 w-36 shrink-0 rounded-[20px] border border-[var(--op-border)] object-cover object-center sm:h-40 sm:w-40"
        />

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="text-xl font-bold tracking-tight text-[var(--op-fg)]">Akindu Delgahagoda</p>
          <p className="mt-2 text-[0.8125rem] leading-7 text-[var(--op-muted)]">
            I studied Computer Science and Engineering (Integrated Computer Engineering) at the
            University of Moratuwa and have worked across embedded systems, robotics, and AI. My
            experience ranges from infrastructure automation and ROS 2 education to software for
            satellite communication systems. I enjoy turning ideas into dependable systems that
            connect software with the physical world.
          </p>
        </div>
      </div>
    </SectionBlock>
  )
}
