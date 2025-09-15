"use client"

import { useEffect, useState } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import PageHeader from "@/components/common/page-header"
import FloatingButtons from "@/components/common/floating-buttons"

export default function ServicesPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    window.scrollTo(0, 0)
  }, [])

  const services = [
    {
      title: "Wheel Alignment",
      description: "Professional wheel alignment services to ensure optimal vehicle performance and tire longevity.",
      features: ["Computer-aided alignment", "All vehicle types", "Quick service", "Expert technicians"],
      image: "/images/services/wheel-alignment.jpg",
    },
    {
      title: "Wheel Balancing",
      description: "Precision wheel balancing to eliminate vibrations and ensure smooth driving experience.",
      features: ["Digital balancing equipment", "2-wheeler & 4-wheeler", "Nitrogen filling", "Quality assurance"],
      image: "/images/services/wheel-balancing.jpg",
    },
    {
      title: "Nitrogen Air Care",
      description: "Premium nitrogen filling service for better tire performance and fuel efficiency.",
      features: ["Pure nitrogen gas", "Better fuel economy", "Longer tire life", "Stable tire pressure"],
      image: "/images/services/nitrogen-air.jpg",
    },
    {
      title: "Tire Installation",
      description: "Professional tire mounting and installation services for all vehicle types.",
      features: ["Expert installation", "Quality mounting", "Safety checks", "Warranty support"],
      image: "/images/services/tire-installation.jpg",
    },
  ]

  return (
    <div className={`min-h-screen ${isLoaded ? "loaded" : "loading"}`}>
      <Header />
      <main>
        <PageHeader
          title="Our Services"
          subtitle="Professional automotive services with state-of-the-art equipment and expert technicians"
        />

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-card-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-muted-foreground">
                          <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-muted rounded-lg p-8 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-foreground mb-6">Why Choose Our Services?</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary-foreground font-bold">✓</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Expert Technicians</h4>
                  <p className="text-muted-foreground text-sm">Trained professionals with years of experience</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-secondary-foreground font-bold">⚡</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Quick Service</h4>
                  <p className="text-muted-foreground text-sm">Fast and efficient service delivery</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">★</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Quality Guarantee</h4>
                  <p className="text-muted-foreground text-sm">100% satisfaction guaranteed</p>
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
