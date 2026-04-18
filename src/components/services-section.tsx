'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Sparkles, Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface Service {
  id: string
  name: string
  category: string
  description: string
  price: string
  duration: string | null
  featured: boolean
}

const categories = ['All', 'Manicures', 'Pedicures', 'Nail Art', 'Enhancements']

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services')
        if (res.ok) {
          const data = await res.json()
          setServices(data)
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false)
      }
    }
    fetchServices()
  }, [])

  const filteredServices =
    activeCategory === 'All'
      ? services
      : services.filter((s) => s.category === activeCategory)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="py-20 lg:py-28 bg-blush-deep/30 dark:bg-navy-light/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">
            What We Offer
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-blush mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From classic manicures to breathtaking nail art, each service is designed to pamper
            you and make your nails the ultimate accessory.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-10"
        >
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="flex-wrap h-auto gap-1 bg-card p-1 rounded-xl border border-border/50">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className="px-4 py-2 text-sm rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Service Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, i) => (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Card
                    className={`neo-card h-full border-0 hover:shadow-xl transition-all duration-300 group relative overflow-hidden ${
                      service.featured ? 'ring-1 ring-primary/20' : ''
                    }`}
                  >
                    {service.featured && (
                      <div className="absolute top-0 right-0">
                        <div className="flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-medium px-2.5 py-1 rounded-bl-lg">
                          <Sparkles className="h-3 w-3" />
                          Popular
                        </div>
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-serif text-lg font-semibold text-navy dark:text-blush pr-2">
                          {service.name}
                        </h3>
                      </div>

                      <Badge
                        variant="secondary"
                        className="mb-3 text-[10px] font-medium"
                      >
                        {service.category}
                      </Badge>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {service.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-border/30">
                        <div className="space-y-1">
                          <p className="font-serif text-xl font-bold text-primary">
                            {service.price}
                          </p>
                          {service.duration && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {service.duration}
                            </div>
                          )}
                        </div>
                        <Button
                          size="sm"
                          onClick={() => scrollTo('contact')}
                          className="bg-primary hover:bg-cherry-dark text-primary-foreground text-xs"
                        >
                          Book Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
