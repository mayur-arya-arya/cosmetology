'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Loader2, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAppStore } from '@/lib/store'

interface GalleryItem {
  id: string
  title: string
  description: string
  category: string
  imageUrl: string
  featured: boolean
}

const galleryCategories = [
  'All',
  'Chrome & Metallic',
  '3D Embellishments',
  'Aura & Gradient',
  'Minimalist',
  'Floral',
  'Seasonal',
]

// CSS gradient backgrounds to represent each nail art style
function getCategoryGradient(category: string): string {
  switch (category) {
    case 'Chrome & Metallic':
      return 'bg-gradient-to-br from-rose-300 via-amber-200 to-gray-300'
    case '3D Embellishments':
      return 'bg-gradient-to-br from-primary/40 via-rose/50 to-pink-400/30'
    case 'Aura & Gradient':
      return 'bg-gradient-to-br from-purple-300 via-pink-300 to-rose-200'
    case 'Minimalist':
      return 'bg-gradient-to-br from-stone-100 via-stone-50 to-pink-50'
    case 'Floral':
      return 'bg-gradient-to-br from-pink-200 via-rose-200 to-pink-100'
    case 'Seasonal':
      return 'bg-gradient-to-br from-blue-200 via-pink-200 to-amber-200'
    default:
      return 'bg-gradient-to-br from-primary/20 to-rose/30'
  }
}

function getCategoryOverlay(category: string): string {
  switch (category) {
    case 'Chrome & Metallic':
      return 'after:absolute after:inset-0 after:bg-[linear-gradient(135deg,rgba(255,255,255,0.4)_0%,transparent_50%,rgba(255,255,255,0.2)_100%)]'
    case '3D Embellishments':
      return 'after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.3)_0%,transparent_60%)]'
    case 'Aura & Gradient':
      return 'after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.2)_0%,transparent_70%)]'
    case 'Minimalist':
      return 'after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_60%,rgba(0,0,0,0.02)_100%)]'
    case 'Floral':
      return 'after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.3)_0%,transparent_50%)]'
    case 'Seasonal':
      return 'after:absolute after:inset-0 after:bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_0%,transparent_50%)]'
    default:
      return ''
  }
}

// Varying heights for masonry-like layout
function getCardHeight(index: number): string {
  const heights = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/5]', 'aspect-square']
  return heights[index % heights.length]
}

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const { galleryFilter, setGalleryFilter, lightboxImage, setLightboxImage } = useAppStore()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/gallery')
        if (res.ok) {
          const data = await res.json()
          setItems(data)
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false)
      }
    }
    fetchGallery()
  }, [])

  const filteredItems =
    galleryFilter === 'All' ? items : items.filter((item) => item.category === galleryFilter)

  const openLightbox = useCallback(
    (index: number) => {
      setLightboxIndex(index)
      setLightboxImage(filteredItems[index]?.imageUrl || null, filteredItems[index]?.title || null)
    },
    [filteredItems, setLightboxImage]
  )

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    setLightboxImage(null, null)
  }, [setLightboxImage])

  const goNext = useCallback(() => {
    if (lightboxIndex !== null && filteredItems.length > 0) {
      const next = (lightboxIndex + 1) % filteredItems.length
      setLightboxIndex(next)
      setLightboxImage(filteredItems[next]?.imageUrl || null, filteredItems[next]?.title || null)
    }
  }, [lightboxIndex, filteredItems, setLightboxImage])

  const goPrev = useCallback(() => {
    if (lightboxIndex !== null && filteredItems.length > 0) {
      const prev = (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
      setLightboxIndex(prev)
      setLightboxImage(filteredItems[prev]?.imageUrl || null, filteredItems[prev]?.title || null)
    }
  }, [lightboxIndex, filteredItems, setLightboxImage])

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-background">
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
            Our Work
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-blush mb-4">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of stunning nail art designs. Each piece is a unique
            expression of creativity and precision.
          </p>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setGalleryFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                galleryFilter === cat
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-card text-muted-foreground hover:bg-primary/10 hover:text-primary border border-border/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="break-inside-avoid"
                >
                  <button
                    onClick={() => openLightbox(i)}
                    className="group relative w-full overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2"
                    aria-label={`View ${item.title}`}
                  >
                    <div className={`relative ${getCardHeight(i)} ${getCategoryGradient(item.category)} rounded-xl overflow-hidden`}>
                      {/* Overlay pattern */}
                      <div className={`absolute inset-0 ${getCategoryOverlay(item.category)}`} />
                      
                      {/* Category-specific decorative elements */}
                      {item.category === 'Chrome & Metallic' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-white/40 blur-sm" />
                          <div className="absolute w-8 h-8 rounded-full bg-white/60 top-1/3 left-1/4 blur-xs" />
                        </div>
                      )}
                      {item.category === '3D Embellishments' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          {[...Array(5)].map((_, j) => (
                            <div
                              key={j}
                              className="absolute w-2 h-2 rounded-full bg-white/50"
                              style={{
                                top: `${30 + j * 12}%`,
                                left: `${25 + j * 13}%`,
                              }}
                            />
                          ))}
                          <div className="w-3 h-3 rounded-full bg-white/40 absolute top-[40%] left-[45%]" />
                        </div>
                      )}
                      {item.category === 'Floral' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg width="60" height="60" viewBox="0 0 60 60" className="opacity-20">
                            <circle cx="30" cy="12" r="10" fill="currentColor" className="text-white" />
                            <circle cx="18" cy="25" r="10" fill="currentColor" className="text-white" />
                            <circle cx="42" cy="25" r="10" fill="currentColor" className="text-white" />
                            <circle cx="22" cy="38" r="10" fill="currentColor" className="text-white" />
                            <circle cx="38" cy="38" r="10" fill="currentColor" className="text-white" />
                          </svg>
                        </div>
                      )}
                      {item.category === 'Minimalist' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-[1px] bg-foreground/10" />
                        </div>
                      )}

                      {/* Title overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <h3 className="font-serif text-white font-semibold text-sm mb-1">
                          {item.title}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="w-fit text-[10px] bg-white/20 text-white border-white/30 backdrop-blur-sm"
                        >
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <Dialog open={lightboxIndex !== null} onOpenChange={(open) => !open && closeLightbox()}>
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden bg-card border-border/50">
          {currentItem && (
            <>
              <div
                className={`relative aspect-[4/3] ${getCategoryGradient(currentItem.category)} overflow-hidden`}
              >
                <div className={`absolute inset-0 ${getCategoryOverlay(currentItem.category)}`} />
                
                {/* Decorative elements inside lightbox */}
                {currentItem.category === 'Chrome & Metallic' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-white/30 blur-md" />
                  </div>
                )}

                {/* Navigation arrows */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => { e.stopPropagation(); goPrev() }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-navy/30 hover:bg-navy/50 text-white rounded-full h-9 w-9 backdrop-blur-sm"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => { e.stopPropagation(); goNext() }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-navy/30 hover:bg-navy/50 text-white rounded-full h-9 w-9 backdrop-blur-sm"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <DialogTitle className="font-serif text-xl font-semibold text-navy dark:text-blush">
                    {currentItem.title}
                  </DialogTitle>
                  <Badge variant="secondary" className="text-xs">
                    {currentItem.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {currentItem.description}
                </p>
                {lightboxIndex !== null && (
                  <p className="text-xs text-muted-foreground/50 mt-3">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </p>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
