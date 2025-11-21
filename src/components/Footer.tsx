import { Home, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../utils/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#3B82F6] p-2 rounded-lg">
                <Home className="h-5 w-5 text-white" />
              </div>
              <span className="text-white">CamEstate</span>
            </div>
            <p className="text-gray-400 mb-4">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">{t.footer.propertiesForSale}</a></li>
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">{t.footer.propertiesForRent}</a></li>
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">{t.footer.lands}</a></li>
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">{t.footer.becomeAgent}</a></li>
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h3 className="text-white mb-4">{t.footer.popularRegions}</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">Littoral (Douala)</a></li>
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">Centre (Yaoundé)</a></li>
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">South West</a></li>
              <li><a href="#" className="hover:text-[#3B82F6] transition-colors">North West</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">{t.nav.contact}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                <span>Bonapriso, Douala, Cameroon</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-[#3B82F6]" />
                <span>+237 678 901 234</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-[#3B82F6]" />
                <span>info@camestate.cm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
