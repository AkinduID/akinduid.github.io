/**
 * ToolboxSection renders tools grouped by subcategory.
 *
 * @param {object} props
 * @param {Array<{
 *   name: string,
 *   items: Array<{name: string, icon: string}>
 * }>} props.items - Subcategories and their tools.
 * @returns {JSX.Element}
 */
export default function ToolboxSection({ items }) {
  return (
    <div className="grid grid-cols-2 gap-5">
      {items.map((subcategory) => (
        <section
          key={subcategory.name}
          className="min-w-0 border-t border-[var(--op-hairline)] pt-4 first:border-t-0 first:pt-0 [&:nth-child(2)]:border-t-0 [&:nth-child(2)]:pt-0"
        >
          <h3 className="op-section-label text-xs">
            {subcategory.name}
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3">
            {subcategory.items.map((item) => (
              <li
                key={item.name}
                className="flex min-w-0 flex-col items-center justify-center gap-2 px-1 py-2 text-center text-sm font-medium text-[var(--op-fg-2)]"
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-6 w-6 shrink-0 object-contain"
                />
                <span className="min-w-0 break-words">{item.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
