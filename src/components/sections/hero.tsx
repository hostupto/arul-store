"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    // {
    //   image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Arul.jpg-5g3M2vQx6BZQumPp9nPAnbsaaIQ851.jpeg",
    //   title: "Premium Tyres & Automotive Services",
    //   subtitle: "Authorized dealer for JK Tyre, Apollo, Goodyear, Bridgestone & more",
    // },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/store%20two.jpg-d2qS2WKUA8XzTQoEn62XkEMF9nFY3c.jpeg",
      title: "Professional Wheel Services",
      subtitle: "Expert alignment, balancing & nitrogen filling services",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Aarya%20%20store%20three.jpg-ZkHAf1wq6zpXWWg9W843eMACvW4uDK.jpeg",
      title: "Multiple Store Locations",
      subtitle: "Conveniently located across Perambalur for your service needs",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">{slides[currentSlide].title}</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-pretty">{slides[currentSlide].subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-colors cursor-pointer"
            >
              Get Quote Now
            </Link>
            <Link
              href="/services"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-colors cursor-pointer"
            >
              Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
