import { Link } from 'react-router'
import ProductDrawing from './ProductDrawing'
import Picture from '../ui/Picture'
import Icon from '../ui/Icon'
import { accentStyle, categoryPath } from '../../data/catalogues/index.js'
import { categoryImage } from '../../lib/images'


/** Category tile: the category photo (or our drawing if there is none), name and lead (the product count was removed 29 Dec). */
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
