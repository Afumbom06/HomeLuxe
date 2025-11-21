// Mock data for Cameroon properties
import propertyImage from 'figma:asset/dc6cb9dd6c31a256400769abfb73cf3355385270.png';

export interface Property {
  id: string;
  title: string;
  price: number;
  location: {
    city: string;
    region: string;
  };
  type: 'House' | 'Land' | 'Apartment';
  status: 'For Sale' | 'For Rent';
  bedrooms?: number;
  bathrooms?: number;
  area: number; // in square meters
  description: string;
  images: string[];
  agent: {
    name: string;
    phone: string;
    whatsapp: string;
  };
  featured: boolean;
}

export const cameroonRegions = [
  'Adamawa',
  'Centre',
  'East',
  'Far North',
  'Littoral',
  'North',
  'North West',
  'South',
  'South West',
  'West',
];

export const popularCities = [
  { name: 'Douala', region: 'Littoral' },
  { name: 'Yaoundé', region: 'Centre' },
  { name: 'Limbe', region: 'South West' },
  { name: 'Buea', region: 'South West' },
  { name: 'Bamenda', region: 'North West' },
  { name: 'Bafoussam', region: 'West' },
  { name: 'Garoua', region: 'North' },
  { name: 'Kribi', region: 'South' },
];

export const mockProperties: Property[] = [
  {
    id: '1',
    title: '4-Bedroom Luxury Villa in Bonapriso',
    price: 185000000,
    location: {
      city: 'Douala',
      region: 'Littoral',
    },
    type: 'House',
    status: 'For Sale',
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
    description: 'Beautiful modern villa in the heart of Bonapriso, Douala. Features include a swimming pool, modern kitchen, spacious living areas, and secure parking. Prime location close to international schools and shopping centers.',
    images: [
      propertyImage,
      propertyImage,
      propertyImage,
    ],
    agent: {
      name: 'Jean-Paul Ekambi',
      phone: '+237678901234',
      whatsapp: '+237678901234',
    },
    featured: true,
  },
  {
    id: '2',
    title: 'Prime Land in Bastos',
    price: 250000000,
    location: {
      city: 'Yaoundé',
      region: 'Centre',
    },
    type: 'Land',
    status: 'For Sale',
    area: 1200,
    description: 'Exceptional 1200m² plot in the prestigious Bastos neighborhood. Perfect for luxury residential or commercial development. Clean title deed, ready for immediate transfer.',
    images: [
      propertyImage,
      propertyImage,
    ],
    agent: {
      name: 'Marie Nguema',
      phone: '+237699887766',
      whatsapp: '+237699887766',
    },
    featured: true,
  },
  {
    id: '3',
    title: 'Modern 2-Bedroom Apartment in Akwa',
    price: 35000000,
    location: {
      city: 'Douala',
      region: 'Littoral',
    },
    type: 'Apartment',
    status: 'For Sale',
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    description: 'Contemporary apartment in a secure building with elevator, backup generator, and 24/7 security. Walking distance to shops, restaurants, and business district.',
    images: [
      propertyImage,
      propertyImage,
    ],
    agent: {
      name: 'Peter Ndong',
      phone: '+237677112233',
      whatsapp: '+237677112233',
    },
    featured: false,
  },
  {
    id: '4',
    title: '3-Bedroom House with Sea View',
    price: 120000000,
    location: {
      city: 'Limbe',
      region: 'South West',
    },
    type: 'House',
    status: 'For Sale',
    bedrooms: 3,
    bathrooms: 2,
    area: 250,
    description: 'Stunning oceanfront property in Limbe with breathtaking views of the Atlantic. Perfect for family living or vacation home. Large garden and direct beach access.',
    images: [
      propertyImage,
      propertyImage,
    ],
    agent: {
      name: 'Grace Tabe',
      phone: '+237655443322',
      whatsapp: '+237655443322',
    },
    featured: true,
  },
  {
    id: '5',
    title: 'Spacious Villa for Rent in Omnisport',
    price: 800000,
    location: {
      city: 'Yaoundé',
      region: 'Centre',
    },
    type: 'House',
    status: 'For Rent',
    bedrooms: 5,
    bathrooms: 4,
    area: 400,
    description: 'Luxurious 5-bedroom villa available for rent. Fully furnished with modern amenities, generator, water tank, and secure compound. Ideal for expatriates or large families.',
    images: [
      propertyImage,
      propertyImage,
    ],
    agent: {
      name: 'Samuel Fon',
      phone: '+237698765432',
      whatsapp: '+237698765432',
    },
    featured: false,
  },
  {
    id: '6',
    title: 'Commercial Land in Bamenda',
    price: 75000000,
    location: {
      city: 'Bamenda',
      region: 'North West',
    },
    type: 'Land',
    status: 'For Sale',
    area: 800,
    description: 'Prime commercial land on main road. Ideal for shopping complex, hotel, or office building. High foot traffic area with excellent visibility.',
    images: [
      propertyImage,
      propertyImage,
    ],
    agent: {
      name: 'Frank Tanyi',
      phone: '+237677889900',
      whatsapp: '+237677889900',
    },
    featured: false,
  },
  {
    id: '7',
    title: 'Studio Apartment for Rent',
    price: 150000,
    location: {
      city: 'Buea',
      region: 'South West',
    },
    type: 'Apartment',
    status: 'For Rent',
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    description: 'Cozy studio apartment perfect for students or young professionals. Close to University of Buea. Includes kitchen, bathroom, and parking space.',
    images: [
      propertyImage,
      propertyImage,
    ],
    agent: {
      name: 'Vivian Ashu',
      phone: '+237666554433',
      whatsapp: '+237666554433',
    },
    featured: false,
  },
  {
    id: '8',
    title: 'Residential Land in Bafoussam',
    price: 45000000,
    location: {
      city: 'Bafoussam',
      region: 'West',
    },
    type: 'Land',
    status: 'For Sale',
    area: 600,
    description: 'Well-located residential plot in growing neighborhood. Water and electricity available. Perfect for building your dream home.',
    images: [
      propertyImage,
    ],
    agent: {
      name: 'Joseph Kamga',
      phone: '+237699001122',
      whatsapp: '+237699001122',
    },
    featured: false,
  },
];

// Utility function to format FCFA currency
export const formatCurrency = (amount: number): string => {
  return `₣${amount.toLocaleString('fr-FR')}`;
};
