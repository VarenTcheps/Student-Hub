import { Student, Experience, Review } from '../types';

const reviews: Review[] = [
  { id: 'r1', userId: 'u1', userName: 'Sarah Johnson', userPhoto: 'https://i.pravatar.cc/150?u=sarah', rating: 5, text: 'Amazing work! Very professional and punctual. Would definitely hire again.', date: '2026-06-20', jobId: 'j1' },
  { id: 'r2', userId: 'u2', userName: 'Mike Peters', userPhoto: 'https://i.pravatar.cc/150?u=mike', rating: 5, text: 'Great attention to detail. My house has never looked cleaner.', date: '2026-06-18', jobId: 'j2' },
  { id: 'r3', userId: 'u3', userName: 'Emily Chen', userPhoto: 'https://i.pravatar.cc/150?u=emily', rating: 4, text: 'Good work overall, a bit late but did a thorough job.', date: '2026-06-15', jobId: 'j3' },
  { id: 'r4', userId: 'u4', userName: 'David Wilson', userPhoto: 'https://i.pravatar.cc/150?u=david', rating: 5, text: 'Excellent tutor! My son improved his grades significantly.', date: '2026-06-12', jobId: 'j4' },
  { id: 'r5', userId: 'u5', userName: 'Lisa Brown', userPhoto: 'https://i.pravatar.cc/150?u=lisa', rating: 4, text: 'Very friendly and reliable. Did exactly what was asked.', date: '2026-06-10', jobId: 'j5' },
  { id: 'r6', userId: 'u6', userName: 'James Miller', userPhoto: 'https://i.pravatar.cc/150?u=james', rating: 5, text: 'Best dog walker we have ever had! Our pup loves them.', date: '2026-06-08', jobId: 'j6' },
  { id: 'r7', userId: 'u7', userName: 'Anna Garcia', userPhoto: 'https://i.pravatar.cc/150?u=anna', rating: 5, text: 'Beautiful photography work. Captured our event perfectly.', date: '2026-06-05', jobId: 'j7' },
  { id: 'r8', userId: 'u8', userName: 'Tom Harris', userPhoto: 'https://i.pravatar.cc/150?u=tom', rating: 3, text: 'Decent work but communication could be better.', date: '2026-06-03', jobId: 'j8' },
  { id: 'r9', userId: 'u9', userName: 'Maria Lopez', userPhoto: 'https://i.pravatar.cc/150?u=maria', rating: 5, text: 'Very patient with my elderly mother. Highly recommend.', date: '2026-06-01', jobId: 'j9' },
  { id: 'r10', userId: 'u10', userName: 'Kevin Lee', userPhoto: 'https://i.pravatar.cc/150?u=kevin', rating: 4, text: 'Quick and efficient delivery. Would use again.', date: '2026-05-28', jobId: 'j10' },
];

const experiences: Experience[] = [
  { id: 'e1', title: 'Freelance Cleaner', company: 'Self-employed', startDate: '2025-01', description: 'Provided residential cleaning services to 20+ clients', current: true },
  { id: 'e2', title: 'Math Tutor', company: 'University Learning Center', startDate: '2024-09', endDate: '2025-05', description: 'Tutored calculus and algebra to undergraduate students', current: false },
  { id: 'e3', title: 'Dog Walker', company: 'Paws & Co.', startDate: '2024-06', endDate: '2025-01', description: 'Walked up to 10 dogs daily in the downtown area', current: false },
  { id: 'e4', title: 'Barista', company: 'Campus Coffee', startDate: '2024-01', endDate: '2024-08', description: 'Part-time barista at campus coffee shop', current: false },
  { id: 'e5', title: 'Photography Assistant', company: 'Davis Studio', startDate: '2023-09', endDate: '2024-05', description: 'Assisted in wedding and event photography', current: false },
  { id: 'e6', title: 'IT Support', company: 'Campus IT Department', startDate: '2024-01', description: 'Provided technical support to students and faculty', current: true },
  { id: 'e7', title: 'Graphic Designer', company: 'DesignLab Agency', startDate: '2025-06', description: 'Created social media graphics and branding materials', current: true },
  { id: 'e8', title: 'Gardener', company: 'GreenThumb Services', startDate: '2023-06', endDate: '2024-08', description: 'Maintained gardens for residential properties', current: false },
];

const universities = [
  'Stanford University', 'MIT', 'Harvard University', 'UC Berkeley', 'UCLA',
  'Columbia University', 'Yale University', 'Princeton University', 'University of Chicago', 'NYU',
  'University of Michigan', 'Cornell University', 'Duke University', 'Northwestern University', 'USC',
  'Carnegie Mellon University', 'University of Texas', 'University of Washington', 'Johns Hopkins', 'Caltech'
];

const majors = [
  'Computer Science', 'Business Administration', 'Biology', 'Psychology', 'Economics',
  'Mechanical Engineering', 'English Literature', 'Political Science', 'Mathematics', 'Design',
  'Chemistry', 'Communications', 'Nursing', 'Architecture', 'Environmental Science'
];

const years = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'];

