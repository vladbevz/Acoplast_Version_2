'use client'

import { useState, useId } from 'react'
import { motion } from 'framer-motion'

const PRESTATIONS = [
  'Enseignes murales & lumineuses',
  'Enseignes drapeaux & totems',
  'Enseignes adhésives & vitrines',
  'Signalétique intérieure',
  'Signalétique extérieure',
  'Plaques professionnelles',
  'Impression petit & grand format',
  'Flyers & cartes de visite',
  'Tampons & encreurs',
  'Marquage de véhicules',
  'Décoration de magasins',
  'Gravure & plastification',
  'Autre / Non défini',
]

const inputCls =
  'w-full border border-gray-200 bg-white px-4 py-3 text-sm font-inter text-anthracite placeholder-gray-400 rounded-sm focus:outline-none focus:border-rose-vif/60 focus:ring-1 focus:ring-rose-vif/20 transition-all duration-150'

const labelCls = 'block font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-1.5'

export default function ContactForm() {
  const formId = useId()
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    // TODO: connecter à Formspree / API Route / Netlify Forms
    await new Promise((r) => setTimeout(r, 900))
    setBusy(false)
    setSent(true)
  }

  return (
    <section id="contact" className="bg-blanc-casse py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-rose-vif font-inter font-semibold text-xs tracking-[0.35em] uppercase mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-rose-vif" />
            Parlons de votre projet
            <span className="inline-block w-8 h-px bg-rose-vif" />
          </p>
          <h2 className="font-barlow font-black text-4xl md:text-6xl lg:text-7xl uppercase text-anthracite mb-4 leading-none">
            Demandez votre <span className="text-rose-vif">devis</span>
          </h2>
          <p className="font-inter text-gray-500 max-w-md mx-auto text-sm">
            Vous avez un projet ? <strong className="font-semibold text-anthracite">Devis gratuit sous 48h</strong> — sans engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl mx-auto">

          {/* ── Form (3/5) ── */}
          <div className="lg:col-span-3">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-16 bg-white border border-vert-olive/20 rounded-sm"
              >
                <div className="text-6xl mb-5">✅</div>
                <h3 className="font-barlow font-bold text-2xl text-anthracite mb-2 uppercase">
                  Message envoyé !
                </h3>
                <p className="font-inter text-gray-500 text-sm max-w-xs">
                  Merci pour votre demande. Nous vous recontacterons dans les 48h avec votre devis personnalisé.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 md:p-8 rounded-sm border border-gray-100 shadow-sm">
                {/* Row 1: Nom + Société */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${formId}-nom`} className={labelCls}>Nom *</label>
                    <input id={`${formId}-nom`} type="text" required placeholder="Votre nom" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor={`${formId}-societe`} className={labelCls}>Société</label>
                    <input id={`${formId}-societe`} type="text" placeholder="Nom de votre entreprise" className={inputCls} />
                  </div>
                </div>

                {/* Row 2: Email + Téléphone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${formId}-email`} className={labelCls}>Email *</label>
                    <input id={`${formId}-email`} type="email" required placeholder="votre@email.fr" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor={`${formId}-tel`} className={labelCls}>Téléphone</label>
                    <input id={`${formId}-tel`} type="tel" placeholder="06 XX XX XX XX" className={inputCls} />
                  </div>
                </div>

                {/* Prestation */}
                <div>
                  <label htmlFor={`${formId}-presta`} className={labelCls}>Type de prestation *</label>
                  <select id={`${formId}-presta`} required className={inputCls + ' appearance-none cursor-pointer'}>
                    <option value="">Sélectionnez une prestation...</option>
                    {PRESTATIONS.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor={`${formId}-msg`} className={labelCls}>Message *</label>
                  <textarea
                    id={`${formId}-msg`}
                    required
                    rows={5}
                    placeholder="Décrivez votre projet : dimensions souhaitées, support, calendrier, quantité..."
                    className={inputCls + ' resize-none'}
                  />
                </div>

                {/* File upload */}
                <div>
                  <label htmlFor={`${formId}-file`} className={labelCls}>Fichier joint (logo, visuel)</label>
                  <input
                    id={`${formId}-file`}
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf,.ai,.eps,.svg,.zip"
                    className="w-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-inter text-gray-500 rounded-sm focus:outline-none focus:border-rose-vif/60 transition-all cursor-pointer file:mr-4 file:py-1 file:px-3 file:border-0 file:bg-rose-vif/10 file:text-rose-vif file:text-xs file:font-semibold file:rounded-sm"
                  />
                  <p className="font-inter text-[10px] text-gray-400 mt-1">JPG, PNG, PDF, AI, EPS, SVG, ZIP — max 10 Mo</p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full bg-rose-vif text-white font-inter font-semibold py-4 px-8 rounded-sm transition-all duration-200 hover:bg-rose-vif/88 hover:shadow-[0_0_30px_rgba(232,25,125,0.35)] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {busy ? 'Envoi en cours...' : 'Envoyer ma demande de devis →'}
                </button>
              </form>
            )}
          </div>

          {/* ── Contact info (2/5) ── */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {/* Phone */}
            <a
              href="tel:+33490961738"
              className="flex items-center gap-4 p-5 bg-white border border-gray-100 hover:border-rose-vif/40 rounded-sm group transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <div className="w-11 h-11 rounded-full bg-rose-vif/8 group-hover:bg-rose-vif flex items-center justify-center transition-colors flex-shrink-0">
                <span className="text-xl group-hover:scale-110 transition-transform select-none">📞</span>
              </div>
              <div>
                <p className="font-inter text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-0.5">Téléphone</p>
                <p className="font-barlow font-bold text-lg text-anthracite group-hover:text-rose-vif transition-colors">
                  04 90 96 17 38
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:acoplastversion2@orange.fr"
              className="flex items-center gap-4 p-5 bg-white border border-gray-100 hover:border-rose-vif/40 rounded-sm group transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <div className="w-11 h-11 rounded-full bg-rose-vif/8 group-hover:bg-rose-vif flex items-center justify-center transition-colors flex-shrink-0">
                <span className="text-xl group-hover:scale-110 transition-transform select-none">✉️</span>
              </div>
              <div className="min-w-0">
                <p className="font-inter text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-0.5">Email</p>
                <p className="font-barlow font-bold text-sm text-anthracite group-hover:text-rose-vif transition-colors break-all">
                  acoplastversion2@orange.fr
                </p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-start gap-4 p-5 bg-white border border-gray-100 rounded-sm shadow-sm">
              <div className="w-11 h-11 rounded-full bg-vert-olive/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xl select-none">📍</span>
              </div>
              <div>
                <p className="font-inter text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-1">Adresse</p>
                <p className="font-inter text-sm text-anthracite leading-relaxed">
                  1 Rue Nicolas Copernic<br />
                  ZI Nord – BP 62011<br />
                  <strong>13200 Arles</strong>
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="p-5 bg-anthracite rounded-sm">
              <p className="font-inter text-[10px] uppercase tracking-[0.2em] text-blanc-casse/40 mb-2">Horaires</p>
              <p className="font-barlow font-bold text-base text-white">Lundi – Vendredi</p>
              <p className="font-inter text-sm text-blanc-casse/60">8h00 – 18h00</p>
              <p className="font-inter text-xs text-rose-vif font-semibold mt-2">★ Devis gratuit sous 48h</p>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-sm border border-gray-100 flex-1 min-h-[180px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2880.5!2d4.6278!3d43.6766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfr!2sfr!4v1720000000000!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 180 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Acoplast Version 2 — ZI Nord, Arles"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
