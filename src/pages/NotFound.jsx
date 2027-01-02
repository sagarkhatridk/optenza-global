import { productsNav } from '../data/pages'
import Button from '../components/ui/Button'
import { Container, PageIntro } from '../components/ui/primitives'

export default function NotFound() {
  return (
    <>
      <PageIntro
        label="404"
        title="This page isn't here"
        lead="The link may be out of date, or the page may have moved. These will get you back on track."
      />
      <Container className="flex flex-wrap gap-3 pb-24">
        <Button to="/" arrow>
          Go to the homepage
        </Button>
        <Button to={productsNav.path} variant="secondary">
          Browse the products
        </Button>
      </Container>
    </>
  )
}
