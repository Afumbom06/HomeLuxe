import { MapPin, ArrowRight } from 'lucide-react';
import { cameroonRegions, popularCities, mockProperties } from '../utils/mockData';
import { Button } from '../components/ui/button';
import { useLanguage } from '../utils/LanguageContext';

interface RegionsPageProps {
  onNavigate: (page: string) => void;
}

export function RegionsPage({ onNavigate }: RegionsPageProps) {
  const { t } = useLanguage();
  
  const getPropertiesCountByRegion = (region: string) => {
    return mockProperties.filter(p => p.location.region === region).length;
  };

  const getPropertiesCountByCity = (city: string) => {
    return mockProperties.filter(p => p.location.city === city).length;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4">{t.regions.title}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t.regions.subtitle}
          </p>
        </div>

        {/* Popular Cities */}
        <div className="mb-12">
          <h2 className="text-gray-900 mb-6">{t.regions.popularCities}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCities.map((city) => (
              <div
                key={city.name}
                className="bg-white rounded-lg p-6 border border-gray-200 hover:border-[#3B82F6] hover:shadow-lg transition-all cursor-pointer"
                onClick={() => onNavigate('properties')}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-[#3B82F6]" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </div>
                <h3 className="text-gray-900 mb-1">{city.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{city.region} {t.regions.region}</p>
                <p className="text-[#3B82F6]">
                  {getPropertiesCountByCity(city.name)} properties
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* All Regions */}
        <div>
          <h2 className="text-gray-900 mb-6">{t.regions.allRegions}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {cameroonRegions.map((region) => (
              <button
                key={region}
                onClick={() => onNavigate('properties')}
                className="bg-white rounded-lg p-4 border border-gray-200 hover:border-[#3B82F6] hover:shadow-md transition-all text-left"
              >
                <h3 className="text-gray-900 mb-2">{region}</h3>
                <p className="text-gray-600 text-sm">
                  {getPropertiesCountByRegion(region)} {t.regions.listings}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-[#3B82F6] rounded-lg p-8 text-center">
          <h2 className="text-white mb-4">{t.regions.cantFind}</h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            {t.regions.cantFindDesc}
          </p>
          <Button
            onClick={() => onNavigate('contact')}
            className="bg-white text-[#3B82F6] hover:bg-gray-100"
          >
            {t.home.contactUs}
          </Button>
        </div>
      </div>
    </div>
  );
}
