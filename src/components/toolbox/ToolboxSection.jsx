import CommonCard from "../common/CommonCard"
import SectionBlock from "../common/SectionBlock"

/**
 * ToolboxSection renders one tool category as a frosted-glass card with its
 * tools arranged in a grid.
 *
 * @param {object} props
 * @param {string} props.title - Category title.
 * @param {Array<{name: string, icon: string}>} props.items - Tools to display.
 * @returns {JSX.Element}
 */
export default function ToolboxSection({ title, items }) {
  return (
    <CommonCard className="h-auto rounded-[14px] !p-3 sm:!p-4">
      <SectionBlock title={title} titleClassName="text-xs">
        <ul className="mt-2 grid grid-cols-3 gap-1">
          {items.map((item) => (
            <li
              key={item.name}
              className="flex min-w-0 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-center text-xs font-medium text-[var(--op-fg-2)]"
            >
              <img
                src={item.icon}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="h-4 w-4 shrink-0 object-contain"
              />
              <span className="min-w-0 break-words">{item.name}</span>
            </li>
          ))}
        </ul>
      </SectionBlock>
    </CommonCard>
  )
}
