import Link from "next/link"

export default function TireBrands() {
  const brands = [
    { name: "JK Tyre", logo: "/placeholder-ca1oy.png" },
    { name: "Apollo", logo: "/placeholder-kvqh9.png" },
    { name: "Goodyear", logo: "/placeholder-w0pvu.png" },
    { name: "Bridgestone", logo: "/bridgestone-logo.png" },
    { name: "Michelin", logo: "/michelin-logo.png" },
    { name: "Continental", logo: "/placeholder-52rhk.png" },
    { name: "MRF", logo: "/placeholder-cabp5.png" },
    { name: "CEAT", logo: "/placeholder-domv4.png" },
    { name: "TVS Tyres", logo: "/placeholder-8ov1s.png" },
    { name: "Yokohama", logo: "/placeholder-uk63e.png" },
  ]

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Premium Tyre Brands</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Authorized dealer for world's leading tyre manufacturers with 100% genuine products
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto mb-12">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 flex items-center justify-center h-24"
            >
              <img
                src={brand.logo || "/placeholder.svg"}
                alt={`${brand.name} logo`}
                className="max-h-16 max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>

        <div className="bg-card rounded-lg p-8 max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-card-foreground mb-4">Why Choose Our Brands?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Genuine Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">Full</div>
              <div className="text-muted-foreground">Manufacturer Warranty</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">Best</div>
              <div className="text-muted-foreground">Price Guarantee</div>
            </div>
          </div>
          <Link
            href="/brands"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer inline-block mt-6"
          >
            Explore All Brands
          </Link>
        </div>
      </div>
    </section>
  )
}
