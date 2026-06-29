import ServiceCard from './ServiceCard'

const CATEGORIES = [
  {
    name: 'Enseignes',
    services: [
      {
        icon: '💡',
        title: 'Enseignes murales & lumineuses',
        description: 'Caissons lumineux, lettres relief, néons LED — toutes dimensions, toutes finitions, pose comprise.',
      },
      {
        icon: '🚩',
        title: 'Enseignes drapeaux & totems',
        description: 'Visibilité panoramique et présence forte : mâts de drapeau, totems, pylônes, tous formats.',
      },
      {
        icon: '🪟',
        title: 'Enseignes adhésives & vitrines',
        description: 'Lettrage adhésif, vitrophanie, décoration et habillage de vitrines pour capter l\'attention.',
      },
    ],
  },
  {
    name: 'Signalétique',
    services: [
      {
        icon: '🗺️',
        title: 'Signalétique intérieure',
        description: 'Plaques directionnelles, fléchage, PLV, signalétique de service et d\'ambiance en tous matériaux.',
      },
      {
        icon: '📢',
        title: 'Signalétique extérieure',
        description: 'Panneaux publicitaires, panneaux de chantier, affichage réglementaire et PVC expansé.',
      },
      {
        icon: '🏢',
        title: 'Plaques professionnelles',
        description: 'Entrée, bureau, bâtiment — aluminium brossé, plexiglas, laiton, inox : toutes matières nobles.',
      },
    ],
  },
  {
    name: 'Impression numérique',
    services: [
      {
        icon: '🖨️',
        title: 'Petit & grand format',
        description: 'Affiches, banderoles, bâches, kakemonos, X-banners — impression grand format jusqu\'à 5 m.',
      },
      {
        icon: '📄',
        title: 'Flyers & cartes de visite',
        description: 'Tirage rapide haute qualité, finitions mat/brillant, pelliculage, coins arrondis, dorure UV.',
      },
      {
        icon: '✦',
        title: 'Tampons & encreurs',
        description: 'Tampons personnalisés tous formats, auto-encreurs, encreurs séparés, formule flash.',
      },
    ],
  },
  {
    name: 'Marquage & décoration',
    services: [
      {
        icon: '🚐',
        title: 'Marquage de véhicules',
        description: 'Semi-covering, lettrage adhésif, vitrophanie — camions, utilitaires, voitures de société.',
      },
      {
        icon: '🏪',
        title: 'Décoration de magasins',
        description: 'Ambiance, identité visuelle complète du point de vente — murs, sols, vitrines, mobilier.',
      },
      {
        icon: '⚙️',
        title: 'Gravure & plastification',
        description: 'Découpe et gravure laser, plastification de documents, contrecollage, finitions sur mesure.',
      },
    ],
  },
]

export default function ServiceGrid() {
  return (
    <section id="services" className="bg-blanc-casse py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-rose-vif font-inter font-semibold text-xs tracking-[0.35em] uppercase mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-rose-vif" />
            Ce que nous faisons
            <span className="inline-block w-8 h-px bg-rose-vif" />
          </p>
          <h2 className="font-barlow font-black text-4xl md:text-6xl lg:text-7xl uppercase text-anthracite mb-4 leading-none">
            Nos <span className="text-rose-vif">Services</span>
          </h2>
          <p className="font-inter text-gray-500 max-w-lg mx-auto text-sm md:text-base">
            De la conception graphique à la pose finale, nous prenons en charge l&apos;intégralité de votre projet de communication visuelle.
          </p>
        </div>

        {/* Category groups */}
        <div className="space-y-12">
          {CATEGORIES.map((cat, catIndex) => (
            <div key={cat.name}>
              {/* Category header */}
              <div className="flex items-center gap-4 mb-5">
                <span className="font-barlow font-bold text-sm uppercase tracking-[0.2em] text-anthracite/80">
                  {cat.name}
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-rose-vif/25 via-vert-olive/15 to-transparent" />
              </div>

              {/* Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.services.map((service, i) => (
                  <ServiceCard
                    key={service.title}
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                    index={catIndex * 3 + i}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-anthracite text-blanc-casse font-inter font-semibold px-8 py-4 rounded-sm text-sm md:text-base hover:bg-anthracite/85 transition-colors duration-200"
          >
            Vous avez un projet ? Parlons-en →
          </a>
        </div>
      </div>
    </section>
  )
}