const allSkills = [
  'Cleaning', 'Cooking', 'Tutoring', 'Pet Care', 'Gardening',
  'Photography', 'Graphic Design', 'Web Development', 'Writing', 'Translation',
  'Organizing', 'Driving', 'Furniture Assembly', 'Painting', 'Heavy Lifting',
  'First Aid', 'Childcare', 'Elderly Care', 'Tech Support', 'Event Planning'
];

const allLanguages = [
  'English', 'Spanish', 'Mandarin', 'French', 'German',
  'Japanese', 'Korean', 'Arabic', 'Portuguese', 'Italian',
  'Hindi', 'Russian', 'Vietnamese', 'Thai', 'Dutch'
];

const names = [
  'Alex Morgan', 'Jordan Riley', 'Casey Parker', 'Riley Quinn', 'Avery Brooks',
  'Taylor Reed', 'Morgan Chase', 'Cameron Hayes', 'Drew Simmons', 'Jamie Collins',
  'Charlie Foster', 'Blake Bennett', 'Sydney Crawford', 'Quinn Mitchell', 'Harper Lee',
  'Sage Williams', 'River Thompson', 'Rowan Davis', 'Emerson Gray', 'Skyler White',
  'Parker Adams', 'Reese Campbell', 'Ainsley Cooper', 'Finley Morgan', 'Dakota Evans',
  'Logan Wright', 'Hayden Scott', 'Peyton Turner', 'Avery Phillips', 'Jordan Cole',
  'Casey Fisher', 'Riley Brooks', 'Morgan Sanders', 'Cameron Price', 'Taylor Jenkins',
  'Alex Reed', 'Jamie Howard', 'Charlie Ward', 'Blake Torres', 'Sydney Cox',
  'Quinn Peterson', 'Harper Bailey', 'Sage Stewart', 'River Morris', 'Rowan Rogers',
  'Emerson Cook', 'Skyler Bell', 'Parker Murphy', 'Reese Kelly', 'Ainsley Rivera'
];

const bios = [
  'Hardworking student looking for flexible part-time work. I take pride in doing a great job and building trust with every client.',
  'Reliable and friendly student with experience in various services. Available evenings and weekends.',
  'Energetic and detail-oriented student ready to help with any task. Great with pets and children!',
  'Creative and organized student offering quality services at affordable rates. Let me help you out!',
  'Dedicated student with strong work ethic. I treat every job with the same care and attention it deserves.',
  'Multi-skilled student available for a wide range of tasks. Quick learner, always punctual.',
  'Friendly and professional student with 2+ years of service experience. Your satisfaction is guaranteed.',
  'Ambitious student balancing studies and work. I bring energy and dedication to every job I take.',
  'Trustworthy and capable student ready to help with your daily needs. References available upon request.',
  'Passionate about helping others. I go above and beyond to make sure every task is completed perfectly.',
];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomItems<T>(arr: T[], min: number, max: number): T[] {
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function randomRating(): number {
  return Math.round((3.5 + Math.random() * 1.5) * 10) / 10;
}

function generateId(prefix: string, num: number): string {
  return `${prefix}${num}`;
}

export const STUDENTS: Student[] = Array.from({ length: 50 }, (_, i) => {
  const num = i + 1;
  const studentReviews = randomItems(reviews, 1, 4);
  const avgRating = studentReviews.length > 0
    ? Math.round((studentReviews.reduce((s, r) => s + r.rating, 0) / studentReviews.length) * 10) / 10
    : randomRating();

  return {
    id: `s${num}`,
    name: names[i],
    photo: `https://i.pravatar.cc/400?u=student${num}`,
    university: randomItem(universities),
    major: randomItem(majors),
    year: randomItem(years),
    bio: randomItem(bios),
    skills: randomItems(allSkills, 2, 6),
    languages: randomItems(allLanguages, 1, 4),
    experience: randomItems(experiences, 1, 3),
    availability: randomItems(['Weekdays', 'Weekends', 'Mornings', 'Afternoons', 'Evenings', 'Flexible'], 2, 4),
    rating: avgRating,
    completedJobs: Math.floor(Math.random() * 50) + 5,
    reviews: studentReviews,
    hourlyRate: Math.round((15 + Math.random() * 35) * 2) / 2,
    portfolio: Array.from({ length: Math.floor(Math.random() * 4) + 1 }, (_, j) =>
      `https://picsum.photos/seed/student${num}port${j}/400/300`
    ),
    certificates: randomItems(['CPR Certified', 'First Aid Certified', 'Safe Food Handling', 'Driver\'s License', 'Childcare Certificate', 'TESOL Certificate'], 0, 3),
    distance: Math.round(Math.random() * 100 * 10) / 10,
    coordinates: { latitude: 37.7749 + (Math.random() - 0.5) * 0.5, longitude: -122.4194 + (Math.random() - 0.5) * 0.5 },
    phone: `+1 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    email: `student${num}@university.edu`,
  };
});

export function getStudentById(id: string): Student | undefined {
  return STUDENTS.find(s => s.id === id);
}

export function getStudentsBySkill(skill: string): Student[] {
  return STUDENTS.filter(s => s.skills.some(sk => sk.toLowerCase() === skill.toLowerCase()));
}
