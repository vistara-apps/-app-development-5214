import React, { useState } from 'react'
import { Heart, MessageCircle, Share2, Camera, Video, Poll } from 'lucide-react'

const FanFeed = () => {
  const [activePoll, setActivePoll] = useState(null)
  const [pollVotes, setPollVotes] = useState({})

  const feedItems = [
    {
      id: 1,
      type: 'photo',
      content: 'Skvělá atmosféra na posledním tréninku! 💪',
      author: 'Nohejbal Klub Opava',
      timestamp: '2024-01-15T14:30:00',
      likes: 23,
      comments: 5,
      imageUrl: '/api/placeholder/500/300'
    },
    {
      id: 2,
      type: 'poll',
      content: 'Jaký zápas byste chtěli vidět příště?',
      author: 'Nohejbal Klub Opava',
      timestamp: '2024-01-14T10:00:00',
      likes: 15,
      comments: 8,
      poll: {
        options: [
          { id: 1, text: 'Domácí zápas vs. Karviná', votes: 12 },
          { id: 2, text: 'Venkovní zápas v Ostravě', votes: 8 },
          { id: 3, text: 'Přátelský zápas s mládeží', votes: 15 }
        ]
      }
    },
    {
      id: 3,
      type: 'video',
      content: 'Nejlepší momenty z posledního zápasu! 🏆',
      author: 'Trenér Novák',
      timestamp: '2024-01-13T16:20:00',
      likes: 45,
      comments: 12,
      videoUrl: '/api/placeholder/500/300'
    },
    {
      id: 4,
      type: 'qa',
      content: 'Q&A s kapitánem týmu - ptejte se na cokoliv!',
      author: 'Jan Novák',
      timestamp: '2024-01-12T20:00:00',
      likes: 32,
      comments: 18,
      qa: {
        question: 'Jaká je vaše strategie pro nadcházející sezónu?',
        answer: 'Zaměřujeme se na týmovou hru a zlepšení fyzické kondice všech hráčů.'
      }
    }
  ]

  const handlePollVote = (itemId, optionId) => {
    setActivePoll(itemId)
    setPollVotes(prev => ({
      ...prev,
      [`${itemId}-${optionId}`]: true
    }))
  }

  const renderFeedItem = (item) => {
    return (
      <div key={item.id} className="card animate-slide-up">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <span className="text-bg font-bold text-sm">
              {item.author.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-textPrimary">{item.author}</h4>
            <p className="text-sm text-textSecondary">
              {new Date(item.timestamp).toLocaleDateString('cs-CZ')}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="mb-4">
          <p className="text-textPrimary mb-4">{item.content}</p>

          {/* Media Content */}
          {item.type === 'photo' && (
            <div className="w-full h-64 bg-gray-700 rounded-lg flex items-center justify-center">
              <Camera size={32} className="text-textSecondary" />
            </div>
          )}

          {item.type === 'video' && (
            <div className="w-full h-64 bg-gray-700 rounded-lg flex items-center justify-center relative">
              <Video size={32} className="text-textSecondary" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 h-16 bg-accent rounded-full flex items-center justify-center hover:bg-green-400 transition-colors">
                  <span className="text-bg font-bold">▶</span>
                </button>
              </div>
            </div>
          )}

          {/* Poll */}
          {item.type === 'poll' && item.poll && (
            <div className="space-y-3">
              {item.poll.options.map((option) => {
                const isVoted = pollVotes[`${item.id}-${option.id}`]
                const totalVotes = item.poll.options.reduce((sum, opt) => sum + opt.votes, 0)
                const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0

                return (
                  <button
                    key={option.id}
                    onClick={() => handlePollVote(item.id, option.id)}
                    disabled={activePoll === item.id}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 ${
                      isVoted
                        ? 'border-accent bg-accent/20'
                        : 'border-gray-700 hover:border-accent'
                    } ${activePoll === item.id ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-textPrimary">{option.text}</span>
                      {activePoll === item.id && (
                        <span className="text-accent font-medium">{Math.round(percentage)}%</span>
                      )}
                    </div>
                    {activePoll === item.id && (
                      <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-accent h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}

          {/* Q&A */}
          {item.type === 'qa' && item.qa && (
            <div className="bg-surface/50 rounded-lg p-4 space-y-3">
              <div>
                <span className="text-accent font-medium">Otázka: </span>
                <span className="text-textPrimary">{item.qa.question}</span>
              </div>
              <div>
                <span className="text-accent font-medium">Odpověď: </span>
                <span className="text-textPrimary">{item.qa.answer}</span>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-700">
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-textSecondary hover:text-accent transition-colors">
              <Heart size={20} />
              <span>{item.likes}</span>
            </button>
            <button className="flex items-center space-x-2 text-textSecondary hover:text-accent transition-colors">
              <MessageCircle size={20} />
              <span>{item.comments}</span>
            </button>
          </div>
          <button className="text-textSecondary hover:text-accent transition-colors">
            <Share2 size={20} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <section id="fanfeed" className="py-20">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
            Fan Feed
          </h2>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Sledujte zákulisí klubu, hlasujte v anketách a komunikujte s hráči
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-8">
          {feedItems.map(renderFeedItem)}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary">
            Načíst více příspěvků
          </button>
        </div>
      </div>
    </section>
  )
}

export default FanFeed