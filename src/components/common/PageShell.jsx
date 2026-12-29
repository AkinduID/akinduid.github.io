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
 * @returns {JSX.Element}
 */
export default function PageShell({
  id,
  children,
  title,
  width = "narrow",
  verticallyCenter = false,
}) {
  return (
    <section
      id={id}
      className={
        verticallyCenter
          ? "relative z-10 flex min-h-[calc(100vh-5rem)] scroll-mt-20 flex-col justify-center px-6 py-12"
          : "relative z-10 scroll-mt-20 px-6 py-16 sm:py-20"
      }
    >
      <div className={`mx-auto w-full ${PAGE_WIDTHS[width]}`}>
        {title && (
          <header className="mb-8 text-center">
            <h2 className="op-title">{title}</h2>
          </header>
        )}

        <div>{children}</div>
      </div>
    </section>
  )
}
