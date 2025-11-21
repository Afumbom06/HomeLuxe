import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { mockProperties, cameroonRegions } from '../utils/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Button } from '../components/ui/button';
import { useLanguage } from '../utils/LanguageContext';
import { motion } from 'motion/react';

interface PropertiesPageProps {
  onNavigate: (page: string, propertyId?: string) => void;
}

export function PropertiesPage({ onNavigate }: PropertiesPageProps) {
  const { t } = useLanguage();
  const [filteredProperties, setFilteredProperties] = useState(mockProperties);
  const [filters, setFilters] = useState({
    region: 'all',
    type: 'all',
    status: 'all',
    priceRange: 'all',
    sortBy: 'newest',
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (currentFilters: typeof filters) => {
    let result = [...mockProperties];

    // Filter by region
    if (currentFilters.region !== 'all') {
      result = result.filter(p => p.location.region === currentFilters.region);
    }

    // Filter by type
    if (currentFilters.type !== 'all') {
      result = result.filter(p => p.type === currentFilters.type);
    }

    // Filter by status
    if (currentFilters.status !== 'all') {
      result = result.filter(p => p.status === currentFilters.status);
    }

    // Filter by price range
    if (currentFilters.priceRange !== 'all') {
      if (currentFilters.priceRange === '200000000+') {
        result = result.filter(p => p.price >= 200000000);
      } else {
        const [min, max] = currentFilters.priceRange.split('-').map(Number);
        result = result.filter(p => p.price >= min && p.price <= max);
      }
    }

    // Sort
    if (currentFilters.sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (currentFilters.sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProperties(result);
  };

  const handleViewDetails = (id: string) => {
    onNavigate('property-details', id);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">{t.properties.title}</h1>
          <p className="text-gray-600">
            {filteredProperties.length} {t.properties.available}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="h-5 w-5 text-[#3B82F6]" />
            <h3 className="text-gray-900">{t.properties.filters}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Region Filter */}
            <Select
              value={filters.region}
              onValueChange={(value) => handleFilterChange('region', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={t.search.region} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.search.allRegions}</SelectItem>
                {cameroonRegions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Type Filter */}
            <Select
              value={filters.type}
              onValueChange={(value) => handleFilterChange('type', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={t.search.propertyType} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.search.allTypes}</SelectItem>
                <SelectItem value="House">{t.search.house}</SelectItem>
                <SelectItem value="Land">{t.search.land}</SelectItem>
                <SelectItem value="Apartment">{t.search.apartment}</SelectItem>
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select
              value={filters.status}
              onValueChange={(value) => handleFilterChange('status', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={t.search.status} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.search.allStatus}</SelectItem>
                <SelectItem value="For Sale">{t.search.forSale}</SelectItem>
                <SelectItem value="For Rent">{t.search.forRent}</SelectItem>
              </SelectContent>
            </Select>

            {/* Price Range Filter */}
            <Select
              value={filters.priceRange}
              onValueChange={(value) => handleFilterChange('priceRange', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={t.search.priceRange} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.search.allPrices}</SelectItem>
                <SelectItem value="0-50000000">₣0 - ₣50M</SelectItem>
                <SelectItem value="50000000-100000000">₣50M - ₣100M</SelectItem>
                <SelectItem value="100000000-200000000">₣100M - ₣200M</SelectItem>
                <SelectItem value="200000000+">₣200M+</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort By */}
            <Select
              value={filters.sortBy}
              onValueChange={(value) => handleFilterChange('sortBy', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={t.search.sortBy} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">{t.search.newest}</SelectItem>
                <SelectItem value="price-low">{t.search.priceLow}</SelectItem>
                <SelectItem value="price-high">{t.search.priceHigh}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Clear Filters */}
          {(filters.region !== 'all' || filters.type !== 'all' || filters.status !== 'all' || filters.priceRange !== 'all') && (
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const resetFilters = {
                    region: 'all',
                    type: 'all',
                    status: 'all',
                    priceRange: 'all',
                    sortBy: 'newest',
                  };
                  setFilters(resetFilters);
                  applyFilters(resetFilters);
                }}
              >
                {t.search.clearFilters}
              </Button>
            </div>
          )}
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <PropertyCard
                  property={property}
                  onViewDetails={handleViewDetails}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">{t.properties.noProperties}</p>
            <Button
              onClick={() => {
                const resetFilters = {
                  region: 'all',
                  type: 'all',
                  status: 'all',
                  priceRange: 'all',
                  sortBy: 'newest',
                };
                setFilters(resetFilters);
                applyFilters(resetFilters);
              }}
              className="bg-[#3B82F6] hover:bg-[#2563EB]"
            >
              {t.search.clearFilters}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
