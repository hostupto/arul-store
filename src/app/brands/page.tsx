"use client"

import { useEffect, useState } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import PageHeader from "@/components/common/page-header"
import FloatingButtons from "@/components/common/floating-buttons"

export default function BrandsPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    window.scrollTo(0, 0)
  }, [])

  const brands = [
    {
      name: "JK Tyre",
      description: "Premium steel wheels and radial tyres for all vehicle types",
      specialties: ["Steel Wheels", "Radial Tyres", "Commercial Vehicles", "Farm Tyres"],
    },
    {
      name: "Apollo Tyres",
      description: "Leading Indian tyre manufacturer with global presence",
      specialties: ["Passenger Car Tyres", "Two Wheeler Tyres", "Commercial Tyres", "Off-road Tyres"],
    },
    {
      name: "Goodyear",
      description: "World-renowned American tyre company with innovative technology",
      specialties: ["Performance Tyres", "All-season Tyres", "Run-flat Technology", "Fuel Efficient"],
    },
    {
      name: "Bridgestone",
      description: "Japanese multinational tyre manufacturer and largest in the world",
      specialties: ["Potenza Series", "Turanza Series", "Ecopia Series", "Dueler Series"],
    },
    {
      name: "Michelin",
      description: "French tyre manufacturer known for premium quality and innovation",
      specialties: ["Energy Saver", "Pilot Sport", "Primacy Series", "CrossClimate"],
    },
    {
      name: "Continental",
      description: "German automotive parts manufacturer with advanced tyre technology",
      specialties: ["ContiSportContact", "ContiEcoContact", "ContiCrossContact", "ContiPremiumContact"],
    },
    {
      name: "MRF",
      description: "India's largest tyre manufacturer with comprehensive range",
      specialties: ["ZLX Series", "ZVTV Series", "Muscle Series", "Wanderer Series"],
    },
    {
      name: "CEAT",
      description: "Indian tyre manufacturer offering value-for-money solutions",
      specialties: ["SecuraDrive", "SportDrive", "EnergyDrive", "Milaze"],
    },
    {
      name: "TVS Tyres",
      description: "Trusted Indian brand for two-wheeler and three-wheeler tyres",
      specialties: ["Two Wheeler Tyres", "Three Wheeler Tyres", "Tube Tyres", "Tubeless Tyres"],
    },
    {
      name: "Yokohama",
      description: "Japanese tyre manufacturer known for high-performance tyres",
      specialties: ["ADVAN Series", "BluEarth Series", "GEOLANDAR Series", "Performance Tyres"],
    },
  ]

  return (
    <div className={`min-h-screen ${isLoaded ? "loaded" : "loading"}`}>
      <Header />
      <main>
        <PageHeader title="Premium Tyre Brands" subtitle="Authorized dealer for world's leading tyre manufacturers" />

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {brands.map((brand, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <h3 className="text-xl font-bold text-card-foreground mb-3 text-center">{brand.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{brand.description}</p>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-2">Specialties:</h4>
                    <ul className="space-y-1">
                      {brand.specialties.map((specialty, idx) => (
                        <li key={idx} className="flex items-center text-muted-foreground text-sm">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                          {specialty}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-muted rounded-lg p-8 max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">Authorized Dealer</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We are proud to be authorized dealers for all major tyre brands. This ensures you get genuine products
                with full manufacturer warranty and after-sales support.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-2xl font-bold text-primary mb-2">100%</div>
                  <div className="text-muted-foreground">Genuine Products</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary mb-2">Full</div>
                  <div className="text-muted-foreground">Manufacturer Warranty</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent mb-2">24/7</div>
                  <div className="text-muted-foreground">Customer Support</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}
