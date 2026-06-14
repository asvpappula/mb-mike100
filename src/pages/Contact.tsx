import Seo from '@/components/Seo'
import PageHeader from '@/components/PageHeader'
import { Section } from '@/components/Section'
import Reveal from '@/components/Reveal'
import ContactForm from '@/components/ContactForm'
import LocationCard from '@/components/LocationCard'
import HoursBlock from '@/components/HoursBlock'
import BookButton from '@/components/BookButton'
import { Phone } from '@/components/Icons'
import { site } from '@/data/site'

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact & Book"
        description="Book {{BUSINESS_NAME}}, call {{PHONE}}, or send a message. Walk-ins welcome."
        path="/contact"
      />
      <PageHeader
        eyebrow="Contact & Book"
        title="Come in for a cut"
        intro="Booking and quick questions are fastest online. Prefer to write it out? Use the form and we'll get back to you."
      >
        <BookButton source="contact-header" />
        <a href={site.phoneHref} className="btn-outline">
          <Phone width={18} height={18} aria-hidden="true" />
          {site.phoneDisplay}
        </a>
      </PageHeader>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Form */}
          <Reveal>
            <h2 className="sr-only">Send a message</h2>
            <ContactForm />
          </Reveal>

          {/* Direct contact + find us */}
          <Reveal delay={100}>
            <div className="flex flex-col gap-4">
              <div className="card border-brass/25 p-6">
                <h2 className="text-xl">Book direct</h2>
                <p className="mt-2 text-sm text-ink-muted">{site.bookingNote}</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <BookButton source="contact-card" />
                  <a href={site.phoneHref} className="btn-outline">
                    <Phone width={18} height={18} aria-hidden="true" />
                    Call
                  </a>
                </div>
                <a
                  href={site.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-brass"
                >
                  <Phone width={16} height={16} className="text-brass" />
                  {site.phoneDisplay}
                </a>
              </div>

              {site.locations.map((loc) => (
                <LocationCard key={loc.id} location={loc} />
              ))}

              <HoursBlock />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
