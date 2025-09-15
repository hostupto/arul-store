"use client"

import { useEffect, useState } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import Hero from "@/components/sections/hero"
import StoreLocations from "@/components/sections/store-locations"
import Services from "@/components/sections/services"
import TireBrands from "@/components/sections/tire-brands"
import Testimonials from "@/components/sections/testimonials"
import FloatingButtons from "@/components/common/floating-buttons"

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className={`min-h-screen ${isLoaded ? "loaded" : "loading"}`}>
      <Header />
      <main>
        <Hero />
        <StoreLocations />
        <Services />
        {/* <TireBrands /> */}
        <Testimonials />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
