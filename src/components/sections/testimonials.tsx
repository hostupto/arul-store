"use client"

import { useState, useEffect } from "react"

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Kavitha",
      location: "Perambalur",
      rating: 5,
      comment:
        "Excellent service and genuine tyres. The staff is very knowledgeable and helped me choose the right tyres for my car. Highly recommended!",
    },
    {
      name: "Thirumurugan",
      location: "Trichy",
      rating: 5,
      comment:
        "Best wheel alignment service in the area. My car drives much smoother now. Professional service at reasonable prices.",
    },
    {
      name: "Anandaraj",
      location: "Perambalur",
      rating: 5,
      comment:
        "Great experience with Arul Store. Quick service, quality products, and honest pricing. Will definitely come back for future needs.",
    },
    {
      name: "Jayalakshmi",
      location: "Ariyalur",
      rating: 5,
      comment:
        "Purchased Apollo tyres for my two-wheeler. Excellent quality and the nitrogen filling service is a great addition. Very satisfied!",
    },
    {
      name: "Velmurugan",
      location: "Perambalur",
      rating: 5,
      comment:
        "Professional wheel balancing service. The technicians are skilled and the equipment is modern. Good value for money.",
    },
    {
      name: "Revathi",
      location: "Thanjavur",
      rating: 5,
      comment:
        "Friendly staff and quality service. They explained everything clearly and provided the best solution for my vehicle. Highly recommended!",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers across Perambalur and surrounding areas
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg p-8 shadow-lg text-center">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl text-white font-bold" style={{ color: "#ffffff" }}>
                {testimonials[currentTestimonial].name.charAt(0)}
              </span>
            </div>

            <div className="flex justify-center mb-4">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <span key={i} className="text-amber-600 text-xl font-bold">
                  ★
                </span>
              ))}
            </div>

            <blockquote className="text-lg text-muted-foreground mb-6 leading-relaxed italic">
              "{testimonials[currentTestimonial].comment}"
            </blockquote>

            <div>
              <h4 className="text-xl font-semibold text-card-foreground">{testimonials[currentTestimonial].name}</h4>
              <p className="text-muted-foreground">{testimonials[currentTestimonial].location}</p>
            </div>
          </div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                  index === currentTestimonial ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
