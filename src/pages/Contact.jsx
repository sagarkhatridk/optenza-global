import { site } from '../data/site'
import { PageIntro, Container, Label } from '../components/ui/primitives'
import EnquiryForm from '../components/enquiry/EnquiryForm'
import { enquiryMode, whatsappHref } from '../lib/enquiry'

// Contact / Enquiry (WEBSITE-BLUEPRINT §6.10, §7). Contact details come only from site.js (null until D6); no
// details are invented. "What happens next" stays neutral until Optenza commits to a process or response time.
export default function Contact() {
  const { email, phone, whatsapp } = site.contact
  return (
    <>
      <PageIntro
        label="Enquire"
        title="Tell us what you pack."
        lead="Share your product, quantities and destination, and we'll come back with options from the range."
      />
      <Container className="grid gap-14 pb-48 md:grid-cols-12">
        <div className="md:col-span-7">
          <EnquiryForm />
        </div>
        <aside aria-label="About your enquiry" className="space-y-10 md:col-span-4 md:col-start-9">
          <section aria-labelledby="next-title">
            <Label>What happens next</Label>
            <h2 id="next-title" className="sr-only">
              What happens next
            </h2>
            <ol className="mt-4 space-y-4 text-muted">
              <li>
                <span className="font-medium text-forest">1. We read your enquiry</span> and the products you picked.
              </li>
              <li>
                <span className="font-medium text-forest">2. We reply</span> with options from the range, and the questions we
                need answered.
              </li>
            </ol>
          </section>
          <section aria-labelledby="direct-title">
            <Label>Direct contact</Label>
            <h2 id="direct-title" className="sr-only">
              Direct contact
            </h2>
            {email || phone || whatsapp ? (
              <ul className="mt-4 space-y-2">
                {whatsapp ? (
                  <li>
                    <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                      WhatsApp {whatsapp}
                      <span className="sr-only"> (opens WhatsApp)</span>
                    </a>
                  </li>
                ) : null}
                {email ? (
                  <li>
                    <a className="link" href={`mailto:${email}`}>
                      {email}
                    </a>
                  </li>
                ) : null}
                {phone ? <li>{phone}</li> : null}
              </ul>
            ) : (
              <p className="mt-4 text-muted">Direct contact details will be published here.</p>
            )}
          </section>
          {enquiryMode === 'email' ? (
            <p className="text-sm text-muted">
              Sending the form emails your enquiry straight to our sales team, and we reply to the address you give.
            </p>
          ) : null}
          {enquiryMode === 'whatsapp' ? (
            <p className="text-sm text-muted">
              Sending the form opens WhatsApp with your enquiry written out as a message. Nothing is sent until you press
              send there.
            </p>
          ) : null}
          {enquiryMode === 'mailto' ? (
            <p className="text-sm text-muted">Sending the form opens your email app with the enquiry filled in. Nothing is sent until you press send there.</p>
          ) : null}
        </aside>
      </Container>
    </>
  )
}
