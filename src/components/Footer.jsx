import React from 'react'
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ]

  const quickLinks = [
    { href: '#news', label: 'Novinky' },
    { href: '#players', label: 'Hráči' },
    { href: '#events', label: 'Termíny' },
    { href: '#fanfeed', label: 'Fan Feed' },
    { href: '#sponsors', label: 'Partneři' },
    { href: '#join', label: 'Přidat se' },
  ]

  return (
    <footer className="bg-surface border-t border-gray-800">
      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Club Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-bg font-bold text-lg">NH</span>
              </div>
              <div>
                <h3 className="font-bold text-textPrimary">Nohejbal Hub Opava</h3>
                <p className="text-sm text-textSecondary">Your Digital Clubhouse</p>
              </div>
            </div>
            <p className="text-textSecondary text-sm leading-relaxed">
              Váš digitální klubový dům pro všechny novinky, informace o hráčích, 
              termíny zápasů a komunikaci s fanoušky.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-textPrimary mb-4">Rychlé odkazy</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-textSecondary hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-textPrimary mb-4">Kontakt</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin size={16} className="text-accent" />
                <span className="text-textSecondary">Sportovní hala Opava<br />Těšínská 1, Opava</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail size={16} className="text-accent" />
                <a href="mailto:info@nohejbalopava.cz" className="text-textSecondary hover:text-accent transition-colors">
                  info@nohejbalopava.cz
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone size={16} className="text-accent" />
                <a href="tel:+420123456789" className="text-textSecondary hover:text-accent transition-colors">
                  +420 123 456 789
                </a>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold text-textPrimary mb-4">Sledujte nás</h4>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-700 hover:bg-accent rounded-lg flex items-center justify-center transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon size={20} className="text-textSecondary group-hover:text-bg transition-colors" />
                </a>
              ))}
            </div>
            <p className="text-textSecondary text-xs mt-4">
              Sledujte naše sociální sítě pro nejnovější fotky, videa a aktualizace z klubu.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-textSecondary">
          <p>© {currentYear} Nohejbal Klub Opava. Všechna práva vyhrazena.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">Podmínky používání</a>
            <a href="#" className="hover:text-accent transition-colors">Ochrana soukromí</a>
            <a href="#" className="hover:text-accent transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer