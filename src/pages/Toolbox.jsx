import { useState } from "react"
import { Sparkles } from "lucide-react"
import CommonCard from "../components/common/CommonCard"
import PageShell from "../components/common/PageShell"
import ToolboxSection from "../components/toolbox/ToolboxSection"
import { toolboxSections } from "../data/toolbox"

/**
 * Toolbox renders a category sidebar and its selected tools in one
 * frosted-glass panel.
 *
 * @returns {JSX.Element}
 */
export default function Toolbox() {
  const [activeCategory, setActiveCategory] = useState(toolboxSections[0].title)
  const activeSection = toolboxSections.find(
    (section) => section.title === activeCategory,
  )

  return (
    <PageShell
      id="toolbox"
      title="Tools & technologies"
      width="wide"
    >
      <CommonCard className="rounded-[14px] !p-4 sm:!p-6">
        <div className="grid gap-5 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6">
          <nav
            aria-label="Toolbox categories"
            className="border-b border-[var(--op-hairline)] pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-5"
          >
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-1">
              {toolboxSections.map(({ title }) => {
                const isTopSkills = title === "Top Skills"
                const isActive = activeCategory === title

                return (
                  <li key={title}>
                    <button
                      type="button"
                      onClick={() => setActiveCategory(title)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors ${
                        isTopSkills
                          ? "border-[var(--op-border-strong)] bg-[var(--op-glass-bg)] font-semibold text-[var(--op-fg)] hover:bg-[var(--op-glass-bg-hover)]"
                          : isActive
                            ? "border-[var(--op-border-strong)] bg-[var(--op-glass-bg-hover)] text-[var(--op-fg)]"
                            : "border-transparent text-[var(--op-muted)] hover:bg-[var(--op-glass-bg)] hover:text-[var(--op-fg)]"
                      }`}
                    >
                      {isTopSkills && (
                        <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0" />
                      )}
                      <span>{title}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="min-w-0">
            <ToolboxSection items={activeSection.items} />
          </div>
        </div>
      </CommonCard>
    </PageShell>
  )
}
