import React, { useState } from 'react'
import { User, Mail, Phone, MessageSquare, CheckCircle, Users, Calendar, Trophy } from 'lucide-react'

const Join = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        experience: '',
        message: ''
      })
    }, 3000)
  }

  const benefits = [
    {
      icon: Users,
      title: 'Skvělá komunita',
      description: 'Staň se součástí přátelského týmu nadšenců pro nohejbal'
    },
    {
      icon: Calendar,
      title: 'Pravidelné tréninky',
      description: 'Tréninky 3x týdně pod vedením zkušených trenérů'
    },
    {
      icon: Trophy,
      title: 'Turnaje a soutěže',
      description: 'Účast v krajských soutěžích a přátelských turnajích'
    }
  ]

  if (isSubmitted) {
    return (
      <section id="join" className="py-20">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="max-w-md mx-auto text-center animate-fade-in">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-bg" />
            </div>
            <h3 className="text-2xl font-bold text-textPrimary mb-4">
              Děkujeme za zájem!
            </h3>
            <p className="text-textSecondary">
              Vaše žádost byla odeslána. Ozveme se vám do 24 hodin s dalšími informacemi.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="join" className="py-20">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-textPrimary mb-4">
            Přidej se k nám!
          </h2>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Hledáš sport, který tě bude bavit? Nohejbal je ideální kombinace zábavy, kondice a týmového ducha.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Benefits */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-textPrimary mb-6">
              Proč si vybrat náš klub?
            </h3>
            
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <benefit.icon size={24} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-textPrimary mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-textSecondary">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="bg-surface rounded-lg p-6 space-y-4">
              <h4 className="text-lg font-semibold text-textPrimary">
                Praktické informace
              </h4>
              <div className="space-y-2 text-sm text-textSecondary">
                <p><strong className="text-accent">Tréninky:</strong> Pondělí, Středa, Pátek 18:00-20:00</p>
                <p><strong className="text-accent">Místo:</strong> Sportovní hala Opava, Těšínská 1</p>
                <p><strong className="text-accent">Věk:</strong> Přijímáme hráče od 15 let</p>
                <p><strong className="text-accent">Zkušenosti:</strong> Vhodné pro začátečníky i pokročilé</p>
              </div>
            </div>
          </div>

          {/* Join Form */}
          <div className="card">
            <h3 className="text-xl font-bold text-textPrimary mb-6">
              Kontaktní formulář
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-textPrimary mb-2">
                  Jméno a příjmení *
                </label>
                <div className="relative">
                  <User size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input pl-10 w-full"
                    placeholder="Jan Novák"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-textPrimary mb-2">
                  E-mail *
                </label>
                <div className="relative">
                  <Mail size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input pl-10 w-full"
                    placeholder="jan@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-textPrimary mb-2">
                  Telefon
                </label>
                <div className="relative">
                  <Phone size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input pl-10 w-full"
                    placeholder="+420 123 456 789"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-textPrimary mb-2">
                  Zkušenosti s nohejbalem
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="input w-full"
                >
                  <option value="">Vyberte úroveň</option>
                  <option value="beginner">Úplný začátečník</option>
                  <option value="intermediate">Mírně pokročilý</option>
                  <option value="advanced">Pokročilý hráč</option>
                  <option value="experienced">Zkušený hráč</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-textPrimary mb-2">
                  Zpráva
                </label>
                <div className="relative">
                  <MessageSquare size={20} className="absolute left-3 top-3 text-textSecondary" />
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="input pl-10 w-full resize-none"
                    placeholder="Napište nám něco o sobě nebo se zeptejte na cokoliv..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
              >
                Odeslat žádost
              </button>
            </form>

            <p className="text-xs text-textSecondary mt-4 text-center">
              * Povinné údaje. Vaše data nebudeme nikde zveřejňovat ani předávat třetím stranám.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Join