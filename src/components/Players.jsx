import React from 'react'
import { Trophy, Target, Calendar } from 'lucide-react'

const Players = () => {
  const players = [
    {
      id: 1,
      name: 'Jan Novák',
      position: 'Útočník',
      jerseyNumber: 10,
      bio: 'Zkušený hráč s 8 lety praxe. Specialista na útoky a finální fáze hry.',
      imageUrl: '/api/placeholder/150/150',
      stats: {
        matches: 24,
        wins: 18,
        goals: 45
      }
    },
    {
      id: 2,
      name: 'Petr Svoboda',
      position: 'Obránce',
      jerseyNumber: 5,
      bio: 'Spolehlivý obránce s výbornou technikou a přehledem o hře.',
      imageUrl: '/api/placeholder/150/150',
      stats: {
        matches: 22,
        wins: 16,
        goals: 12
      }
    },
    {
      id: 3,
      name: 'Martin Černý',
      position: 'Univerzál',
      jerseyNumber: 7,
      bio: 'Mladý talentovaný hráč, který dokáže hrát na všech pozicích.',
      imageUrl: '/api/placeholder/150/150',
      stats: {
        matches: 20,
        wins: 14,
        goals: 28
      }
    },
    {
      id: 4,
      name: 'Tomáš Dvořák',
      position: 'Útočník',
      jerseyNumber: 11,
      bio: 'Rychlý útočník se skvělou koncovkou a schopností překvapit soupeře.',
      imageUrl: '/api/placeholder/150/150',
      stats: {
        matches: 26,
        wins: 20,
        goals: 52
      }
    }
  ]

  return (
    <section id="players" className="py-20">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
            Naši hráči
          </h2>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Seznamte se s týmem talentovaných hráčů našeho klubu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {players.map((player) => (
            <div key={player.id} className="card text-center group hover:transform hover:scale-105 transition-all duration-300">
              {/* Player Image */}
              <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-textSecondary">Foto</span>
              </div>

              {/* Player Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-textPrimary">{player.name}</h3>
                  <p className="text-accent font-medium">{player.position}</p>
                  <p className="text-sm text-textSecondary">Číslo: {player.jerseyNumber}</p>
                </div>

                <p className="text-textSecondary text-sm leading-relaxed">
                  {player.bio}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-700">
                  <div className="text-center">
                    <div className="flex justify-center mb-1">
                      <Calendar size={16} className="text-accent" />
                    </div>
                    <div className="text-lg font-bold text-textPrimary">{player.stats.matches}</div>
                    <div className="text-xs text-textSecondary">Zápasy</div>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center mb-1">
                      <Trophy size={16} className="text-accent" />
                    </div>
                    <div className="text-lg font-bold text-textPrimary">{player.stats.wins}</div>
                    <div className="text-xs text-textSecondary">Výhry</div>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center mb-1">
                      <Target size={16} className="text-accent" />
                    </div>
                    <div className="text-lg font-bold text-textPrimary">{player.stats.goals}</div>
                    <div className="text-xs text-textSecondary">Body</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Players