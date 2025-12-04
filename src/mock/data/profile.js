// Mock Data - Profile
export const mockProfileInfo = {
  id: 1,
  name: 'مزود الخدمة التجريبي',
  name_en: 'Test Service Provider',
  email: 'provider@halabk.test',
  phone: '+966500000000',
  image: 'https://via.placeholder.com/150',
  provider_type: 'individual',
  status: 'active',
  verified: true,
  rating: 4.7,
  reviews_count: 89,
  complete_status: '',
  created_at: '2024-01-15T10:30:00Z',
};

export const mockBusinessProfileInfo = {
  id: 1,
  business_name: 'شركة الخدمات المميزة',
  business_name_en: 'Premium Services Co.',
  commercial_register: '1234567890',
  tax_number: '300123456700003',
  address: 'الرياض، حي العليا، شارع التحلية',
  city: { id: 1, name: 'الرياض' },
  country: { id: 1, name: 'المملكة العربية السعودية' },
  description: 'نقدم أفضل الخدمات للمناسبات والحفلات',
  website: 'https://premium-services.sa',
  instagram: '@premium_services',
  twitter: '@premium_srv',
  whatsapp: '+966500000000',
  working_hours: {
    saturday: { open: '09:00', close: '21:00', is_open: true },
    sunday: { open: '09:00', close: '21:00', is_open: true },
    monday: { open: '09:00', close: '21:00', is_open: true },
    tuesday: { open: '09:00', close: '21:00', is_open: true },
    wednesday: { open: '09:00', close: '21:00', is_open: true },
    thursday: { open: '09:00', close: '21:00', is_open: true },
    friday: { open: '14:00', close: '21:00', is_open: true },
  },
  contacts: [
    { id: 1, name: 'أحمد', phone: '+966501234567', role: 'مدير' },
    { id: 2, name: 'محمد', phone: '+966502345678', role: 'خدمة عملاء' },
  ],
};

export const updateProfileInfo = (data) => {
  Object.assign(mockProfileInfo, data);
  return mockProfileInfo;
};

export const updateBusinessProfileInfo = (data) => {
  Object.assign(mockBusinessProfileInfo, data);
  return mockBusinessProfileInfo;
};

export const updateBusinessContacts = (data) => {
  if (data.contacts) {
    mockBusinessProfileInfo.contacts = data.contacts;
  }
  return mockBusinessProfileInfo;
};
