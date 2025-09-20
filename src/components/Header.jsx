import React, { useState } from 'react'
import { Menu, X, Home, Users, Calendar, MessageCircle, Award, UserPlus } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { href: '#home', label: 'Domů', icon: Home },
    { href: '#news', label: 'Novinky', icon: MessageCircle },
    { href: '#players', label: 'Hráči', icon: Users },
    { href: '#events', label: 'Termíny', icon: Calendar },
    { href: '#fanfeed', label: 'Fan Feed', icon: MessageCircle },
    { href: '#sponsors', label: 'Partneři', icon: Award },
    { href: '#join', label: 'Přidat se', icon: UserPlus },
  ]

  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-bg font-bold text-lg">NH</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-textPrimary">Nohejbal Hub Opava</h1>
              <p className="text-sm text-textSecondary">Your Digital Clubhouse</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center space-x-2 text-textSecondary hover:text-accent transition-colors duration-300"
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-textSecondary hover:text-accent transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-800 animate-fade-in">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 text-textSecondary hover:text-accent transition-colors duration-300 py-2"
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header