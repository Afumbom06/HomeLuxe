import { Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { cameroonRegions } from '../utils/mockData';
import { useLanguage } from '../utils/LanguageContext';

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
}

export interface SearchFilters {
  region: string;
  type: string;
  status: string;
  priceRange: string;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const { t } = useLanguage();
  const [filters, setFilters] = useState<SearchFilters>({
    region: '',
    type: '',
    status: '',
    priceRange: '',
  });

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Region */}
        <Select
          value={filters.region}
          onValueChange={(value) => setFilters({ ...filters, region: value })}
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

        {/* Property Type */}
        <Select
          value={filters.type}
          onValueChange={(value) => setFilters({ ...filters, type: value })}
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

        {/* Status */}
        <Select
          value={filters.status}
          onValueChange={(value) => setFilters({ ...filters, status: value })}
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

        {/* Price Range */}
        <Select
          value={filters.priceRange}
          onValueChange={(value) => setFilters({ ...filters, priceRange: value })}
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

        {/* Search Button */}
        <Button 
          onClick={handleSearch}
          className="bg-[#3B82F6] hover:bg-[#2563EB] text-white"
        >
          <Search className="h-4 w-4 mr-2" />
          {t.search.search}
        </Button>
      </div>
    </div>
  );
}
