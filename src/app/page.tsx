'use client'

import { useEffect } from 'react'
import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import ServicesSection from '@/components/services-section'
import GallerySection from '@/components/gallery-section'
import TestimonialsSection from '@/components/testimonials-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'
import AuthModal from '@/components/auth-modal'
import { useAppStore } from '@/lib/store'

export default function Home() {
  const { login, logout, setLoading } = useAppStore()

  // Check auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true)
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const data = await res.json()
          if (data.user) {
            login(data.user)
          }
        } else {
          logout()
        }
      } catch {
        logout()
      } finally {
        setLoading(false)
      }
    }
    checkAuth()
  }, [login, logout, setLoading])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <AuthModal />
    </div>
  )
}
