"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import PageHeader from "@/components/common/page-header"
import FloatingButtons from "@/components/common/floating-buttons"

export default function ContactPage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  })

  useEffect(() => {
    setIsLoaded(true)
    window.scrollTo(0, 0)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Hello! I'm interested in your services.%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0AService: ${formData.service}%0AMessage: ${formData.message}`
    window.open(`https://wa.me/919943333824?text=${whatsappMessage}`, "_blank")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className={`min-h-screen ${isLoaded ? "loaded" : "loading"}`}>
      <Header />
      <main>
        <PageHeader title="Contact Us" subtitle="Get in touch with us for all your tyre and automotive service needs" />

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <div className="bg-card rounded-lg p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-card-foreground mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-card-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-card-foreground mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-card-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-card-foreground mb-2">
                      Service Required
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    >
                      <option value="">Select a service</option>
                      <option value="Tyre Purchase">Tyre Purchase</option>
                      <option value="Wheel Alignment">Wheel Alignment</option>
                      <option value="Wheel Balancing">Wheel Balancing</option>
                      <option value="Nitrogen Filling">Nitrogen Filling</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-card-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Tell us about your requirements"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
                  >
                    Send Message via WhatsApp
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-card rounded-lg p-8 shadow-lg">
                  <h2 className="text-2xl font-bold text-card-foreground mb-6">Store Locations</h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">Arul Store</h3>
                      <p className="text-muted-foreground mb-2">
                        #108/A6, Venkateshapuram,
                        <br />
                        Trichy Main Road, Perambalur - 621212
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium">Phone:</span> +91 99433 33824
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium">Email:</span> arulstore@gmail.com
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">Riya Cars</h3>
                      <p className="text-muted-foreground mb-2">
                        NH 38 - Chennai - Perambalur Highways,
                        <br />
                        Kaveri TATA Car Showroom Opp, Perambalur - 621212
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium">Phone:</span> +91 99422 33824 / +91 99422 32824
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">Aarya Wheels</h3>
                      <p className="text-muted-foreground mb-2">
                        Venkateshapuram, Trichy Main Road,
                        <br />
                        Perambalur - 621212
                      </p>
                      <p className="text-muted-foreground">
                        <span className="font-medium">Phone:</span> +91 994 3333 824 / +91 994 2222 824
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-lg p-8 shadow-lg">
                  <h2 className="text-2xl font-bold text-card-foreground mb-6">Business Hours</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Saturday</span>
                      <span className="text-card-foreground font-medium">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="text-card-foreground font-medium">10:00 AM - 6:00 PM</span>
                    </div>
                  </div>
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
