'use client'

import { motion } from 'framer-motion'

const REASONS = [
  {
    icon: '🏆',
    stat: '20',
    unit: 'ans',
    title: "D'expérience",
    description:
      'Fondée en 2006, Acoplast Version 2 accompagne depuis 20 ans les entreprises de la région dans tous leurs projets de communication visuelle.',
    color: 'rose-vif' as const,
  },
  {
    icon: '🤝',
    stat: 'SCOP',
    unit: '',
    title: 'Coopérative ouvrière',
    description:
      "Notre statut de SCOP (Société Coopérative et Participative) garantit engagement humain, qualité de service et une vraie proximité client.",
    color: 'vert-olive' as const,
  },
  {
    icon: '🎨',
    stat: '100%',
    unit: '',
    title: 'Sur mesure',
    description:
      'De la création graphique à la pose finale, tout est réalisé en interne par notre équipe. Une vision unique, du brief à la livraison.',
    color: 'rose-vif' as const,
  },
  {
    icon: '🏨',
    stat: '+500',
    unit: '',
    title: 'Clients satisfaits',
    description:
      'Hôtels, restaurants, commerces, chantiers — dont le Merci Hôtel Spa★★★ – Le Calendal à Arles, référence haut de gamme de notre savoir-faire.',
    color: 'vert-olive' as const,
  },
]

const statColor = {
  'rose-vif': 'text-rose-vif',
  'vert-olive': 'text-vert-olive',
}

const barColor = {
  'rose-vif': 'bg-rose-vif',
  'vert-olive': 'bg-vert-olive',
}

export default function WhyUs() {
  return (
    <section id="pourquoi" className="bg-blanc-casse py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-rose-vif font-inter font-semibold text-xs tracking-[0.35em] uppercase mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-rose-vif" />
            Notre différence
            <span className="inline-block w-8 h-px bg-rose-vif" />
          </p>
          <h2 className="font-barlow font-black text-4xl md:text-6xl lg:text-7xl uppercase text-anthracite mb-4 leading-none">
            Pourquoi <span className="text-rose-vif">Acoplast ?</span>
          </h2>
          <p className="font-inter text-gray-500 max-w-md mx-auto text-sm md:text-base">
            Une coopérative ancrée dans le territoire arlésien, au service de votre visibilité depuis 2006.
          </p>
        </div>

        {/* Reason cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-anthracite text-white p-7 rounded-sm overflow-hidden group"
            >
              {/* Top bar */}
              <span className={`absolute top-0 left-0 right-0 h-[3px] ${barColor[r.color]}`} />

              {/* Subtle glow on hover */}
              <span
                className={`absolute inset-0 opacity-0 group-hover:opacity-[0.06] transition-opacity duration-400 ${barColor[r.color]}`}
              />

              <div className="relative">
                <div className="text-4xl mb-5 select-none">{r.icon}</div>

                <div className="mb-4 flex items-baseline gap-1">
                  <span className={`font-barlow font-black text-5xl leading-none ${statColor[r.color]}`}>
                    {r.stat}
                  </span>
                  {r.unit && (
                    <span className="font-barlow font-bold text-2xl text-blanc-casse/40">{r.unit}</span>
                  )}
                </div>

                <h3 className="font-barlow font-bold text-lg uppercase tracking-wide mb-3 leading-tight">
                  {r.title}
                </h3>
                <p className="font-inter text-sm text-blanc-casse/60 leading-relaxed">{r.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client reference highlight */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-10 border border-vert-olive/25 bg-vert-olive/5 p-7 md:p-9 rounded-sm flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <div className="text-5xl select-none flex-shrink-0">🏨</div>
          <div>
            <p className="font-inter text-xs text-vert-olive font-semibold uppercase tracking-[0.25em] mb-1">
              Client de référence
            </p>
            <h3 className="font-barlow font-black text-xl md:text-2xl text-anthracite mb-2">
              Merci Hôtel Spa★★★ – Le Calendal · Arles
            </h3>
            <p className="font-inter text-gray-500 text-sm leading-relaxed">
              Signalétique complète, enseignes et habillage pour l&apos;un des hôtels les plus renommés d&apos;Arles. Un projet haut de gamme qui illustre notre capacité à répondre aux exigences les plus élevées.
            </p>
          </div>
          <div className="flex-shrink-0 hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-anthracite text-blanc-casse font-inter font-semibold text-xs px-5 py-3 rounded-sm hover:bg-anthracite/80 transition-colors whitespace-nowrap"
            >
              Votre projet →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
