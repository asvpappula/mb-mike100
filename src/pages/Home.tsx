import Seo from '@/components/Seo'
import Hero from '@/sections/Hero'
import CraftStrip from '@/sections/CraftStrip'
import Differentiator from '@/sections/Differentiator'
import ServicesOverview from '@/sections/ServicesOverview'
import GalleryFeature from '@/sections/GalleryFeature'
import FindUs from '@/sections/FindUs'
import AboutPreview from '@/sections/AboutPreview'
import ReviewsPreview from '@/sections/ReviewsPreview'
import CTABand from '@/components/CTABand'

export default function Home() {
  return (
    <>
      <Seo
        title="{{BUSINESS_NAME}} — Fresh Fades & Sharp Line-ups"
        description="{{BUSINESS_NAME}} — clean fades, sharp line-ups and beard work at two neighbourhood shops. Walk in, or book online in a minute."
        path="/"
      />
      <Hero />
      <CraftStrip />
      <Differentiator />
      <ServicesOverview />
      <GalleryFeature />
      <FindUs />
      <AboutPreview />
      <ReviewsPreview />
      <CTABand />
    </>
  )
}
