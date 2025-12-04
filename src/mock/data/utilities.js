// Mock Data - Utilities (Skills, Sections, Applicants, Filters)
export const mockSkills = [
  { id: 1, name: 'تصوير فوتوغرافي', name_en: 'Photography' },
  { id: 2, name: 'تصوير فيديو', name_en: 'Videography' },
  { id: 3, name: 'تحرير صور', name_en: 'Photo Editing' },
  { id: 4, name: 'تنظيم فعاليات', name_en: 'Event Planning' },
  { id: 5, name: 'تنسيق زهور', name_en: 'Flower Arrangement' },
  { id: 6, name: 'ضيافة', name_en: 'Hospitality' },
  { id: 7, name: 'طبخ', name_en: 'Cooking' },
  { id: 8, name: 'موسيقى', name_en: 'Music' },
];

export const mockSections = [
  { id: 1, name: 'تصوير', name_en: 'Photography' },
  { id: 2, name: 'حفلات', name_en: 'Parties' },
  { id: 3, name: 'ضيافة', name_en: 'Hospitality' },
  { id: 4, name: 'ديكور', name_en: 'Decoration' },
  { id: 5, name: 'موسيقى وترفيه', name_en: 'Music & Entertainment' },
];

const mockApplicants = [
  {
    id: 1,
    name: 'محمد أحمد',
    email: 'mohammed@example.com',
    phone: '+966501111111',
    gender: 'male',
    experience: 5,
    original_skill: { id: 1, name: 'تصوير فوتوغرافي' },
    other_skills: [{ id: 2, name: 'تصوير فيديو' }, { id: 3, name: 'تحرير صور' }],
    cv_url: 'https://mock.halabk.com/cv/1.pdf',
    status: 'pending',
    applied_at: '2024-12-01T09:00:00Z',
  },
  {
    id: 2,
    name: 'نورة سعد',
    email: 'noura@example.com',
    phone: '+966502222222',
    gender: 'female',
    experience: 3,
    original_skill: { id: 4, name: 'تنظيم فعاليات' },
    other_skills: [{ id: 5, name: 'تنسيق زهور' }],
    cv_url: 'https://mock.halabk.com/cv/2.pdf',
    status: 'reviewed',
    applied_at: '2024-11-28T14:00:00Z',
  },
];

export const getApplicants = (params = {}) => {
  let filtered = [...mockApplicants];

  if (params.gender) {
    filtered = filtered.filter(a => a.gender === params.gender);
  }
  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(a => a.name.includes(search) || a.email.toLowerCase().includes(search));
  }

  const page = parseInt(params.page) || 1;
  const perPage = parseInt(params.per_page) || 10;
  const start = (page - 1) * perPage;
  const end = start + perPage;

  return {
    content: filtered.slice(start, end),
    meta: {
      current_page: page,
      per_page: perPage,
      total: filtered.length,
      last_page: Math.ceil(filtered.length / perPage),
    },
  };
};

export const getApplicantById = (id) => {
  const applicant = mockApplicants.find(a => a.id === parseInt(id));
  return applicant ? { content: applicant } : null;
};

export const mockFilterData = {
  cities: [
    { id: 1, name: 'الرياض' },
    { id: 2, name: 'جدة' },
    { id: 3, name: 'الدمام' },
  ],
  statuses: [
    { value: 'active', label: 'نشط' },
    { value: 'inactive', label: 'غير نشط' },
  ],
  categories: [
    { id: 1, name: 'تصوير' },
    { id: 2, name: 'تنظيم فعاليات' },
    { id: 3, name: 'ضيافة' },
  ],
};

export const getFilterData = () => mockFilterData;

export { mockApplicants };
