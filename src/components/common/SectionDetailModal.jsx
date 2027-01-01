import { useEffect } from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"

/**
 * SectionDetailModal displays a section's full details inside a frosted-glass
 * dialog over a blurred backdrop, locking background scroll and dock
 * interaction while open.
 *
 * @param {object} props
 * @param {boolean} props.open - Whether the modal is visible.
 * @param {() => void} props.onClose - Callback invoked when the modal is dismissed.
 * @param {string} props.title - Heading shown in the modal header.
 * @param {React.ReactNode} [props.headerAction] - Optional action displayed beside the heading.
 * @param {boolean} [props.fillHeight=false] - Whether the dialog should fill its maximum height.
 * @param {React.ReactNode} props.children - Full-detail section content.
 * @returns {JSX.Element|null}
 */
export default function SectionDetailModal({
  open,
  onClose,
  title,
  headerAction,
  fillHeight = false,
  children,
}) {
  useEffect(() => {
    if (!open) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.body.dataset.modalOpen = "true"

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      delete document.body.dataset.modalOpen
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`flex max-h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[var(--op-border-strong)] bg-white/90 shadow-2xl backdrop-blur-2xl dark:bg-black/90 ${
          fillHeight ? "h-[88vh]" : ""
        }`}
      >
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[var(--op-hairline)] px-5 py-4 sm:px-7">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2">
            <h2 className="op-title shrink-0 text-lg sm:text-xl">{title}</h2>
            {headerAction}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="op-icon-link h-9 w-9 shrink-0 rounded-full"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          {children}
        </div>
      </div>
    </div>,
    document.body
  )
}
