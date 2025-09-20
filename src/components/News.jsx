import React from 'react'
import { Calendar, User, ArrowRight } from 'lucide-react'

const News = () => {
  const newsItems = [
    {
      id: 1,
      title: 'Vítězství v krajském přeboru!',
      content: 'Náš tým dosáhl skvělého výsledku v krajském přeboru. Gratulujeme všem hráčům za výborný výkon...',
      imageUrl: '/api/placeholder/400/250',
      publishDate: '2024-01-15',
      author: 'Trenér Novák'
    },
    {
      id: 2,
      title: 'Nový tréninkovými plán na sezónu 2024',
      content: 'Připravili jsme nový tréninkomý plán, který bude zaměřen na techniku a fyzickou kondici...',
      imageUrl: '/api/placeholder/400/250',
      publishDate: '2024-01-10',
      author: 'Klub Management'
    },
    {
      id: 3,
      title: 'Přípravný turnaj - pozvánka',
      content: 'Zveme všechny členy na přípravný turnaj, který se bude konat příští víkend na našem hřišti...',
      imageUrl: '/api/placeholder/400/250',
      publishDate: '2024-01-08',
      author: 'Organizační tým'
    }
  ]

  return (
    <section id="news" className="py-20 bg-surface/30">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
            Klubové novinky
          </h2>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Sledujte nejnovější události, výsledky zápasů a důležité informace z našeho klubu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <article key={item.id} className="card group hover:transform hover:scale-105 transition-all duration-300">
              {/* Image placeholder */}
              <div className="w-full h-48 bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-textSecondary">Foto článku</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-textPrimary group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-textSecondary line-clamp-3">
                  {item.content}
                </p>

                <div className="flex items-center justify-between text-sm text-textSecondary">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{new Date(item.publishDate).toLocaleDateString('cs-CZ')}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User size={16} />
                      <span>{item.author}</span>
                    </div>
                  </div>
                </div>

                <button className="flex items-center space-x-2 text-accent hover:text-green-400 transition-colors">
                  <span>Číst více</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary">
            Zobrazit všechny novinky
          </button>
        </div>
      </div>
    </section>
  )
}

export default News