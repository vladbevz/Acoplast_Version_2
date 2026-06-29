'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

const SERVICES = [
  'Enseignes lumineuses',
  'Signalétique sur mesure',
  'Impression numérique',
  'Décoration de véhicules',
  'Décoration de magasins',
  'Plaques professionnelles',
]

function TypewriterText() {
  const [index, setIndex] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [pausing, setPausing] = useState(false)

  useEffect(() => {
    if (pausing) return
    const current = SERVICES[index]
    const id = setTimeout(
      () => {
        if (!deleting) {
          if (charIdx < current.length) {
            setCharIdx((c) => c + 1)
          } else {
            setPausing(true)
            setTimeout(() => {
              setPausing(false)
              setDeleting(true)
            }, 2200)
          }
        } else {
          if (charIdx > 0) {
            setCharIdx((c) => c - 1)
          } else {
            setDeleting(false)
            setIndex((i) => (i + 1) % SERVICES.length)
          }
        }
      },
      deleting ? 45 : 75,
    )
    return () => clearTimeout(id)
  }, [charIdx, deleting, index, pausing])

  return (
    <span className="inline-block">
      {SERVICES[index].slice(0, charIdx)}
      <span className="inline-block w-[2px] h-[0.9em] bg-rose-vif ml-1 align-middle animate-pulse" />
    </span>
  )
}

const TRUST = ['Arles & région', 'Depuis 2006', 'Tous supports', 'Sur mesure', 'Devis gratuit 48h']

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section ref={ref} id="accueil" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-anthracite">

      {/* Background with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        {/* TODO: remplacer par photo réelle client (atelier ou enseigne lumineuse) */}
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=85"
          alt="Atelier enseignes lumineuses — illustration"
          fill
          priority
          className="object-cover opacity-25"
          sizes="100vw"
        />
      </motion.div>

      {/* Gradient layers */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-anthracite/80 via-anthracite/50 to-anthracite/90" />
      <div className="absolute bottom-0 left-0 right-0 z-[2] h-40 bg-gradient-to-t from-anthracite to-transparent" />

      {/* Decorative accent line */}
      <div className="absolute top-0 left-0 right-0 z-[3] h-1 bg-gradient-to-r from-rose-vif via-vert-olive to-rose-vif/0" />

      {/* Nav */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-5 md:px-10"
      >
        <Image
          src="/logo.jpg"
          alt="Acoplast Version 2"
          width={130}
          height={45}
          className="h-10 w-auto"
          priority
        />

        {/* SCOP badge */}
        <div className="hidden sm:flex items-center gap-2 border border-vert-olive/50 text-vert-olive text-[10px] font-inter font-semibold tracking-[0.25em] uppercase px-3 py-1.5 rounded-sm backdrop-blur-sm bg-anthracite/30">
          <span className="w-1.5 h-1.5 rounded-full bg-vert-olive animate-pulse" />
          SCOP · Coopérative depuis 2006
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 container mx-auto px-6 md:px-10 pt-32 pb-28"
        style={{ opacity: contentOpacity }}
      >
        <div className="max-w-5xl">
          {/* Pre-label */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-rose-vif font-inter font-semibold text-xs tracking-[0.35em] uppercase mb-5 flex items-center gap-3"
          >
            <span className="inline-block w-8 h-px bg-rose-vif" />
            Communication visuelle · Arles, Bouches-du-Rhône
          </motion.p>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="font-barlow font-black uppercase leading-[0.88] mb-3"
          >
            <span className="text-[clamp(4rem,12vw,9rem)] block">
              <span className="text-rose-vif">aco</span><span className="text-vert-olive">plast</span>
            </span>
            <span className="text-blanc-casse/90 text-[clamp(1.4rem,4vw,3.5rem)] tracking-[0.12em] block mt-1">
              VERSION 2
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="font-inter text-blanc-casse/55 text-base md:text-lg italic mb-6 ml-0.5"
          >
            « Votre identité visuelle, notre savoir-faire »
          </motion.p>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="font-barlow font-bold text-blanc-casse text-2xl md:text-3xl lg:text-4xl mb-12 h-11 flex items-center"
          >
            <TypewriterText />
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-rose-vif text-white font-inter font-semibold px-8 py-4 text-sm md:text-base rounded-sm transition-all duration-200 hover:bg-rose-vif/85 hover:shadow-[0_0_40px_rgba(232,25,125,0.45)] hover:scale-[1.02] active:scale-100"
            >
              Demander un devis gratuit
              <span className="text-rose-vif/60 group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="#galerie"
              className="inline-flex items-center justify-center gap-2 border border-blanc-casse/25 text-blanc-casse/80 font-inter font-semibold px-8 py-4 text-sm md:text-base rounded-sm backdrop-blur-sm transition-all duration-200 hover:border-vert-olive hover:text-vert-olive hover:bg-vert-olive/5"
            >
              Voir nos réalisations
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Trust bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="absolute bottom-0 left-0 right-0 z-20 border-t border-blanc-casse/8 bg-anthracite/70 backdrop-blur-sm"
      >
        <div className="container mx-auto px-6 py-3">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {TRUST.map((item, i) => (
              <span
                key={item}
                className="flex items-center gap-2 text-blanc-casse/50 font-inter text-[10px] tracking-[0.2em] uppercase"
              >
                {i > 0 && <span className="text-rose-vif">✦</span>}
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
