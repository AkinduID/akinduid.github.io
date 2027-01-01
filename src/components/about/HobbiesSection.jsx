import SectionBlock from "../common/SectionBlock"
import SectionHeading from "../common/SectionHeading"
import { images } from "../../data/gallery"

const HOBBY_GROUPS = [
  { title: "Photography", category: "photography" },
  { title: "Graphic Design", category: "graphic-design" },
]

/**
 * HobbiesSection presents selected photography and graphic design pieces.
 *
 * @returns {JSX.Element}
 */
export default function HobbiesSection({ compact = false }) {
  return (
    <SectionBlock title="Hobbies">
      <div className="space-y-6 pt-3">
        {HOBBY_GROUPS.map(({ title, category }) => (
          <div key={category} className="space-y-3">
            <SectionHeading title={title} />
            <div className={`grid gap-3 ${compact ? "grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-3"}`}>
              {images
                .filter((image) => image.category === category)
                .slice(0, compact ? 2 : 3)
                .map((image) => (
                  <figure
                    key={image.src}
                    className="op-thumb self-start overflow-hidden rounded-xl"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className={`block w-full ${compact ? "aspect-[16/10] object-cover" : "!h-auto"}`}
                    />
                    {!compact && (
                      <figcaption className="px-3 py-2 text-xs text-[var(--op-fg-2)]">
                        {image.alt}
                      </figcaption>
                    )}
                  </figure>
                ))}
            </div>
          </div>
        ))}
      </div>
    </SectionBlock>
  )
}