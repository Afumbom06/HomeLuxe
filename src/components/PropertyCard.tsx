import { Bed, Bath, Maximize2, MapPin, Phone } from 'lucide-react';
import { Property, formatCurrency } from '../utils/mockData';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useLanguage } from '../utils/LanguageContext';
import { motion } from 'motion/react';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (id: string) => void;
}

export function PropertyCard({ property, onViewDetails }: PropertyCardProps) {
  const { t } = useLanguage();
  
  return (
    <motion.div 
      className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-[#3B82F6] hover:bg-[#2563EB]">
            {property.status}
          </Badge>
          {property.featured && (
            <Badge className="bg-[#F59E0B] text-white hover:bg-[#D97706]">
              {t.property.featured}
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <Badge className="bg-white text-gray-900">
            {property.type}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Price */}
        <div className="mb-2">
          <span className="text-[#3B82F6]">
            {formatCurrency(property.price)}
            {property.status === 'For Rent' && <span className="text-gray-600">{t.property.perMonth}</span>}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-gray-600 mb-3">
          <MapPin className="h-4 w-4 text-[#3B82F6]" />
          <span className="truncate">{property.location.city}, {property.location.region}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 text-gray-600 pb-3 border-b border-gray-200">
          {property.bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms}</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Maximize2 className="h-4 w-4" />
            <span>{property.area}m²</span>
          </div>
        </div>

        {/* Agent & Actions */}
        <div className="flex items-center justify-between pt-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-[#3B82F6] flex items-center justify-center text-white">
              {property.agent.name.charAt(0)}
            </div>
            <div>
              <p className="text-gray-900 text-sm">{property.agent.name}</p>
            </div>
          </div>
          <Button
            onClick={() => onViewDetails(property.id)}
            variant="outline"
            size="sm"
            className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white"
          >
            {t.common.viewDetails}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
