'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

type Category = 'Tous' | 'Enseignes' | 'Véhicules' | 'Impression' | 'Décoration'

interface GalleryItem {
  src: string
  alt: string
  category: Exclude<Category, 'Tous'>
  aspect: 'landscape' | 'portrait' | 'square'
}

// TODO: remplacer toutes les images par des photos réelles client
const ITEMS: GalleryItem[] = [
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
    alt: 'Enseigne néon lumineuse nocturne — illustration',
    category: 'Enseignes',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=900&q=80',
    alt: 'Éclairage signalétique coloré — illustration',
    category: 'Enseignes',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=900&q=80',
    alt: 'Lettres en relief lumineuses — illustration',
    category: 'Enseignes',
    aspect: 'square',
  },
  {
    src: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=900&q=80',
    alt: 'Marquage véhicule utilitaire — illustration',
    category: 'Véhicules',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=900&q=80',
    alt: 'Flotte véhicules avec covering — illustration',
    category: 'Véhicules',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    alt: 'Kakemonos salon professionnel — illustration',
    category: 'Impression',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?auto=format&fit=crop&w=900&q=80',
    alt: 'Impression grand format — illustration',
    category: 'Impression',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80',
    alt: 'Atelier impression numérique — illustration',
    category: 'Impression',
    aspect: 'square',
  },
  {
    src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
    alt: 'Vitrine commerce habillée — illustration',
    category: 'Décoration',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=80',
    alt: 'Décoration intérieure point de vente — illustration',
    category: 'Décoration',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=80',
    alt: 'Stand exposition professionnel — illustration',
    category: 'Impression',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=80',
    alt: 'Signalétique extérieure panneau — illustration',
    category: 'Enseignes',
    aspect: 'landscape',
  },
]

const ASPECT_CLASSES = {
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
}

const FILTERS: Category[] = ['Tous', 'Enseignes', 'Véhicules', 'Impression', 'Décoration']

export default function Gallery() {
  const [filter, setFilter] = useState<Category>('Tous')
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)

  const visible = filter === 'Tous' ? ITEMS : ITEMS.filter((i) => i.category === filter)

  return (
    <section id="galerie" className="bg-anthracite py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-rose-vif font-inter font-semibold text-xs tracking-[0.35em] uppercase mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-rose-vif" />
            Nos réalisations
            <span className="inline-block w-8 h-px bg-rose-vif" />
          </p>
          <h2 className="font-barlow font-black text-4xl md:text-6xl lg:text-7xl uppercase text-white mb-4 leading-none">
            Galerie
          </h2>
          <p className="font-inter text-blanc-casse/50 max-w-md mx-auto text-sm">
            Chaque projet est unique, conçu sur mesure pour l&apos;identité et les besoins de nos clients.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 text-xs font-inter font-semibold tracking-[0.15em] uppercase rounded-sm transition-all duration-200 ${
                filter === cat
                  ? 'bg-rose-vif text-white shadow-[0_0_20px_rgba(232,25,125,0.3)]'
                  : 'border border-blanc-casse/15 text-blanc-casse/50 hover:border-rose-vif/50 hover:text-rose-vif'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid via CSS columns */}
        <div className="columns-2 md:columns-3 gap-3 md:gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                onClick={() => setLightbox(item)}
                className={`break-inside-avoid mb-3 md:mb-4 relative overflow-hidden rounded-sm cursor-zoom-in group ${ASPECT_CLASSES[item.aspect]}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-block border border-blanc-casse/30 text-blanc-casse text-[10px] font-inter font-semibold tracking-wider uppercase px-2 py-0.5 rounded-sm backdrop-blur-sm bg-anthracite/30">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom nudge */}
        <p className="text-center text-blanc-casse/30 font-inter text-xs mt-10">
          Photos illustratives — réalisations client sur demande
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-anthracite/96 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden rounded-sm">
                <Image
                  src={lightbox.src.replace('w=900', 'w=1400')}
                  alt={lightbox.alt}
                  width={1400}
                  height={900}
                  className="w-full h-auto max-h-[82vh] object-contain"
                />
              </div>
              <div className="flex items-center justify-between mt-3 px-1">
                <p className="font-inter text-xs text-blanc-casse/40">{lightbox.alt}</p>
                <button
                  onClick={() => setLightbox(null)}
                  className="text-blanc-casse/50 hover:text-rose-vif font-inter text-xs tracking-wider uppercase transition-colors"
                >
                  Fermer ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
