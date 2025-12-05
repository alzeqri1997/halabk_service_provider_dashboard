// Mock Data - Halabik (Reference Data)
export const mockSubscriptionPlans = {
  content: [
    {
      id: 1,
      name: 'باقة الأفراد',
      name_en: 'Individual Plan',
      month_price: 99,
      year_price: 999,
      desc: 'مناسبة للأفراد الذين يبدأون عملهم',
      recommended: 0,
      feature_details: [
        { value: 1, feature: { type: 2, title: '5 خدمات' } },
        { value: 1, feature: { type: 2, title: 'دعم بريد إلكتروني' } },
        { value: 1, feature: { type: 2, title: 'تقارير أساسية' } },
        { value: 0, feature: { type: 2, title: 'دعم أولوية' } },
        { value: 0, feature: { type: 2, title: 'كوبونات غير محدودة' } },
      ],
    },
    {
      id: 2,
      name: 'الباقة المتوازنة',
      name_en: 'Balanced Plan',
      month_price: 199,
      year_price: 1999,
      desc: 'مثالية للأعمال المتنامية',
      recommended: 1,
      feature_details: [
        { value: 1, feature: { type: 2, title: '20 خدمة' } },
        { value: 1, feature: { type: 2, title: 'دعم بريد إلكتروني' } },
        { value: 1, feature: { type: 2, title: 'تقارير متقدمة' } },
        { value: 1, feature: { type: 2, title: 'دعم أولوية' } },
        { value: 0, feature: { type: 2, title: 'كوبونات غير محدودة' } },
      ],
    },
    {
      id: 3,
      name: 'الباقة المميزة',
      name_en: 'Premium Plan',
      month_price: 299,
      year_price: 2999,
      desc: 'للشركات الكبيرة التي تحتاج إلى أقصى قدر من القوة',
      recommended: 0,
      feature_details: [
        { value: 1, feature: { type: 2, title: '50 خدمة' } },
        { value: 1, feature: { type: 2, title: 'دعم 24/7' } },
        { value: 1, feature: { type: 2, title: 'تقارير شاملة' } },
        { value: 1, feature: { type: 2, title: 'دعم أولوية' } },
        { value: 1, feature: { type: 2, title: 'كوبونات غير محدودة' } },
      ],
    },
  ],
};

export const mockInterests = [
  { id: 1, name: 'تصوير', name_en: 'Photography' },
  { id: 2, name: 'تنظيم فعاليات', name_en: 'Event Planning' },
  { id: 3, name: 'ضيافة', name_en: 'Hospitality' },
  { id: 4, name: 'ديكور', name_en: 'Decoration' },
  { id: 5, name: 'موسيقى', name_en: 'Music' },
  { id: 6, name: 'طبخ', name_en: 'Cooking' },
  { id: 7, name: 'تجميل', name_en: 'Beauty' },
  { id: 8, name: 'رياضة', name_en: 'Sports' },
];

export const mockCountries = [
  { id: 1, name: 'المملكة العربية السعودية', name_en: 'Saudi Arabia', code: 'SA' },
  { id: 2, name: 'الإمارات العربية المتحدة', name_en: 'UAE', code: 'AE' },
  { id: 3, name: 'الكويت', name_en: 'Kuwait', code: 'KW' },
  { id: 4, name: 'البحرين', name_en: 'Bahrain', code: 'BH' },
  { id: 5, name: 'قطر', name_en: 'Qatar', code: 'QA' },
  { id: 6, name: 'عمان', name_en: 'Oman', code: 'OM' },
];

export const mockSaudiCities = [
  { id: 1, name: 'الرياض', name_en: 'Riyadh' },
  { id: 2, name: 'جدة', name_en: 'Jeddah' },
  { id: 3, name: 'مكة المكرمة', name_en: 'Makkah' },
  { id: 4, name: 'المدينة المنورة', name_en: 'Madinah' },
  { id: 5, name: 'الدمام', name_en: 'Dammam' },
  { id: 6, name: 'الخبر', name_en: 'Khobar' },
  { id: 7, name: 'تبوك', name_en: 'Tabuk' },
  { id: 8, name: 'أبها', name_en: 'Abha' },
  { id: 9, name: 'القصيم', name_en: 'Qassim' },
  { id: 10, name: 'حائل', name_en: 'Hail' },
];

export const mockAccountTypes = [
  { id: 1, name: 'فرد', name_en: 'Individual' },
  { id: 2, name: 'شركة', name_en: 'Company' },
  { id: 3, name: 'مؤسسة', name_en: 'Establishment' },
];

export const mockNotifications = [
  {
    id: 1,
    title: 'حجز جديد',
    message: 'لديك حجز جديد من أحمد محمد لخدمة التصوير',
    type: 'booking',
    read: false,
    created_at: '2024-12-04T10:00:00Z',
  },
  {
    id: 2,
    title: 'تقييم جديد',
    message: 'قام خالد عبدالله بتقييم خدمتك بـ 5 نجوم',
    type: 'review',
    read: false,
    created_at: '2024-12-03T15:30:00Z',
  },
  {
    id: 3,
    title: 'تذكير بالاشتراك',
    message: 'اشتراكك سينتهي خلال 7 أيام',
    type: 'subscription',
    read: true,
    created_at: '2024-12-02T09:00:00Z',
  },
  {
    id: 4,
    title: 'حجز مكتمل',
    message: 'تم إكمال حجز رقم BK-2024-003 بنجاح',
    type: 'booking',
    read: true,
    created_at: '2024-12-01T20:00:00Z',
  },
];

export const mockSubscriptionDetails = {
  id: 1,
  plan: mockSubscriptionPlans.content[2],
  status: 'active',
  start_date: '2024-06-15',
  end_date: '2025-06-15',
  auto_renew: true,
  services_used: 12,
  services_limit: 50,
  package_type: 'Premium',
  period: 3,
};

export const getNotifications = (perPage = 10) => {
  return {
    data: mockNotifications.slice(0, perPage),
    unread_count: mockNotifications.filter(n => !n.read).length,
  };
};

export const markNotificationsRead = () => {
  mockNotifications.forEach(n => n.read = true);
  return { success: true };
};
