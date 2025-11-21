import { useState } from 'react';
import { Menu, X, Phone, Home } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../utils/LanguageContext';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t.nav.home, path: 'home' },
    { name: t.nav.properties, path: 'properties' },
    { name: t.nav.regions, path: 'regions' },
    { name: t.nav.about, path: 'about' },
    { name: t.nav.contact, path: 'contact' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-[#3B82F6] p-2 rounded-lg">
              <Home className="h-6 w-6 text-white" />
            </div>
            <span className="text-gray-900">CamEstate</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => onNavigate(link.path)}
                className={`transition-colors ${
                  currentPage === link.path
                    ? 'text-[#3B82F6]'
                    : 'text-gray-600 hover:text-[#3B82F6]'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="h-4 w-4" />
              <span>+237 678 901 234</span>
            </div>
            <div className="h-6 w-px bg-gray-300" />
            <button 
              onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
              className="px-3 py-1 rounded border border-gray-300 hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
            >
              {language === 'en' ? '🇬🇧 EN' : '🇫🇷 FR'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  onNavigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === link.path
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center gap-2 text-gray-600 px-4 py-2">
                <Phone className="h-4 w-4" />
                <span>+237 678 901 234</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
