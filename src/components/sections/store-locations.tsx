export default function StoreLocations() {
  const stores = [
    {
      name: "Arul Store",
      address: "#108/A6, Venkateshapuram, Trichy Main Road, Perambalur - 621212",
      image: "/images/stores/arul-store.jpg",
    },
    {
      name: "Riya Cars",
      address: "NH 38 - Chennai - Perambalur Highways, Kaveri TATA Car Showroom Opp, Perambalur - 621212",
      image: "/images/stores/riya-cars.jpg",
    },
    {
      name: "Aarya Wheels",
      address: "Venkateshapuram, Trichy Main Road, Perambalur - 621212",
      image: "/images/stores/aarya-wheels.jpg",
    },
  ]

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Store Locations</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Visit any of our conveniently located stores across Perambalur for all your tyre and automotive service
            needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {stores.map((store, index) => (
            <div
              key={index}
              className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-border"
            >
              <div className="relative overflow-hidden">
                <img
                  src={store.image || "/placeholder.svg"}
                  alt={store.name}
                  className="w-full h-80 object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-3">{store.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{store.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
