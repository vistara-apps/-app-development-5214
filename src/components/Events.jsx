import React from 'react'
import { Calendar, MapPin, Clock, Users } from 'lucide-react'

const Events = () => {
  const events = [
    {
      id: 1,
      title: 'Domácí zápas vs. TJ Karviná',
      dateTime: '2024-01-20T15:00:00',
      location: 'Sportovní hala Opava',
      description: 'Důležitý zápas v krajském přeboru proti silnému soupeři z Karviné.',
      type: 'match',
      participants: 'První tým'
    },
    {
      id: 2,
      title: 'Trénink pro začátečníky',
      dateTime: '2024-01-22T18:00:00',
      location: 'Sportovní hala Opava',
      description: 'Speciální trénink zaměřený na nové členy a základní techniky.',
      type: 'training',
      participants: 'Všichni začátečníci'
    },
    {
      id: 3,
      title: 'Přípravný turnaj',
      dateTime: '2024-01-25T09:00:00',
      location: 'Víceúčelové hřiště',
      description: 'Přípravný turnaj před začátkem sezóny s účastí 8 týmů.',
      type: 'tournament',
      participants: 'Všechny týmy'
    },
    {
      id: 4,
      title: 'Venkovní zápas - SK Ostrava',
      dateTime: '2024-01-28T14:30:00',
      location: 'Ostrava - Jih',
      description: 'Náročný venkovní zápas proti tradičnímu rivalovi.',
      type: 'match',
      participants: 'První tým'
    }
  ]

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'match': return 'bg-primary text-white'
      case 'training': return 'bg-accent text-black'
      case 'tournament': return 'bg-yellow-500 text-black'
      default: return 'bg-surface text-textPrimary'
    }
  }

  const getEventTypeLabel = (type) => {
    switch (type) {
      case 'match': return 'Zápas'
      case 'training': return 'Trénink'
      case 'tournament': return 'Turnaj'
      default: return 'Událost'
    }
  }

  return (
    <section id="events" className="py-20 bg-surface/30">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
            Termínová listina
          </h2>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Přehled nadcházejících zápasů, tréninků a dalších klubových akcí
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event) => (
            <div key={event.id} className="card group hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getEventTypeColor(event.type)}`}>
                  {getEventTypeLabel(event.type)}
                </span>
                <div className="text-right text-sm text-textSecondary">
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>{new Date(event.dateTime).toLocaleDateString('cs-CZ')}</span>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-textPrimary mb-3 group-hover:text-accent transition-colors">
                {event.title}
              </h3>

              <p className="text-textSecondary mb-4 leading-relaxed">
                {event.description}
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-textSecondary">
                  <Clock size={16} className="text-accent" />
                  <span>{new Date(event.dateTime).toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-textSecondary">
                  <MapPin size={16} className="text-accent" />
                  <span>{event.location}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-textSecondary">
                  <Users size={16} className="text-accent" />
                  <span>{event.participants}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-700">
                <button className="text-accent hover:text-green-400 transition-colors font-medium">
                  Přidat do kalendáře
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary">
            Zobrazit celý kalendář
          </button>
        </div>
      </div>
    </section>
  )
}

export default Events