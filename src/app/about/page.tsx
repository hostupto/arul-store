"use client"

import { useEffect, useState } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import PageHeader from "@/components/common/page-header"
import FloatingButtons from "@/components/common/floating-buttons"

export default function AboutPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className={`min-h-screen ${isLoaded ? "loaded" : "loading"}`}>
      <Header />
      <main>
        <PageHeader
          title="About Arul Store"
          subtitle="Your trusted partner for premium tyres and automotive services in Perambalur"
        />

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Established with a vision to provide premium automotive solutions, Arul Store has been serving the
                    Perambalur community with dedication and expertise. We are proud to be authorized dealers for
                    leading tyre brands including JK Tyre, Apollo, Goodyear, Bridgestone, and many more.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our commitment to quality service and customer satisfaction has made us the preferred choice for
                    vehicle owners across the region.
                  </p>
                </div>
                <div className="relative">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Arul.jpg-5g3M2vQx6BZQumPp9nPAnbsaaIQ851.jpeg"
                    alt="Arul Store Front"
                    className="rounded-lg shadow-lg w-full h-64 object-cover border-4 border-primary/20"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="text-center p-6 bg-card rounded-lg">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-foreground">15+</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">Years Experience</h3>
                  <p className="text-muted-foreground">Serving customers with expertise and reliability</p>
                </div>

                <div className="text-center p-6 bg-card rounded-lg">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-secondary-foreground">10+</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">Premium Brands</h3>
                  <p className="text-muted-foreground">Authorized dealer for top tyre manufacturers</p>
                </div>

                <div className="text-center p-6 bg-card rounded-lg">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-accent-foreground">3</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">Store Locations</h3>
                  <p className="text-muted-foreground">Conveniently located across Perambalur</p>
                </div>
              </div>

              <div className="bg-muted rounded-lg p-8">
                <h2 className="text-3xl font-bold text-center text-foreground mb-8">Our Mission</h2>
                <p className="text-center text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
                  To provide exceptional automotive solutions with a focus on quality, reliability, and customer
                  satisfaction. We strive to be the most trusted name in the automotive industry by offering premium
                  products and professional services that exceed our customers' expectations.
                </p>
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
