import PageShell from "../components/common/PageShell"
import ToolboxSection from "../components/toolbox/ToolboxSection"
import { toolboxSections } from "../data/toolbox"

/**
 * Toolbox renders tool categories as frosted-glass cards in a responsive
 * four-column grid.
 *
 * @returns {JSX.Element}
 */
export default function Toolbox() {
  return (
    <PageShell
      id="toolbox"
      title="Tools & technologies"
      width="wide"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {toolboxSections.map((section) => (
          <ToolboxSection key={section.title} title={section.title} items={section.items} />
        ))}
      </div>
    </PageShell>
  )
}
