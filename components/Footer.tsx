import Image from 'next/image'

const SERVICES_LIST = [
  'Enseignes lumineuses',
  'Signalétique intérieure & extérieure',
  'Impression numérique grand format',
  'Marquage de véhicules',
  'Décoration de magasins',
  'Plaques professionnelles',
  'Gravure & plastification',
]

export default function Footer() {
  return (
    <footer className="bg-anthracite border-t border-blanc-casse/8">

      {/* Main */}
      <div className="container mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">

          {/* Brand column */}
          <div>
            <Image
              src="/logo.jpg"
              alt="Acoplast Version 2"
              width={150}
              height={52}
              className="h-12 w-auto mb-5"
            />
            <p className="font-inter text-sm text-blanc-casse/50 leading-relaxed mb-5">
              Spécialiste en enseignes, signalétique et communication visuelle à Arles depuis 2006.
            </p>
            <div className="inline-flex items-center gap-2 border border-vert-olive/35 text-vert-olive text-[10px] font-inter font-semibold tracking-[0.22em] uppercase px-3 py-1.5 rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-vert-olive flex-shrink-0" />
              SCOP · Entreprise coopérative
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="font-barlow font-bold text-[11px] uppercase tracking-[0.25em] text-blanc-casse/80 mb-5">
              Nos services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES_LIST.map((s) => (
                <li key={s} className="flex items-center gap-2.5 font-inter text-sm text-blanc-casse/45 hover:text-blanc-casse/70 transition-colors cursor-default">
                  <span className="text-rose-vif text-[10px] flex-shrink-0">▸</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-barlow font-bold text-[11px] uppercase tracking-[0.25em] text-blanc-casse/80 mb-5">
              Contact
            </h4>
            <div className="space-y-3 font-inter text-sm text-blanc-casse/45">
              <p className="leading-relaxed">
                1 Rue Nicolas Copernic<br />
                ZI Nord – BP 62011<br />
                13200 Arles
              </p>
              <a href="tel:+33490961738" className="flex items-center gap-2 hover:text-rose-vif transition-colors">
                <span className="text-base select-none">📞</span>
                04 90 96 17 38
              </a>
              <a href="mailto:acoplastversion2@orange.fr" className="flex items-center gap-2 hover:text-rose-vif transition-colors break-all">
                <span className="text-base select-none flex-shrink-0">✉️</span>
                acoplastversion2@orange.fr
              </a>
              <a
                href="https://www.facebook.com/acoplastversion2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-rose-vif transition-colors"
                aria-label="Page Facebook Acoplast Version 2"
              >
                <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blanc-casse/8">
        <div className="container mx-auto px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-[11px] text-blanc-casse/25">
            © {new Date().getFullYear()} Acoplast Version 2 — SCOP — Tous droits réservés
          </p>
          <div className="flex items-center gap-5">
            <button className="font-inter text-[11px] text-blanc-casse/25 hover:text-blanc-casse/50 transition-colors">
              Mentions légales
            </button>
            <button className="font-inter text-[11px] text-blanc-casse/25 hover:text-blanc-casse/50 transition-colors">
              Confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
