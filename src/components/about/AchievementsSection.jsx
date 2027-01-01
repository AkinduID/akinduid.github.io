import SectionBlock from "../common/SectionBlock"
import SectionHeading from "../common/SectionHeading"
import MetaCard from "../common/MetaCard"

/**
 * AchievementsSection renders achievement cards in a compact two-column
 * summary or a full list. Each section may contain flat or nested item groups.
 *
 * @param {object} props
 * @param {Array<object>} props.sections - Achievement sections, each with a `title` and either `items` or `groups`.
 * @returns {JSX.Element}
 */
export default function AchievementsSection({ sections, compact = false }) {
  return (
    <SectionBlock title="Achievements">
      <div className="space-y-6 pt-3">
        {sections.map((section) => (
          <div key={section.title} className="space-y-3">
            {section.title === "Awards & Honors" ? null : <SectionHeading title={section.title} />}

            {section.items ? (
              <div className={`grid gap-2.5 ${compact ? "grid-cols-2" : "sm:grid-cols-2 gap-3"}`}>
                {(compact ? section.items.slice(0, 4) : section.items).map((item) => (
                  <MetaCard key={item.title} title={item.title} meta={item.meta} compact={compact} />
                ))}
              </div>
            ) : null}

            {section.groups ? (
              <div className="space-y-5">
                {section.groups.map((group) => (
                  <div key={group.title} className="space-y-3">
                    <h4 className="op-eyebrow">{group.title}</h4>
                    <div className={`grid gap-2.5 ${compact ? "grid-cols-2" : "sm:grid-cols-2 gap-3"}`}>
                      {(compact ? group.items.slice(0, 4) : group.items).map((item) => (
                        <MetaCard key={item.title} title={item.title} meta={item.meta} compact={compact} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </SectionBlock>
  )
}
