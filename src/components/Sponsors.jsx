import React from 'react'
import { ExternalLink, Star, Award } from 'lucide-react'

const Sponsors = () => {
  const sponsors = [
    {
      id: 1,
      name: 'SportTech Solutions',
      logoUrl: '/api/placeholder/200/100',
      description: 'Dodavatel profesionálního sportovního vybavení a technologií pro moderní nohejbal.',
      websiteUrl: 'https://sporttech.cz',
      tierLevel: 'premium',
      offer: 'Sleva 20% na veškeré vybavení pro členy klubu'
    },
    {
      id: 2,
      name: 'Opavská Restaurace U Sportu',
      logoUrl: '/api/placeholder/200/100',
      description: 'Tradiční restaurace s vynikající kuchyní a sportovní atmosférou v centru Opavy.',
      websiteUrl: 'https://usportu-opava.cz',
      tierLevel: 'premium',
      offer: 'Menu pro sportovce se slevou 15%'
    },
    {
      id: 3,
      name: 'FitLife Gym Opava',
      logoUrl: '/api/placeholder/200/100',
      description: 'Moderní fitness centrum s profesionálními trenéry a kompletním vybavením.',
      websiteUrl: 'https://fitlife-opava.cz',
      tierLevel: 'basic',
      offer: 'Zkušební týden zdarma pro členy klubu'
    },
    {
      id: 4,
      name: 'Auto Černý - Opava',
      logoUrl: '/api/placeholder/200/100',
      description: 'Autorizovaný prodejce a servis vozů s dlouholetou tradicí v regionu.',
      websiteUrl: 'https://autocerny.cz',
      tierLevel: 'basic',
      offer: 'Servis vozidel se slevou 10%'
    }
  ]

  const getTierBadge = (tier) => {
    if (tier === 'premium') {
      return (
        <div className="flex items-center space-x-1 text-yellow-400">
          <Star size={16} fill="currentColor" />
          <span className="text-sm font-medium">Premium Partner</span>
        </div>
      )
    }
    return (
      <div className="flex items-center space-x-1 text-accent">
        <Award size={16} />
        <span className="text-sm font-medium">Partner</span>
      </div>
    )
  }

  return (
    <section id="sponsors" className="py-20 bg-surface/30">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
            Naši partneři
          </h2>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Podporují náš klub a nabízejí výhodné služby pro naše členy a fanoušky
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {sponsors.map((sponsor) => (
            <div 
              key={sponsor.id} 
              className={`card group hover:transform hover:scale-105 transition-all duration-300 ${
                sponsor.tierLevel === 'premium' ? 'ring-2 ring-yellow-400/50' : ''
              }`}
            >
              {/* Tier Badge */}
              <div className="mb-4">
                {getTierBadge(sponsor.tierLevel)}
              </div>

              {/* Logo */}
              <div className="w-full h-24 bg-gray-700 rounded-lg mb-6 flex items-center justify-center">
                <span className="text-textSecondary font-medium">{sponsor.name}</span>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-textPrimary group-hover:text-accent transition-colors">
                  {sponsor.name}
                </h3>
                
                <p className="text-textSecondary leading-relaxed">
                  {sponsor.description}
                </p>

                {/* Offer */}
                {sponsor.offer && (
                  <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                    <div className="flex items-start space-x-2">
                      <Star size={16} className="text-accent mt-0.5" />
                      <div>
                        <h4 className="font-medium text-accent mb-1">Exkluzivní nabídka</h4>
                        <p className="text-textPrimary text-sm">{sponsor.offer}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Website Link */}
                <div className="pt-4 border-t border-gray-700">
                  <a
                    href={sponsor.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-accent hover:text-green-400 transition-colors"
                  >
                    <span>Navštívit web</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sponsorship CTA */}
        <div className="text-center mt-16">
          <div className="bg-surface rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-textPrimary mb-4">
              Chcete se stát naším partnerem?
            </h3>
            <p className="text-textSecondary mb-6">
              Získejte viditelnost u naší aktivní komunity sportovců a fanoušků. 
              Nabízíme různé úrovně partnerství s atraktivními benefity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Informace o partnerství
              </button>
              <button className="btn-secondary">
                Kontaktovat nás
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sponsors