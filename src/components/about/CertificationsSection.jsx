import SectionBlock from "../common/SectionBlock"

const CERTIFICATION_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

function getCertificationDate(meta) {
  const match = meta.match(/([A-Z][a-z]{2}) (\d{4})$/)
  if (!match) {
    return 0
  }

  return Number(match[2]) * 12 + CERTIFICATION_MONTHS.indexOf(match[1])
}

/**
 * CertificationsSection renders certifications in a compact grid of
 * frosted-glass cards, optionally limiting the display to the newest entries.
 * Renders nothing if there are no certifications.
 *
 * @param {object} props
 * @param {Array<{items: Array<{title: string, meta: string}>}>} [props.certifications] - Certification groups, each containing an `items` array.
 * @param {number} [props.limit] - Optional limit for showing the newest certifications.
 * @param {2|3} [props.columns=2] - Number of columns at the small breakpoint and above.
 * @returns {JSX.Element|null}
 */
export default function CertificationsSection({ certifications = [], limit, columns = 2 }) {
  const allItems = certifications.flatMap((group) => group.items || [])
  const items =
    limit === undefined
      ? allItems
      : [...allItems]
          .sort((left, right) => getCertificationDate(right.meta) - getCertificationDate(left.meta))
          .slice(0, limit)
  const columnsClass = columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"

  if (items.length === 0) {
    return null
  }

  return (
    <SectionBlock title="Certifications">
      <ul className={`mt-3 grid gap-3 ${columnsClass}`}>
        {items.map((item) => (
          <li
            key={item.title}
            className="op-glass-card flex flex-col gap-1.5 rounded-[14px] p-3.5"
          >
            <span className="text-[0.8125rem] font-medium leading-5 text-[var(--op-fg)]">
              {item.title}
            </span>
            <span className="text-xs text-[var(--op-faint)]">{item.meta}</span>
          </li>
        ))}
      </ul>
    </SectionBlock>
  )
}
