import { Job } from '../types';

const jobTitles = [
  'House Cleaner Needed', 'Experienced Babysitter', 'Garden Maintenance', 'Moving Help Required',
  'Package Delivery Driver', 'Math Tutor for High School', 'Laundry & Ironing Service',
  'Dog Walker - Weekdays', 'Meal Prep/Cook', 'Office Assistant/Reception',
  'Event Photographer', 'Logo Designer Needed', 'Computer Setup & Help', 'Senior Companion',
  'Car Wash & Detail', 'Grocery Shopping & Delivery', 'Event Setup Crew',
  'Graphic Design Intern', 'Pet Sitter - Weekend', 'Gardening & Lawn Care',
  'French Tutor Needed', 'Furniture Assembly Help', 'Paint a Room', 'Deep Cleaning Service',
  'Weekend Babysitter', 'Dog Grooming & Care', 'Catering Assistant', 'Data Entry Clerk',
  'Social Media Assistant', 'Website Update Needed', 'Moving Boxes Help', 'Elderly Tech Help',
  'Swimming Tutor', 'Guitar Lessons', 'Yoga Instructor', 'Party Helper Needed',
  'Wardrobe Organizer', 'Window Cleaner', 'Balcony Garden Setup', 'Errand Runner',
  'Airbnb Cleaning', 'After School Pickup', 'Homework Helper', 'Pet Grooming',
  'Kitchen Deep Clean', 'Garage Organization', 'Warehouse Helper', 'Food Runner',
  'Bike Repair & Service', 'Home Tutoring - English',
];

const descriptions = [
  'Looking for a responsible student to help with cleaning our 2-bedroom apartment. Supplies provided. Weekly basis preferred but flexible.',
  'We need a friendly and caring babysitter for our 3-year-old daughter on weekday evenings. Light meal prep may be required.',
  'Our garden needs regular maintenance - mowing, trimming, and weeding. Tools provided. Flexible schedule.',
  'Moving to a new apartment and need help with packing, lifting, and loading. Must be physically fit.',
  'We need reliable students for same-day package deliveries across the city. Must have own transportation.',
  'Looking for a math tutor for my 10th-grade son. Focus on algebra and geometry. Twice a week.',
  'Need someone to do laundry, ironing, and basic clothing care. Pickup and delivery service preferred.',
  'Our energetic golden retriever needs daily walks. Must be comfortable with large dogs.',
  'Looking for someone to prep healthy meals for the week. Vegetarian-friendly. Kitchen available.',
  'Small office needs part-time help with filing, phone calls, and basic admin tasks.',
  'Need a photographer for our company annual dinner event. 3 hours coverage with edited photos.',
  'Startup looking for a student designer to create our brand identity. Portfolio required.',
  'Help my parents set up their new computer and smart home devices. Patience required!',
  'Companion for my grandmother on weekday afternoons. Light conversation, walks, and medication reminders.',
  'Full exterior car wash and interior detailing. Mobile service preferred - we come to you!',
  'Weekly grocery shopping for a busy family of four. Preference for organic produce.',
  'Help set up and clean up for our weekend charity event. Heavy lifting involved.',
  'Looking for creative design help for our social media posts. Canva experience a plus.',
  'Need someone to watch our cat and two dogs while we are away for the weekend.',
  'Regular lawn mowing, hedge trimming, and general garden upkeep. Bi-weekly preferred.',
  'Need a French tutor for beginner level. Conversational focus. Once a week.',
  'Multiple pieces of IKEA furniture need assembly. Experience with tools required.',
  'Living room needs a fresh coat of paint. Paint and supplies will be provided.',
  'Thorough deep clean of entire house including windows, carpets, and kitchen appliances.',
  'Looking for a regular weekend sitter for our 6-month-old and 2-year-old.',
  'Our poodle needs regular grooming - bathing, brushing, and nail clipping.',
  'Help with food prep and serving at weekend wedding receptions. Fast-paced environment.',
  'Organize digital files and enter data into our CRM system. Attention to detail needed.',
  'Help manage our Instagram and TikTok accounts. Create engaging content and schedule posts.',
  'Small business website needs updating. WordPress experience preferred.',
  'Need strong helpers for loading and unloading moving truck. 2-3 hours estimated.',
  'Help my dad learn to use his iPad, iPhone, and smart TV. Very patient teacher needed.',
  'Teach basic swimming strokes to a 8-year-old beginner. Must be certified.',
  'Acoustic guitar lessons for adult beginner. Once a week, 1-hour sessions.',
  'Morning yoga sessions for seniors. Gentle, chair yoga focused. Certification preferred.',
  'Need help setting up decorations and serving food at my daughter\'s birthday party.',
  'Professional wardrobe organization and decluttering. Fashion sense appreciated!',
  'Clean all windows inside and outside for a 3-story townhouse. Equipment provided.',
  'Help create a small herb and flower garden on our apartment balcony.',
  'Run various errands - dry cleaning pickup, post office, pharmacy runs.',
  'Clean and restock our Airbnb unit between guests. Must be available on short notice.',
  'Pick up kids from school and walk them home. Supervise until parents return from work.',
  'Help my elementary school kids with homework and reading practice. After school hours.',
  'Weekly grooming session for our Persian cat. Brushing, nail trimming, and bath.',
  'Complete kitchen deep clean including oven, fridge, and all cabinets. Thorough job expected.',
  'Help organize garage - shelving, labeling boxes, creating a system. Previous organizing experience a plus.',
  'Receive and organize incoming inventory in our warehouse. Stock shelves and maintain records.',
  'Deliver food orders from our restaurant to customers within 3-mile radius. Must have bike or car.',
  'Fix flat tires, adjust brakes, and tune up bikes. Basic bike repair skills needed.',
  'Help my middle school child with English reading comprehension and essay writing.',
];

