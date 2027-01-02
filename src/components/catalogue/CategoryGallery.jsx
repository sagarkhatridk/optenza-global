// Photo mosaic for a category page: one large photo beside two smaller ones, then the rest in an even row.
// Photos are the manufacturer's, with its branding removed (Sagar, 29 Dec 2026); see CREDITS.md.
import Picture from '../ui/Picture'

const restSpan = { 1: 'md:col-span-6', 2: 'md:col-span-3', 3: 'md:col-span-2' }

export default function CategoryGallery({ photos, name }) {
  if (!photos.length) return null
  if (photos.length <= 2) return <PairGallery photos={photos} name={name} />
  const [first, ...others] = photos
  const top = others.slice(0, 2)
  const rest = others.slice(2)
  const span = restSpan[rest.length] ?? 'md:col-span-2'
  return (
    <section data-rule aria-labelledby="gallery-title" className="border-t border-line">
      <div className="page-x mx-auto w-full max-w-page py-14 md:py-20">
        <h2 id="gallery-title" className="text-display-m">
          A closer look
        </h2>
        <p className="mt-3 max-w-prose text-muted">{name} in white and kraft, empty and in service.</p>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
          <li data-reveal="image" className="col-span-2 md:col-span-4 md:row-span-2">
            <Picture
              image={first}
              sizes="(min-width: 768px) 60vw, 92vw"
              className="block h-full overflow-hidden rounded-xl"
              imgClassName="aspect-[4/3] h-full w-full object-cover"
            />
          </li>
          {top.map((p) => (
            <li key={p.sources.webp[0].file} data-reveal="image" className="md:col-span-2">
              <Picture image={p} sizes="(min-width: 768px) 30vw, 46vw" className="block overflow-hidden rounded-xl" imgClassName="aspect-[4/3] w-full object-cover" />
            </li>
          ))}
          {rest.map((p, i) => (
            <li
              key={p.sources.webp[0].file}
              data-reveal="image"
              className={`${span} ${rest.length % 2 === 1 && i === rest.length - 1 ? 'col-span-2' : ''}`}
            >
              <Picture
                image={p}
                sizes={rest.length === 1 ? '(min-width: 768px) 90vw, 92vw' : '(min-width: 768px) 45vw, 46vw'}
                className="block overflow-hidden rounded-xl"
                imgClassName={`${rest.length === 1 ? 'aspect-[21/9]' : 'aspect-[4/3]'} w-full object-cover`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// One or two photos (Coated Food Boxes): side by side at equal size, so the mosaic has no empty slot.
function PairGallery({ photos, name }) {
  return (
    <section data-rule aria-labelledby="gallery-title" className="border-t border-line">
      <div className="page-x mx-auto w-full max-w-page py-14 md:py-20">
        <h2 id="gallery-title" className="text-display-m">
          A closer look
        </h2>
        <p className="mt-3 max-w-prose text-muted">{name}, from coating to finished boxes.</p>
        <ul className="mt-10 grid gap-3 md:grid-cols-2 md:gap-4">
          {photos.map((p) => (
            <li key={p.sources.webp[0].file} data-reveal="image">
              <Picture image={p} sizes="(min-width: 768px) 46vw, 92vw" className="block overflow-hidden rounded-xl" imgClassName="aspect-[4/3] w-full object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
