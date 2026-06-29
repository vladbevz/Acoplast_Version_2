'use client'

import { motion } from 'framer-motion'

interface ServiceCardProps {
  icon: string
  title: string
  description: string
  index: number
}

export default function ServiceCard({ icon, title, description, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group relative bg-white border border-gray-100 hover:border-rose-vif/40 p-6 rounded-sm overflow-hidden cursor-default transition-colors duration-300 shadow-sm hover:shadow-md"
    >
      {/* Top color bar on hover */}
      <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-rose-vif to-vert-olive opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Subtle background tint on hover */}
      <span className="absolute inset-0 bg-rose-vif opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300" />

      <div className="relative">
        <div className="text-3xl mb-3 select-none">{icon}</div>
        <h3 className="font-barlow font-bold text-base uppercase tracking-wider text-anthracite group-hover:text-rose-vif transition-colors duration-300 mb-2 leading-tight">
          {title}
        </h3>
        <p className="font-inter text-sm text-gray-500 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}
