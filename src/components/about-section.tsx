'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Palette, Leaf, Award, Heart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const values = [
  {
    icon: ShieldCheck,
    title: 'Advanced Sanitation',
    description: 'Hospital-grade sterilization for every tool. Your health and safety are our top priorities.',
  },
  {
    icon: Palette,
    title: 'Custom Artistry',
    description: 'Every design is a unique masterpiece, hand-crafted to express your individual style.',
  },
  {
    icon: Leaf,
    title: 'Organic Products',
    description: 'We use only premium, cruelty-free, and eco-conscious products for your well-being.',
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } },
  viewport: { once: true, margin: '-80px' },
}

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image placeholder */}
          <motion.div {...fadeInUp} className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              {/* Gradient placeholder for salon image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-rose/30 to-petal/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />
              {/* Decorative elements on the image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Flower2 className="h-16 w-16 text-primary/30 mx-auto mb-3" />
                  <p className="text-primary/40 font-serif text-lg">Our Studio</p>
                </div>
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl bg-primary/10 blur-xl" />
            </div>
            {/* Decorative card offset */}
            <div className="absolute -bottom-6 -left-6 glass rounded-xl px-5 py-4 shadow-lg">
              <div className="flex items-center gap-3">
                <Award className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-serif font-bold text-lg text-navy dark:text-blush">10+</p>
                  <p className="text-xs text-muted-foreground">Years of Excellence</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}>
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">
              Our Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-blush mb-6">
              Crafting Beauty,<br />
              <span className="gradient-text">One Nail at a Time</span>
            </h2>
            <p className="text-foreground/70 leading-relaxed mb-6">
              Founded in 2015, Cherry Bloom Studio was born from a passion for transforming nails
              into wearable art. What started as a small studio has blossomed into Beverly Hills&apos;
              premier destination for luxury nail design and cosmetology.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-6">
              Our mission is to redefine nail art through the intersection of creative mastery and
              sustainable practices, making every client feel confident and seen. Each visit is an
              experience — from the moment you step through our doors to the final reveal of your
              custom design.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-8">
              We believe beauty should never come at the cost of health or the environment.
              That&apos;s why we&apos;ve committed to using only the finest organic, cruelty-free
              products while maintaining the highest standards of artistry and hygiene.
            </p>

            {/* Artist bio */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary/20 to-rose/30 flex items-center justify-center shrink-0">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-serif font-semibold text-navy dark:text-blush">Sakura Tanaka</p>
                <p className="text-sm text-muted-foreground">
                  Master Nail Artist &amp; Founder • 15+ years experience • Certified in Japanese &amp; Korean nail art techniques
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Value Cards */}
        <motion.div
          {...staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Card className="neo-card h-full border-0 hover:shadow-xl transition-shadow duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-navy dark:text-blush mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Flower2({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h1m-4 4v1" />
    </svg>
  )
}
