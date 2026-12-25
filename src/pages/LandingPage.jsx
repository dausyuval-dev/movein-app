import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../sections/Hero/Hero'
import { TrustStrip } from '../sections/TrustStrip/TrustStrip'
import { Listings } from '../sections/Listings/Listings'
import { Verification } from '../sections/Verification/Verification'
import { Booking } from '../sections/Booking/Booking'
import { Dashboard } from '../sections/Dashboard/Dashboard'
import { AskBot } from '../sections/AskBot/AskBot'
import { Report } from '../sections/Report/Report'
import { HowItWorks } from '../sections/HowItWorks/HowItWorks'
import { Pricing } from '../sections/Pricing/Pricing'
import { Personas } from '../sections/Personas/Personas'
import { Faq } from '../sections/Faq/Faq'
import { ClosingCta } from '../sections/ClosingCta/ClosingCta'

/* Home page: 13 sections, one component each. Speaks to the landlord first (publish, screen,
   report, price), then to the renter (listings, verification, bot). Buttons lead into the app. */
export default function LandingPage() {
  const { state } = useLocation()
  useEffect(() => {
    if (state?.scrollTo) document.getElementById(state.scrollTo)?.scrollIntoView({ behavior: 'instant' })
  }, [state])
  return (
    <>
      <Hero />
      <TrustStrip />
      <Dashboard />
      <Booking />
      <Report />
      <Pricing />
      <HowItWorks />
      <Listings />
      <Verification />
      <AskBot />
      <Personas />
      <Faq />
      <ClosingCta />
    </>
  )
}
