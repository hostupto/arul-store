"use client"

import Link from "next/link"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Link href="/" onClick={scrollToTop} className="flex items-center space-x-3 mb-4 cursor-pointer">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Arul Store</h2>
                <p className="text-xs text-muted-foreground">Premium Tyres & Services</p>
              </div>
            </Link>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Your trusted partner for premium tyres and automotive services in Perambalur. Authorized dealer for JK
              Tyre, Apollo, Goodyear, Bridgestone and more.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:+919943333824"
                className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                📞 +91 99433 33824
              </a>
              <a
                href="mailto:arulstore@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                ✉️ arulstore@gmail.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/brands"
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground">Wheel Alignment</li>
              <li className="text-muted-foreground">Wheel Balancing</li>
              <li className="text-muted-foreground">Nitrogen Air Care</li>
              <li className="text-muted-foreground">Tyre Installation</li>
              <li className="text-muted-foreground">Battery Service</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-sm text-muted-foreground">© 2024 Arul Store. All rights reserved.</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs text-muted-foreground">
              Developed by{" "}
              <a
                href="https://orangemegasoftware.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors cursor-pointer"
              >
                OrangeMegaSoftware
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
