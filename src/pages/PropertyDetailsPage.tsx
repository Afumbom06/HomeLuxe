import { useState } from 'react';
import { ArrowLeft, Bed, Bath, Maximize2, MapPin, Phone, Mail, Share2, Heart } from 'lucide-react';
import { mockProperties, formatCurrency } from '../utils/mockData';
import { Button } from '../components/ui/button';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Badge } from '../components/ui/badge';
import { PropertyCard } from '../components/PropertyCard';
import { useLanguage } from '../utils/LanguageContext';
import { motion } from 'motion/react';

interface PropertyDetailsPageProps {
  propertyId: string;
  onNavigate: (page: string, propertyId?: string) => void;
}

export function PropertyDetailsPage({ propertyId, onNavigate }: PropertyDetailsPageProps) {
  const { t } = useLanguage();
  const property = mockProperties.find(p => p.id === propertyId);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 mb-4">{t.property.propertyNotFound}</p>
          <Button onClick={() => onNavigate('properties')}>
            {t.property.backToProperties}
          </Button>
        </div>
      </div>
    );
  }

  // Find similar properties (same city or region)
  const similarProperties = mockProperties
    .filter(p => 
      p.id !== property.id && 
      (p.location.city === property.location.city || p.location.region === property.location.region)
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          onClick={() => onNavigate('properties')}
          className="flex items-center gap-2 text-gray-600 hover:text-[#3B82F6] mb-6 transition-colors"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="h-5 w-5" />
          {t.property.backToProperties}
        </motion.button>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <motion.div 
              className="bg-white rounded-lg overflow-hidden shadow-sm mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative h-96">
                <motion.img
                  key={selectedImage}
                  src={property.images[selectedImage]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-[#3B82F6] hover:bg-[#2563EB]">
                    {property.status}
                  </Badge>
                  {property.featured && (
                    <Badge className="bg-[#F59E0B] text-white hover:bg-[#D97706]">
                      {t.property.featured}
                    </Badge>
                  )}
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                    <Heart className="h-5 w-5 text-gray-600" />
                  </button>
                  <button className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                    <Share2 className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>
              
              {/* Image Thumbnails */}
              <div className="p-4 flex gap-2 overflow-x-auto">
                {property.images.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-[#3B82F6]' : 'border-gray-200'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img
                      src={image}
                      alt={`Property ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Property Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-gray-900 mb-2">{property.title}</h1>
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin className="h-5 w-5 text-[#3B82F6]" />
                    <span>{property.location.city}, {property.location.region}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[#3B82F6] mb-1">
                    {formatCurrency(property.price)}
                  </div>
                  {property.status === 'For Rent' && (
                    <span className="text-gray-600">{t.property.perMonth}</span>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-4 gap-4 py-4 border-y border-gray-200 mb-4">
                {property.bedrooms && (
                  <div className="text-center">
                    <Bed className="h-6 w-6 text-[#3B82F6] mx-auto mb-2" />
                    <p className="text-gray-600">{property.bedrooms} {t.property.beds}</p>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="text-center">
                    <Bath className="h-6 w-6 text-[#3B82F6] mx-auto mb-2" />
                    <p className="text-gray-600">{property.bathrooms} {t.property.baths}</p>
                  </div>
                )}
                <div className="text-center">
                  <Maximize2 className="h-6 w-6 text-[#3B82F6] mx-auto mb-2" />
                  <p className="text-gray-600">{property.area}m²</p>
                </div>
                <div className="text-center">
                  <Badge className="bg-white border-gray-300">{property.type}</Badge>
                  <p className="text-gray-600 mt-2">{t.property.type}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-gray-900 mb-3">{t.property.description}</h3>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>
            </div>

            {/* Location Map Placeholder */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-gray-900 mb-4">{t.property.location}</h3>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2 text-[#3B82F6]" />
                  <p>{property.location.city}, {property.location.region}</p>
                  <p className="text-sm mt-1">{t.property.mapComingSoon}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Agent Contact */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
              <h3 className="text-gray-900 mb-4">{t.property.contactAgent}</h3>
              
              {/* Agent Info */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
                <div className="h-16 w-16 rounded-full bg-[#3B82F6] flex items-center justify-center text-white">
                  <span className="text-xl">{property.agent.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-gray-900">{property.agent.name}</p>
                  <p className="text-gray-600 text-sm">{t.property.realEstateAgent}</p>
                </div>
              </div>

              {/* Contact Actions */}
              <div className="space-y-3">
                <WhatsAppButton
                  phoneNumber={property.agent.whatsapp}
                  message={`Hello! I'm interested in the property: ${property.title} at ${property.location.city}.`}
                  className="w-full"
                />
                
                <Button
                  variant="outline"
                  className="w-full border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white"
                  onClick={() => window.open(`tel:${property.agent.phone}`)}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  {t.property.callAgent}
                </Button>

                <Button
                  variant="outline"
                  className="w-full"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  {t.property.sendEmail}
                </Button>
              </div>

              {/* Property ID */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-gray-600 text-sm">{t.property.propertyId}: #{property.id}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <div className="mt-12">
            <h2 className="text-gray-900 mb-6">{t.property.similarProperties}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProperties.map((prop) => (
                <PropertyCard
                  key={prop.id}
                  property={prop}
                  onViewDetails={(id) => onNavigate('property-details', id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
