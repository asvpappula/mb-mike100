import { site } from '@/data/site'
import { Section, SectionHeading } from '@/components/Section'
import Reveal from '@/components/Reveal'
import LocationCard from '@/components/LocationCard'
import HoursBlock from '@/components/HoursBlock'

export default function FindUs() {
  return (
    <Section id="find-us">
      <SectionHeading
        eyebrow="Find Us"
        title="Two spots"
        intro="Both shops are easy to find on the map. Walk in, or book online to hold a time."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {site.locations.map((loc, i) => (
          <Reveal key={loc.id} delay={i * 80}>
            <LocationCard location={loc} />
          </Reveal>
        ))}
        <Reveal delay={160}>
          <HoursBlock />
        </Reveal>
      </div>
    </Section>
  )
}
