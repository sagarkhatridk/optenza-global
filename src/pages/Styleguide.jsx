import Button from '../components/ui/Button'
import Wordmark from '../components/ui/Wordmark'
import { Chip, Container, Label, Rule, Swatch } from '../components/ui/primitives'

// Development-only design-system page (/_styleguide). Excluded from production builds (see App.jsx).
const palette = [
  ['ivory', '#F4F0E6', 'Page background', 'bg-ivory'],
  ['paper', '#FBF9F4', 'Cards, panels', 'bg-paper'],
  ['graphite', '#1C211F', 'Body text · 14.3:1 on ivory', 'bg-graphite'],
  ['muted', '#4F5853', 'Secondary text · 6.5:1', 'bg-muted'],
  ['forest', '#1E3A2F', 'Headings, buttons, dark bands · 10.9:1', 'bg-forest'],
  ['seaglass-deep', '#2F5E57', 'Links, accent labels · 6.5:1', 'bg-seaglass-deep'],
  ['kraft-deep', '#7A5A2E', 'Kraft label text · 5.5:1', 'bg-kraft-deep'],
  ['seaglass', '#8DB3A8', 'Decoration; text only on forest/graphite', 'bg-seaglass'],
  ['kraft', '#BF9A68', 'Swatches, rules; never text', 'bg-kraft'],
]

const type = [
  ['text-display-xl', 'Display XL · H1 hero', 'Where Optimum Sustainability Meets Natural Potency.'],
  ['text-display-l', 'Display L · page H1', 'Seaweed-Powered Packaging'],
  ['text-display-m', 'Display M · section H2', 'The plastic you don’t see.'],
  ['text-display-s', 'Display S · H3', 'Coated Trays+'],
]

function Section({ title, children }) {
  return (
    <section className="py-12">
      <Label tone="muted" className="mb-6">
        {title}
      </Label>
      {children}
    </section>
  )
}

export default function Styleguide() {
  return (
    <Container className="py-16">
      <h1 tabIndex={-1} data-route-focus className="text-display-l">
        Design system
      </h1>
      <p className="mt-4 max-w-prose text-muted">Development reference for Optenza Global. Not part of the built site.</p>

      <Section title="Colour">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {palette.map(([name, hex, use, cls]) => (
            <li key={name} className="overflow-hidden rounded-lg border border-line bg-paper">
              <div className={`h-20 ${cls}`} />
              <div className="p-4">
                <p className="font-medium">{name}</p>
                <p className="text-sm text-muted">
                  {hex} · {use}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Rule />

      <Section title="Type · Newsreader (display) + Hanken Grotesk (text)">
        <div className="space-y-8">
          {type.map(([cls, note, sample]) => (
            <div key={cls}>
              <p className="label mb-2 text-muted">{note}</p>
              <p className={`font-display text-forest ${cls}`}>{sample}</p>
            </div>
          ))}
          <div>
            <p className="label mb-2 text-muted">Lead</p>
            <p className="max-w-prose text-lead text-muted">
              Zerocircle replaces plastic linings with a coating made from seaweed and other natural polymers.
            </p>
          </div>
          <div>
            <p className="label mb-2 text-muted">Body</p>
            <p className="max-w-prose">
              Applied to paper and paperboard, it resists oil, grease, moisture and heat, without PFAS, and runs on
              existing converting lines. <a href="#top" className="link">An inline link</a>.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Label>Accent label</Label>
            <Label tone="kraft">Kraft label</Label>
            <Label tone="muted">Muted label</Label>
          </div>
        </div>
      </Section>
      <Rule />

      <Section title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button arrow>Primary</Button>
          <Button variant="secondary">Secondary</Button>
        </div>
        <div className="on-dark mt-6 flex flex-wrap gap-3 rounded-lg bg-forest p-6">
          <Button variant="light" arrow>
            Light
          </Button>
          <Button variant="ghostLight">Ghost light</Button>
        </div>
      </Section>
      <Rule />

      <Section title="Chips, swatches, wordmark">
        <div className="flex flex-wrap gap-2">
          <Chip>Cafés &amp; bakeries</Chip>
          <Chip>Quick-service</Chip>
          <Chip>Delivery &amp; takeaway</Chip>
        </div>
        <div className="mt-6 flex gap-6">
          <Swatch finish="white" />
          <Swatch finish="kraft" />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-8">
          <Wordmark />
          <span className="rounded-lg bg-forest p-4">
            <Wordmark tone="light" />
          </span>
          <span className="text-sm text-muted">Placeholder wordmark until the logo is supplied (D3).</span>
        </div>
      </Section>
    </Container>
  )
}
