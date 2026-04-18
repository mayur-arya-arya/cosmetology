'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Sparkles, ArrowRight, Star, Users, Award, Clock } from 'lucide-react'

const stats = [
  { icon: Users, value: '500+', label: 'Happy Clients' },
  { icon: Sparkles, value: '50+', label: 'Nail Art Designs' },
  { icon: Star, value: '5 Star', label: 'Reviews' },
  { icon: Clock, value: '10+', label: 'Years Experience' },
]

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blush via-background to-blush-deep" />

      {/* Decorative circles / shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large blurred circle top-right */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
        {/* Medium circle bottom-left */}
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-rose/15 blur-2xl" />
        {/* Small floating circle */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-primary/20 float-animation" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-rose/30 float-animation" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 left-1/3 w-5 h-5 rounded-full bg-petal/40 float-animation" style={{ animationDelay: '2s' }} />

        {/* Decorative pattern - cherry blossom petals */}
        <svg className="absolute top-20 right-20 w-32 h-32 text-primary/5 float-animation" style={{ animationDelay: '0.5s' }} viewBox="0 0 100 100">
          <circle cx="50" cy="20" r="18" fill="currentColor" />
          <circle cx="30" cy="45" r="18" fill="currentColor" />
          <circle cx="70" cy="45" r="18" fill="currentColor" />
          <circle cx="38" cy="65" r="18" fill="currentColor" />
          <circle cx="62" cy="65" r="18" fill="currentColor" />
          <circle cx="50" cy="48" r="8" fill="currentColor" opacity="0.5" />
        </svg>

        <svg className="absolute bottom-32 left-16 w-24 h-24 text-rose/8 float-animation" style={{ animationDelay: '1.5s' }} viewBox="0 0 100 100">
          <circle cx="50" cy="20" r="18" fill="currentColor" />
          <circle cx="30" cy="45" r="18" fill="currentColor" />
          <circle cx="70" cy="45" r="18" fill="currentColor" />
          <circle cx="38" cy="65" r="18" fill="currentColor" />
          <circle cx="62" cy="65" r="18" fill="currentColor" />
          <circle cx="50" cy="48" r="8" fill="currentColor" opacity="0.5" />
        </svg>

        {/* Grid dots pattern */}
        <div className="absolute top-1/2 right-10 opacity-[0.03]">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="w-1.5 h-1.5 rounded-full bg-foreground" />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20 mb-6">
            <Sparkles className="h-3 w-3" />
            Luxury Nail Art & Cosmetology
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          <span className="gradient-text">Where Artistry</span>
          <br />
          <span className="text-navy dark:text-blush">Meets Elegance</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-foreground/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Luxury nail art and cosmetology, crafted with passion and precision.
          Discover the art of self-expression at your fingertips.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            onClick={() => scrollTo('contact')}
            size="lg"
            className="bg-primary hover:bg-cherry-dark text-primary-foreground px-8 py-6 text-base pulse-glow"
          >
            Book Your Transformation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            onClick={() => scrollTo('gallery')}
            variant="outline"
            size="lg"
            className="border-primary/30 text-primary hover:bg-primary/5 px-8 py-6 text-base"
          >
            View Gallery
          </Button>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="relative z-10 w-full mt-auto"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-12">
          <div className="glass rounded-2xl px-6 py-6 sm:px-8 sm:py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                  className="flex flex-col items-center text-center gap-1"
                >
                  <stat.icon className="h-5 w-5 text-primary mb-1" />
                  <span className="font-serif text-xl sm:text-2xl font-bold text-navy dark:text-blush">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-muted-foreground">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
