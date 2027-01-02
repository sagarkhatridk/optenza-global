import { Link } from 'react-router'
import { site } from '../data/site'
import { pages } from '../data/pages'
import { Container, PageIntro } from '../components/ui/primitives'
import ExternalLink from '../components/ui/ExternalLink'
import { enquiryMode } from '../lib/enquiry'

// Privacy notice. Describes only what this site actually does (checked: no cookies, no third-party requests;
// fonts and images are served from the site itself). The hosting line describes Vercel (hosting since 2 Jan 2027)
// ("the visitor's IP address is logged and stored for security purposes", read 23 Dec 2026). The enquiry section
// follows enquiryMode, so it stays true when D5 changes. Needs a legal review before launch (COPY-REGISTER).
export const PRIVACY_UPDATED = '2 January 2027'

function Block({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-10">
      <h2 id={id} className="text-display-s">
        {title}
      </h2>
      <div className="mt-4 max-w-prose space-y-4 text-muted">{children}</div>
    </section>
  )
}

export default function Privacy() {
  const email = enquiryMode === 'email'
  const mailto = enquiryMode === 'mailto'
  const whatsapp = enquiryMode === 'whatsapp'
  const panelWhatsapp = !!site.contact.whatsapp // the quick panel hands over to WhatsApp whenever a number is set
  return (
    <>
      <PageIntro label="Privacy" title="Privacy" lead={`How ${site.name} handles information on this website. In short: no cookies, no tracking, and enquiries are used only to answer you.`} />
      <Container className="pb-48">
        <div className="max-w-3xl">
          <Block id="who" title="Who we are">
            <p>This website is run by {site.legal.entityName ?? site.name}.</p>
          </Block>

          <Block id="visiting" title="When you visit">
            <p>
              This site sets no cookies and uses no analytics, advertising or tracking tools. Fonts, images and scripts are
              all served from this website itself; nothing is loaded from other services.
            </p>
            <p>
              The site is hosted on Vercel, which processes visitors&rsquo; IP addresses and request logs to deliver and
              secure the site.{' '}
              <ExternalLink href="https://vercel.com/legal/privacy-policy" className="text-base">
                Vercel&rsquo;s privacy policy
              </ExternalLink>
            </p>
            <p>
              After you scroll down a page, a small panel offers to send a quick enquiry on WhatsApp. When you close it, the
              site remembers that in your browser&rsquo;s session storage (not a cookie) so it doesn&rsquo;t appear again;
              the note stays on your device and is deleted when you close the tab.
            </p>
            <p>Links to other websites (for example the sources of regulation summaries) are covered by those sites&rsquo; own policies.</p>
          </Block>

          <Block id="enquiries" title="When you send an enquiry">
            <p>
              The <Link to={pages.contact.path} className="link">enquiry form</Link> asks for your name, company, business
              email, country and message, and optionally your role, the products you are interested in and an estimated
              quantity. The quick enquiry panel asks only for your name and a short message. We don&rsquo;t ask for a phone number, an address or payment details.
            </p>
            {email ? (
              <p>
                Sending the enquiry form emails what you entered to our sales team at {site.contact.email ?? 'our business address'}.
                It is delivered through Web3Forms, a form-to-email service (under{' '}
                <ExternalLink href="https://web3forms.com/privacy" className="text-base">
                  its own privacy policy
                </ExternalLink>
                ). We use what you send only to answer your enquiry and to follow up on it.
              </p>
            ) : null}
            {email && panelWhatsapp ? (
              <p>
                Sending the quick enquiry panel opens WhatsApp with your message written out, addressed to our business
                number, {site.contact.whatsapp}, and at the same moment emails a copy to our sales team through Web3Forms.
                Nothing goes through WhatsApp until you press send there. When you do, the message is delivered by WhatsApp
                (a Meta service, under{' '}
                <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy" className="text-base">
                  its own privacy policy
                </ExternalLink>
                ), and we also see your phone number and WhatsApp profile name.
              </p>
            ) : null}
            {whatsapp ? (
              <p>
                Sending either one opens WhatsApp with your enquiry written out as a message to our business number,{' '}
                {site.contact.whatsapp}. Nothing goes through WhatsApp until you press send there. When you do, the message is
                delivered by WhatsApp (a Meta service, under{' '}
                <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy" className="text-base">
                  its own privacy policy
                </ExternalLink>
                ), and we also see your phone number and WhatsApp profile name. We use what you send only to answer your
                enquiry and to follow up on it.
              </p>
            ) : null}
            {whatsapp && site.forms?.web3formsKey ? (
              <p>
                At the same moment, a copy of what you typed in the form is emailed to our sales team through Web3Forms, a
                form-to-email service (under{' '}
                <ExternalLink href="https://web3forms.com/privacy" className="text-base">
                  its own privacy policy
                </ExternalLink>
                ), so your enquiry reaches us even if you don&rsquo;t send the WhatsApp message.
              </p>
            ) : null}
            {whatsapp || email ? null : mailto ? (
              <p>
                Sending the form opens your own email app with the enquiry filled in, addressed to {site.contact.email}.
                Nothing is sent until you press send in your email app. We use what you send only to answer your enquiry
                and to follow up on it.
              </p>
            ) : (
              <p>
                The form is not sending enquiries yet. What you type stays in your browser and is gone when you leave the
                page.
              </p>
            )}
          </Block>

          <Block id="rights" title="Your choices">
            {whatsapp || email ? (
              <p>
                To ask what we hold about you, or to have it corrected or deleted,{' '}
                {site.contact.whatsapp ? <>message us on WhatsApp at {site.contact.whatsapp}</> : null}
                {site.contact.email ? (
                  <>
                    {site.contact.whatsapp ? ' or ' : ''}write to{' '}
                    <a className="link" href={`mailto:${site.contact.email}`}>
                      {site.contact.email}
                    </a>
                  </>
                ) : null}
                .
              </p>
            ) : mailto ? (
              <p>
                To ask what we hold about you, or to have it corrected or deleted, write to{' '}
                <a className="link" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
                .
              </p>
            ) : (
              <p>As the form sends nothing yet, we hold no information from it. Contact details for privacy requests will be published here.</p>
            )}
          </Block>

          <p className="border-t border-line pt-6 text-sm text-muted">Last updated {PRIVACY_UPDATED}.</p>
        </div>
      </Container>
    </>
  )
}
