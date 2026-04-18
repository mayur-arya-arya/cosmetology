'use client'

import { Flower2, Instagram, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const operatingHours = [
  { day: 'Mon - Fri', hours: '9:00 AM - 7:00 PM' },
  { day: 'Saturday', hours: '9:00 AM - 6:00 PM' },
  { day: 'Sunday', hours: '10:00 AM - 5:00 PM' },
]

export default function Footer() {
  const handleClick = (href: string) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-navy text-blush mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flower2 className="h-6 w-6 text-primary" />
              <span className="font-serif text-xl font-bold text-blush">
                Cherry Bloom Studio
              </span>
            </div>
            <p className="text-blush-deep/80 text-sm leading-relaxed max-w-xs">
              Where artistry meets elegance. Luxury nail art and cosmetology, crafted with passion
              and precision since 2015.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-light/50 text-blush/70 hover:bg-primary hover:text-white transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-light/50 text-blush/70 hover:bg-primary hover:text-white transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-light/50 text-blush/70 hover:bg-primary hover:text-white transition-all duration-200"
                aria-label="Pinterest"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 12a4 4 0 1 0 8 0c0-3-2-5-4-7-2 2-4 4-4 7z" />
                  <path d="M9 17c1 2 2 4 3 6" />
                  <path d="M12 5c1.5 1.5 3 3.5 3 6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links & Hours */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-blush mb-4">
                Quick Links
              </h3>
              <nav className="flex flex-col gap-2">
                {quickLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleClick(link.href)
                    }}
                    className="text-sm text-blush-deep/70 hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-blush mb-4 flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Operating Hours
              </h3>
              <div className="space-y-1.5">
                {operatingHours.map((item) => (
                  <div key={item.day} className="flex justify-between text-sm">
                    <span className="text-blush-deep/70">{item.day}</span>
                    <span className="text-blush/90">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-blush mb-4">
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-blush-deep/70">
                  123 Blossom Lane, Suite 200
                  <br />
                  Beverly Hills, CA 90210
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="tel:+13105551234"
                  className="text-sm text-blush-deep/70 hover:text-primary transition-colors"
                >
                  (310) 555-1234
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="mailto:hello@cherrybloom.studio"
                  className="text-sm text-blush-deep/70 hover:text-primary transition-colors"
                >
                  hello@cherrybloom.studio
                </a>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-navy-light/50" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blush-deep/50">
          <p>&copy; 2025 Cherry Bloom Studio. All rights reserved.</p>
          <p>
            Crafted with{' '}
            <span className="text-primary">&#9829;</span> for beauty lovers
          </p>
        </div>
      </div>
    </footer>
  )
}