const categories = ['cleaning', 'babysitting', 'gardening', 'moving', 'delivery', 'tutoring', 'laundry', 'pet_care', 'cooking', 'office_help', 'photography', 'graphic_design', 'tech_help', 'elderly_care', 'car_wash', 'shopping', 'event_help', 'other'] as const;

const locations = [
  'San Francisco', 'Palo Alto', 'Berkeley', 'Oakland', 'San Jose',
  'Los Angeles', 'Santa Monica', 'Irvine', 'San Diego', 'Sacramento',
  'Mountain View', 'Sunnyvale', 'Cupertino', 'Fremont', 'Hayward',
];

const skillsByCategory: Record<string, string[]> = {
  cleaning: ['Deep Cleaning', 'Window Cleaning', 'Carpet Cleaning', 'Organization'],
  babysitting: ['Childcare', 'First Aid', 'CPR', 'Early Childhood Education'],
  gardening: ['Lawn Mowing', 'Pruning', 'Planting', 'Weeding'],
  moving: ['Heavy Lifting', 'Packing', 'Furniture Assembly', 'Driving'],
  delivery: ['Driving', 'Time Management', 'Navigation', 'Customer Service'],
  tutoring: ['Subject Expertise', 'Patience', 'Communication', 'Teaching'],
  laundry: ['Fabric Care', 'Ironing', 'Stain Removal', 'Organization'],
  pet_care: ['Animal Handling', 'Pet First Aid', 'Dog Walking', 'Grooming'],
  cooking: ['Meal Prep', 'Culinary Skills', 'Food Safety', 'Menu Planning'],
  office_help: ['Microsoft Office', 'Organization', 'Data Entry', 'Customer Service'],
  photography: ['Photography', 'Photo Editing', 'Lighting', 'Composition'],
  graphic_design: ['Adobe Suite', 'Typography', 'Logo Design', 'Social Media Design'],
  tech_help: ['Technical Support', 'Troubleshooting', 'Software Setup', 'Hardware'],
  elderly_care: ['Companionship', 'Patience', 'Medication Reminders', 'Light Housekeeping'],
  car_wash: ['Auto Detailing', 'Car Care', 'Attention to Detail', 'Mobile Service'],
  shopping: ['Grocery Knowledge', 'Organization', 'Time Management', 'Customer Service'],
  event_help: ['Event Setup', 'Catering', 'Decoration', 'Cleanup'],
  other: ['Flexible', 'Quick Learner', 'Reliable', 'Hardworking'],
};

export const JOBS: Job[] = Array.from({ length: 100 }, (_, i) => {
  const category = categories[i % categories.length];
  const location = locations[Math.floor(Math.random() * locations.length)];
  const isCompany = Math.random() > 0.5;
  const companyId = isCompany ? `c${Math.floor(Math.random() * 20) + 1}` : `s${Math.floor(Math.random() * 50) + 1}`;
  const budget = Math.floor(Math.random() * 200) + 20;
  const hours = Math.floor(Math.random() * 8) + 1;
  const startHour = 8 + Math.floor(Math.random() * 10);
  const endHour = startHour + hours;

  return {
    id: `j${i + 1}`,
    title: jobTitles[i % jobTitles.length],
    description: descriptions[i % descriptions.length],
    category: category,
    location: location,
    coordinates: {
      latitude: 37.7749 + (Math.random() - 0.5) * 0.8,
      longitude: -122.4194 + (Math.random() - 0.5) * 0.8,
    },
    budget: budget,
    budgetType: Math.random() > 0.5 ? 'fixed' : 'hourly',
    date: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    startTime: `${startHour.toString().padStart(2, '0')}:00`,
    endTime: `${endHour.toString().padStart(2, '0')}:00`,
    duration: `${hours} hour${hours > 1 ? 's' : ''}`,
    employerId: companyId,
    employerType: isCompany ? 'company' : 'household',
    status: Math.random() > 0.2 ? 'open' : 'in_progress',
    skills: skillsByCategory[category] || ['Reliable', 'Hardworking'],
    requirements: ['Must be 18+', 'Reliable transportation', 'Friendly attitude', 'Previous experience preferred but not required'].slice(0, Math.floor(Math.random() * 3) + 2),
    images: Math.random() > 0.3
      ? [`https://picsum.photos/seed/job${i + 1}a/800/600`, `https://picsum.photos/seed/job${i + 1}b/800/600`].slice(0, Math.floor(Math.random() * 2) + 1)
      : [],
    featured: Math.random() > 0.85,
    urgent: Math.random() > 0.8,
    createdAt: new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000).toISOString(),
    distance: Math.round(Math.random() * 100 * 10) / 10,
    rating: Math.round((3.0 + Math.random() * 2.0) * 10) / 10,
    reviewCount: Math.floor(Math.random() * 30),
  };
});

export function getJobById(id: string): Job | undefined {
  return JOBS.find(j => j.id === id);
}

export function getJobsByCategory(category: string): Job[] {
  return JOBS.filter(j => j.category === category);
}

export function getFeaturedJobs(): Job[] {
  return JOBS.filter(j => j.featured);
}

export function getUrgentJobs(): Job[] {
  return JOBS.filter(j => j.urgent);
}

export function getJobsByEmployer(employerId: string): Job[] {
  return JOBS.filter(j => j.employerId === employerId);
}
