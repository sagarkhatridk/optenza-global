import { catalogues } from '../data/catalogues/index.js'
import { CatalogueCard } from '../components/catalogue/Cards'
import EnquiryCta from '../components/sections/EnquiryCta'
import { Container, PageIntro } from '../components/ui/primitives'

export default function CataloguesIndex() {
  return (
    <>
      <PageIntro
        label="Catalogues"
        title="Our catalogues"
        lead="Each catalogue brings together materials and packaging from a technology partner we represent, organised so you can find the right product and ask about it."
      />
      <Container className="pb-20 md:pb-28">
        <ul className="grid gap-6">
          {catalogues.map((c) => (
            <li key={c.id}>
              <CatalogueCard catalogue={c} />
            </li>
          ))}
        </ul>
      </Container>
      <EnquiryCta />
    </>
  )
}
