/** Maximum content widths available to pages, keyed by the `width` prop. */
const PAGE_WIDTHS = {
  narrow: "max-w-[44rem]",
  medium: "max-w-4xl",
  wide: "max-w-5xl",
}

/**
 * PageShell provides the shared section layout used across the site: a
 * centered, max-width column with an optional heading above the content.
 *
 * @param {object} props
 * @param {string} [props.id] - Optional section anchor id.
 * @param {React.ReactNode} props.children - Section content.
 * @param {string} [props.title] - Section heading.
 * @param {"narrow"|"medium"|"wide"} [props.width="narrow"] - Maximum content width.
 * @param {boolean} [props.verticallyCenter=false] - Center the section content in the available height.
 * @param {"compact"|"default"} [props.topPadding="compact"] - Spacing above the page content.
 * @returns {JSX.Element}
 */
export default function PageShell({
  id,
  children,
  title,
  headerAction,
  width = "narrow",
  verticallyCenter = false,
  topPadding = "compact",
}) {
  const topPaddingClasses =
    topPadding === "default" ? "pt-12 sm:pt-14" : "pt-8 sm:pt-10"

  return (
    <section
      id={id}
      data-scroll-panel
      className={
        verticallyCenter
          ? `relative z-10 flex h-full w-screen shrink-0 snap-start flex-col overflow-y-auto overflow-x-hidden px-6 pb-28 ${topPaddingClasses}`
          : `relative z-10 h-full w-screen shrink-0 snap-start overflow-y-auto overflow-x-hidden px-6 pb-28 ${topPaddingClasses}`
      }
    >
      <div
        className={`mx-auto w-full ${PAGE_WIDTHS[width]} ${
          verticallyCenter ? "my-auto" : ""
        }`}
      >
        {title && (
          <header className="mb-8 flex flex-wrap items-center justify-center gap-3">
            <h2 className="op-title">{title}</h2>
            {headerAction}
          </header>
        )}

        <div>{children}</div>
      </div>
    </section>
  )
}
