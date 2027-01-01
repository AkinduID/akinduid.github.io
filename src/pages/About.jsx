import PageShell from "../components/common/PageShell"
import CommonCard from "../components/common/CommonCard"
import SectionBlock from "../components/common/SectionBlock"
import PersonalStatementSection from "../components/about/PersonalStatementSection"
import { FOCUS_AREAS, SOCIAL_LINKS } from "../data/home"

/**
 * About renders personal background, engineering interests, and interests
 * outside work.
 *
 * @returns {JSX.Element}
 */
export default function About() {
  return (
    <PageShell id="about" title="About Me" width="wide">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-12">
        <CommonCard className="rounded-[14px] !p-4 sm:col-span-2 sm:!p-5 xl:col-span-9">
          <PersonalStatementSection />
        </CommonCard>

        <CommonCard className="h-auto self-start rounded-[14px] !p-4 sm:!p-5 xl:col-span-3">
          <SectionBlock title="Areas of Interest">
            <ul className="flex flex-wrap gap-2 pt-3">
              {FOCUS_AREAS.map((area) => (
                <li key={area} className="op-chip">
                  {area}
                </li>
              ))}
            </ul>
          </SectionBlock>
        </CommonCard>

        <CommonCard className="rounded-[14px] !p-4 sm:!p-5 xl:col-span-6">
          <SectionBlock title="Outside Engineering">
            <p className="pt-3 text-sm leading-7 text-[var(--op-muted)]">
              I also enjoy photography, visual design, and hiking. These interests give me a
              different way to explore ideas and stay curious beyond engineering.
            </p>
          </SectionBlock>
        </CommonCard>

        <CommonCard className="rounded-[14px] !p-4 sm:!p-5 xl:col-span-6">
          <SectionBlock title="Connect">
            <div className="flex flex-wrap items-center gap-[clamp(0.5rem,0.8vw,0.75rem)] pt-3">
              {SOCIAL_LINKS.map(({ icon: Icon, title, link }) => (
                <a
                  key={title}
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={title}
                  title={title}
                  className="op-icon-link h-[clamp(2rem,2.4vw,2.5rem)] w-[clamp(2rem,2.4vw,2.5rem)]"
                >
                  <Icon className="h-[clamp(0.875rem,1.1vw,1.125rem)] w-[clamp(0.875rem,1.1vw,1.125rem)]" />
                </a>
              ))}
            </div>
          </SectionBlock>
        </CommonCard>
      </div>
    </PageShell>
  )
}
