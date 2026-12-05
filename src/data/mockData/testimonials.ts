import type { Testimonial } from '../../types';

// DEMO DATA – These are sample testimonials for demonstration purposes only.
// Real student testimonials must be verified and obtained with explicit written consent
// before being published on the live website.
export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    studentName: '[Demo] Sachini R.',
    university: 'Tbilisi State Medical University',
    course: 'Medicine (MD)',
    review: 'Moving to Georgia to pursue medicine was one of the best decisions of my life. The academic environment is excellent and the faculty is incredibly supportive. Tbilisi is a beautiful and safe city.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: '2',
    studentName: '[Demo] Dinesh M.',
    university: 'David Tvildiani Medical University',
    course: 'Dentistry',
    review: 'The dental program here is very comprehensive. The clinical training is hands-on and the professors are experienced professionals. I am happy with my choice.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: '3',
    studentName: '[Demo] Priya K.',
    university: 'Georgian National University – SEU',
    course: 'Computer Science',
    review: 'The IT program at SEU has been a great experience. Modern curriculum, good infrastructure, and the city of Tbilisi has a growing tech scene that provides real opportunities.',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    rating: 4,
  },
];
