import { Link } from 'react-router'
import ProductDrawing from './ProductDrawing'
import Picture from '../ui/Picture'
import Icon from '../ui/Icon'
import { Label } from '../ui/primitives'
import { accentStyle, cataloguePath, categoryPath, catalogueStats } from '../../data/catalogues/index.js'
import { image, categoryImage } from '../../lib/images'

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

/** Category tile: the category photo (or our drawing if there is none), name, lead, computed product count. */
export function CategoryCard({ catalogue, category, index }) {
  const photo = categoryImage(category)
  const first = category.products[0]
  return (
    <Link
      to={categoryPath(catalogue, category)}
      style={accentStyle(catalogue)}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper transition-colors duration-200 ease-soft hover:border-forest"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
        {photo ? (
          <Picture
            image={photo}
            alt=""
            sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 92vw"
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-10">
            <ProductDrawing shape={category.shape} dimensions={first.shape === category.shape ? first.dimensions : null} finish="kraft" className="h-full max-w-[70%]" />
          </div>
        )}
        <span className="label absolute top-4 left-4 rounded-full bg-paper/90 px-3 py-1 text-kraft-deep backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-display-s">{category.name}</h3>
          <span className="shrink-0 text-sm text-muted">{plural(category.products.length, 'product', 'products')}</span>
        </div>
        <p className="mt-2 flex-1 text-muted">{category.lead}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest">
          View products
          <Icon name="arrowRight" size={16} className="transition-transform duration-200 ease-soft group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

/** Catalogue entry on /catalogues. */
export function CatalogueCard({ catalogue }) {
  const stats = catalogueStats(catalogue)
  const cover = image(catalogue.images?.cover)
  return (
    <Link
      to={cataloguePath(catalogue)}
      style={accentStyle(catalogue)}
      className="group grid overflow-hidden rounded-xl border border-line bg-paper transition-colors duration-200 ease-soft hover:border-forest md:grid-cols-12"
    >
      <div className="p-6 md:col-span-7 md:p-10">
        <Label>
          Catalogue {catalogue.number} · {catalogue.partner.name}
        </Label>
        <h2 className="mt-4 text-display-m">{catalogue.title}</h2>
        <p className="mt-4 max-w-prose text-muted">{catalogue.summary}</p>
        <p className="mt-6 text-sm text-graphite">
          {plural(stats.categories, 'category', 'categories')} · {plural(stats.products, 'product', 'products')} · White
          &amp; kraft
        </p>
        <span className="mt-8 inline-flex items-center gap-2 font-medium text-forest">
          Browse the catalogue
          <Icon name="arrowRight" size={18} className="transition-transform duration-200 ease-soft group-hover:translate-x-1" />
        </span>
      </div>
      <div className="relative min-h-64 md:col-span-5" aria-hidden="true">
        {cover ? (
          <Picture
            image={cover}
            alt=""
            sizes="(min-width: 768px) 36rem, 100vw"
            className="absolute inset-0 block"
            imgClassName="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
          />
        ) : null}
        <span className="absolute right-6 bottom-4 font-display text-[6rem] leading-none text-paper/90 drop-shadow md:text-[8rem]">
          {catalogue.number}
        </span>
      </div>
    </Link>
  )
}
