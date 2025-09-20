import React from 'react'
import { Play, Users, Calendar, Trophy } from 'lucide-react'

const Hero = () => {
  const stats = [
    { icon: Users, label: 'Aktivní hráči', value: '45+' },
    { icon: Calendar, label: 'Turnajů ročně', value: '12' },
    { icon: Trophy, label: 'Výher v sezóně', value: '8' },
  ]

  return (
    <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-bg to-accent/10"></div>
      
      <div className="relative max-w-screen-xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-textPrimary">Nohejbal Klub</span>
                <br />
                <span className="text-accent">Opava</span>
              </h1>
              <p className="text-xl text-textSecondary leading-relaxed max-w-lg">
                Váš digitální klubový dům. Sledujte novinky, poznávejte hráče a buďte součástí naší komunity.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex items-center justify-center space-x-2">
                <Play size={20} />
                <span>Sleduj zápasy</span>
              </button>
              <button className="btn-secondary">
                Přidat se k nám
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="flex justify-center">
                    <stat.icon size={24} className="text-accent" />
                  </div>
                  <div className="text-2xl font-bold text-textPrimary">{stat.value}</div>
                  <div className="text-sm text-textSecondary">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="w-full h-96 bg-surface rounded-xl shadow-card flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                  <Play size={32} className="text-accent" />
                </div>
                <p className="text-textSecondary">Video z posledního zápasu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero