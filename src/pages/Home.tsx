import React from 'react'
import Hero from '../components/Hero'
import DropsGrid from '../components/DropsGrid'
import RevealSection from '../components/RevealSection'
import LiveFeed from '../components/LiveFeed'
import BigHits from '../components/BigHits'
import WhyAura from '../components/WhyAura'
import FAQ from '../components/FAQ'

export default function Home() {
  return (
    <>
      <Hero />
      <DropsGrid />
      <RevealSection />
      <LiveFeed />
      <BigHits />
      <WhyAura />
      <FAQ />
    </>
  )
}
