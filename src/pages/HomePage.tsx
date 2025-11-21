import { Home, Shield, Users, CheckCircle, TrendingUp, MapPin } from 'lucide-react';
import { SearchBar, SearchFilters } from '../components/SearchBar';
import { PropertyCard } from '../components/PropertyCard';
import { mockProperties, popularCities } from '../utils/mockData';
import { useLanguage } from '../utils/LanguageContext';
import { motion } from 'motion/react';
import heroImage from 'figma:asset/dc6cb9dd6c31a256400769abfb73cf3355385270.png';

interface HomePageProps {
  onNavigate: (page: string, propertyId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();
  const featuredProperties = mockProperties.filter(p => p.featured);

  const handleSearch = (filters: SearchFilters) => {
    // Navigate to properties page with filters
    onNavigate('properties');
  };

  const handleViewDetails = (id: string) => {
    onNavigate('property-details', id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Cameroon Property"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 to-gray-900/70" />
        </div>
        
        <motion.div 
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.home.heroTitle}
          </motion.h1>
          <motion.p 
            className="text-gray-200 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t.home.heroSubtitle}
          </motion.p>
          
          {/* Search Bar */}
          <motion.div 
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <SearchBar onSearch={handleSearch} />
          </motion.div>
        </motion.div>
      </section>

      {/* Category Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              className="p-6 border border-gray-200 rounded-lg hover:border-[#3B82F6] transition-colors cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="h-12 w-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mb-4">
                <Home className="h-6 w-6 text-[#3B82F6]" />
              </div>
              <h3 className="text-gray-900 mb-2">{t.home.categories.houses}</h3>
              <p className="text-gray-600">{t.home.categories.housesDesc}</p>
            </motion.div>

            <motion.div 
              className="p-6 border border-gray-200 rounded-lg hover:border-[#3B82F6] transition-colors cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="h-12 w-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-[#F59E0B]" />
              </div>
              <h3 className="text-gray-900 mb-2">{t.home.categories.lands}</h3>
              <p className="text-gray-600">{t.home.categories.landsDesc}</p>
            </motion.div>

            <motion.div 
              className="p-6 border border-gray-200 rounded-lg hover:border-[#3B82F6] transition-colors cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -5 }}
            >
              <div className="h-12 w-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-[#3B82F6]" />
              </div>
              <h3 className="text-gray-900 mb-2">{t.home.categories.apartments}</h3>
              <p className="text-gray-600">{t.home.categories.apartmentsDesc}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-gray-900 mb-2">{t.home.featured}</h2>
            <p className="text-gray-600">{t.home.featuredDesc}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <PropertyCard
                  property={property}
                  onViewDetails={handleViewDetails}
                />
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.button
              onClick={() => onNavigate('properties')}
              className="px-6 py-3 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t.home.viewAll}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-gray-900 mb-2">{t.home.exploreByCity}</h2>
            <p className="text-gray-600">{t.home.exploreByCityDesc}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularCities.map((city, index) => (
              <motion.button
                key={city.name}
                onClick={() => onNavigate('properties')}
                className="p-4 border border-gray-200 rounded-lg hover:border-[#3B82F6] hover:bg-[#3B82F6]/5 transition-all text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <MapPin className="h-8 w-8 text-[#3B82F6] mx-auto mb-2" />
                <h3 className="text-gray-900 mb-1">{city.name}</h3>
                <p className="text-gray-600 text-sm">{city.region}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-gray-900 mb-2">{t.home.whyChoose}</h2>
            <p className="text-gray-600">{t.home.whyChooseDesc}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <motion.div 
                className="h-16 w-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Shield className="h-8 w-8 text-[#3B82F6]" />
              </motion.div>
              <h3 className="text-gray-900 mb-2">{t.home.verifiedProperties}</h3>
              <p className="text-gray-600">{t.home.verifiedPropertiesDesc}</p>
            </motion.div>

            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div 
                className="h-16 w-16 bg-[#F59E0B]/10 rounded-full flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Users className="h-8 w-8 text-[#F59E0B]" />
              </motion.div>
              <h3 className="text-gray-900 mb-2">{t.home.trustedAgents}</h3>
              <p className="text-gray-600">{t.home.trustedAgentsDesc}</p>
            </motion.div>

            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <motion.div 
                className="h-16 w-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <CheckCircle className="h-8 w-8 text-[#3B82F6]" />
              </motion.div>
              <h3 className="text-gray-900 mb-2">{t.home.legalSupport}</h3>
              <p className="text-gray-600">{t.home.legalSupportDesc}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-[#3B82F6]">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-4">{t.home.ctaTitle}</h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            {t.home.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={() => onNavigate('properties')}
              className="px-8 py-3 bg-white text-[#3B82F6] rounded-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t.home.browseProperties}
            </motion.button>
            <motion.button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-[#3B82F6] transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t.home.contactUs}
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
