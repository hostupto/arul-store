import Link from "next/link"

export default function Services() {
  const services = [
    {
      title: "Wheel Alignment",
      description: "Professional computer-aided wheel alignment for optimal vehicle performance",
      icon: "⚙️",
      features: ["Computer-aided alignment", "All vehicle types", "Quick service"],
    },
    {
      title: "Wheel Balancing",
      description: "Precision wheel balancing to eliminate vibrations and ensure smooth driving",
      icon: "⚖️",
      features: ["Digital balancing", "2-wheeler & 4-wheeler", "Expert technicians"],
    },
    {
      title: "Nitrogen Air Care",
      description: "Premium nitrogen filling for better tire performance and fuel efficiency",
      icon: "💨",
      features: ["Pure nitrogen gas", "Better fuel economy", "Stable tire pressure"],
    },
    {
      title: "Tire Installation",
      description: "Professional tire mounting and installation with quality assurance",
      icon: "🔧",
      features: ["Expert installation", "Safety checks", "Warranty support"],
    },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional automotive services with state-of-the-art equipment and expert technicians
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4 text-center">{service.icon}</div>
              <h3 className="text-xl font-bold text-card-foreground mb-3 text-center">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed text-center">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-muted-foreground text-sm">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer inline-block"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
