import { Shield, Users, Target, CheckCircle, Award, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useLanguage } from '../utils/LanguageContext';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-80 flex items-center justify-center bg-[#3B82F6]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#2563EB]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-4">{t.about.title}</h1>
          <p className="text-white/90 max-w-2xl mx-auto">
            {t.about.subtitle}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <div className="h-12 w-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-[#3B82F6]" />
              </div>
              <h2 className="text-gray-900 mb-4">{t.about.ourMission}</h2>
              <p className="text-gray-600">
                {t.about.missionText}
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm">
              <div className="h-12 w-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-[#F59E0B]" />
              </div>
              <h2 className="text-gray-900 mb-4">{t.about.ourVision}</h2>
              <p className="text-gray-600">
                {t.about.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">{t.about.coreValues}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t.about.coreValuesDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-[#3B82F6]" />
              </div>
              <h3 className="text-gray-900 mb-2">{t.about.trustTransparency}</h3>
              <p className="text-gray-600">
                {t.about.trustTransparencyDesc}
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-[#F59E0B]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-[#F59E0B]" />
              </div>
              <h3 className="text-gray-900 mb-2">{t.about.excellence}</h3>
              <p className="text-gray-600">
                {t.about.excellenceDesc}
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-[#3B82F6]" />
              </div>
              <h3 className="text-gray-900 mb-2">{t.about.communityFirst}</h3>
              <p className="text-gray-600">
                {t.about.communityFirstDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">{t.about.whatWeOffer}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <CheckCircle className="h-8 w-8 text-[#3B82F6] mb-4" />
              <h3 className="text-gray-900 mb-2">{t.about.verifiedListings}</h3>
              <p className="text-gray-600">
                {t.about.verifiedListingsDesc}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <CheckCircle className="h-8 w-8 text-[#3B82F6] mb-4" />
              <h3 className="text-gray-900 mb-2">{t.about.certifiedAgents}</h3>
              <p className="text-gray-600">
                {t.about.certifiedAgentsDesc}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <CheckCircle className="h-8 w-8 text-[#3B82F6] mb-4" />
              <h3 className="text-gray-900 mb-2">{t.about.legalSupport}</h3>
              <p className="text-gray-600">
                {t.about.legalSupportDesc}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <CheckCircle className="h-8 w-8 text-[#3B82F6] mb-4" />
              <h3 className="text-gray-900 mb-2">{t.about.nationwideCoverage}</h3>
              <p className="text-gray-600">
                {t.about.nationwideCoverageDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-[#3B82F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-white mb-2">1000+</div>
              <p className="text-white/90">{t.about.propertiesListed}</p>
            </div>
            <div>
              <div className="text-white mb-2">500+</div>
              <p className="text-white/90">{t.about.happyClients}</p>
            </div>
            <div>
              <div className="text-white mb-2">150+</div>
              <p className="text-white/90">{t.about.verifiedAgents}</p>
            </div>
            <div>
              <div className="text-white mb-2">10</div>
              <p className="text-white/90">{t.about.regionsCovered}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-gray-900 mb-4">{t.about.readyToStart}</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            {t.about.readyToStartDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('properties')}
              className="bg-[#3B82F6] hover:bg-[#2563EB]"
            >
              {t.home.browseProperties}
            </Button>
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white"
            >
              {t.home.contactUs}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
