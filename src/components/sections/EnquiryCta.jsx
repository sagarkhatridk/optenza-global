import Button from '../ui/Button'
import { Container, Label } from '../ui/primitives'

/** Closing call to action. `href` carries a pre-selected interest for the enquiry form. */
export default function EnquiryCta({
  label = 'Enquire',
  title = 'Tell us what you pack.',
  text = "Share your product, quantities and destination, in Canada or anywhere else. We'll come back with options from the range.",
  to = '/contact',
  secondary,
}) {
  return (
    <section aria-label="Enquiry" className="on-dark bg-forest text-ivory">
      <Container className="grid gap-8 pt-16 pb-36 md:grid-cols-12 md:items-end md:pt-20 md:pb-48">
        <div className="md:col-span-7">
          <Label tone="light">{label}</Label>
          <h2 className="mt-4 text-display-m text-ivory">{title}</h2>
          <p className="mt-4 max-w-prose text-lead text-ivory/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          <Button to={to} variant="light" arrow>
            Send an enquiry
          </Button>
          {secondary ? (
            <Button to={secondary.to} variant="ghostLight">
              {secondary.label}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
