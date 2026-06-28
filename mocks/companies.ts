import { Company } from '../types';

const companyNames = [
  'CleanPro Services', 'GreenLeaf Gardens', 'PetCare Plus', 'TutorMatch',
  'QuickDelivery Co.', 'HomeHelp Solutions', 'TechFix Pros', 'DesignStudio',
  'EventMasters Inc.', 'EliteCare Services', 'MoveEase', 'FreshBite Catering',
  'OfficeAid Corp', 'SnapShot Photography', 'AutoShine Detailing',
  'SmartHome Solutions', 'GroceryGo', 'LaundryLove', 'ElderCompanion', 'SkillBridge Inc.'
];

const industries = [
  'Cleaning Services', 'Landscaping', 'Pet Care', 'Education',
  'Logistics', 'Home Services', 'IT Support', 'Design',
  'Event Planning', 'Healthcare', 'Moving Services', 'Food & Beverage',
  'Administrative', 'Photography', 'Automotive',
  'Smart Technology', 'Grocery & Delivery', 'Laundry Services', 'Senior Care', 'Staffing'
];

const descriptions = [
  'Professional cleaning service trusted by over 500 households. We connect students with families needing reliable cleaning help.',
  'Premier landscaping company serving the community for 10+ years. Seasonal and one-time gardening jobs available.',
  'Your pet\'s home away from home. We need caring students for dog walking, pet sitting, and boarding.',
  'Connecting students with learners of all ages. From math to music, we cover all subjects.',
  'Fast and reliable delivery service. We need student drivers for same-day deliveries across the city.',
  'Your one-stop shop for home help. Cleaning, organizing, moving - we do it all with student power.',
  'Expert tech support for homes and small businesses. Students with tech skills needed for on-site visits.',
  'Creative design agency working with startups. Seeking student designers for freelance projects.',
  'Full-service event planning and coordination. We hire students for event setup, support, and breakdown.',
  'Compassionate in-home care for seniors. Students with patience and empathy wanted for part-time work.',
  'Stress-free moving services. Strong and reliable students needed for moving and packing assistance.',
  'Delicious catering for all occasions. Students with cooking experience welcome to join our team.',
  'Administrative support for growing businesses. Organized students needed for office assistance.',
  'Professional photography for events, portraits, and commercial projects. Student photographers welcome.',
  'Premium auto detailing and car wash services. Detail-oriented students wanted for flexible hours.',
  'Smart home installation and setup. Tech-savvy students needed for home automation projects.',
  'Your personal grocery shopping service. Students with transportation needed for same-day delivery.',
  'Eco-friendly laundry and dry cleaning pickup service. Reliable students for pickup and delivery.',
  'Dignified care and companionship for elderly individuals. Patient and kind-hearted students needed.',
  'Connecting talented students with meaningful work opportunities across all service categories.',
];

const locations = [
  'San Francisco, CA', 'Palo Alto, CA', 'Berkeley, CA', 'Oakland, CA',
  'San Jose, CA', 'Los Angeles, CA', 'Santa Monica, CA', 'Irvine, CA',
  'San Diego, CA', 'Sacramento, CA',
];

export const COMPANIES: Company[] = Array.from({ length: 20 }, (_, i) => ({
  id: `c${i + 1}`,
  name: companyNames[i],
  logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(companyNames[i])}&background=random&size=200`,
  industry: industries[i],
  description: descriptions[i],
  rating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
  openJobs: Math.floor(Math.random() * 15) + 2,
  location: locations[Math.floor(Math.random() * locations.length)],
  coordinates: { latitude: 37.7749 + (Math.random() - 0.5) * 0.5, longitude: -122.4194 + (Math.random() - 0.5) * 0.5 },
  verified: Math.random() > 0.3,
  website: `${companyNames[i].toLowerCase().replace(/[^a-z]/g, '')}.com`,
  phone: `+1 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
  email: `hello@${companyNames[i].toLowerCase().replace(/[^a-z]/g, '')}.com`,
  distance: Math.round(Math.random() * 50 * 10) / 10,
}));

export function getCompanyById(id: string): Company | undefined {
  return COMPANIES.find(c => c.id === id);
}
