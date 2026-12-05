import type { Update } from '../../types';

export const mockUpdates: Update[] = [
  {
    id: '1',
    title: '2025 Admission Intake Now Open at Tbilisi State Medical University',
    slug: '2025-admission-intake-open-tsmu',
    description: 'Applications for the September 2025 academic year are now being accepted at TSMU. Limited seats available for international students.',
    content: `<p>Tbilisi State Medical University has officially opened applications for the 2025–2026 academic year. International students interested in the Medicine (MD) and Dentistry programs are encouraged to submit their applications early, as seats are limited.</p>
<p>Contact our consultancy today to begin your application process and receive personalized guidance.</p>
<p><strong>Disclaimer:</strong> Please verify all admission information directly with Tbilisi State Medical University before making any decisions.</p>`,
    coverImageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=400&fit=crop',
    category: 'admission',
    universityId: '1',
    universityName: 'Tbilisi State Medical University',
    startDate: '2025-01-01',
    endDate: '2025-08-31',
    status: 'published',
    createdAt: '2024-11-01T10:00:00Z',
    updatedAt: '2024-11-01T10:00:00Z',
  },
  {
    id: '2',
    title: 'Important: Verify Medical Degree Recognition Before Enrollment',
    slug: 'verify-medical-degree-recognition',
    description: 'Students planning to practice medicine in Sri Lanka after graduating from a Georgian university must verify degree recognition with SLMC before enrollment.',
    content: `<p>This is an important advisory for all prospective medical students. If you plan to practice medicine in Sri Lanka after completing your degree in Georgia, you must verify the recognition of your program with the Sri Lanka Medical Council (SLMC) <strong>before enrolling</strong>.</p>
<p>We do not make any guarantees regarding degree recognition. It is your responsibility to ensure that your chosen program and university meet the requirements of the regulatory authority in your home country.</p>
<p>Contact SLMC directly at <a href="https://slmc.lk">slmc.lk</a> for official recognition information.</p>`,
    coverImageUrl: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&h=400&fit=crop',
    category: 'announcement',
    status: 'published',
    createdAt: '2024-10-15T10:00:00Z',
    updatedAt: '2024-10-15T10:00:00Z',
  },
  {
    id: '3',
    title: 'Application Deadline Reminder – September 2025 Intake',
    slug: 'application-deadline-september-2025',
    description: 'Students planning to start their studies in September 2025 should begin their application process no later than June 2025 to ensure timely processing.',
    content: `<p>Students planning to begin their studies in Georgia in September 2025 are advised to start their application process as early as possible. Processing times for applications, documents, and visa arrangements can take several months.</p>
<p>Contact our team today to get started and avoid missing important deadlines.</p>`,
    coverImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
    category: 'deadline',
    startDate: '2025-01-01',
    endDate: '2025-06-30',
    status: 'published',
    createdAt: '2024-10-20T10:00:00Z',
    updatedAt: '2024-10-20T10:00:00Z',
  },
];
