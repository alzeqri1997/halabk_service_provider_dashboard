// Mock Data - Services/Packages
let mockServices = [
  {
    id: 1,
    name: 'خدمة تصوير احترافي',
    name_en: 'Professional Photography',
    description: 'تصوير احترافي للمناسبات والأحداث',
    price: 500,
    duration: 120,
    status: 'active',
    city: { id: 1, name: 'الرياض' },
    category: { id: 1, name: 'تصوير' },
    images: ['https://via.placeholder.com/400x300'],
    rating: 4.8,
    bookings_count: 45,
    created_at: '2024-01-10T08:00:00Z',
  },
  {
    id: 2,
    name: 'تنظيم حفلات',
    name_en: 'Event Planning',
    description: 'تنظيم وإدارة الحفلات والمناسبات',
    price: 2000,
    duration: 480,
    status: 'active',
    city: { id: 1, name: 'الرياض' },
    category: { id: 2, name: 'تنظيم فعاليات' },
    images: ['https://via.placeholder.com/400x300'],
    rating: 4.5,
    bookings_count: 28,
    created_at: '2024-02-15T10:00:00Z',
  },
  {
    id: 3,
    name: 'خدمة الضيافة',
    name_en: 'Hospitality Service',
    description: 'خدمات ضيافة راقية للمناسبات',
    price: 800,
    duration: 240,
    status: 'inactive',
    city: { id: 2, name: 'جدة' },
    category: { id: 3, name: 'ضيافة' },
    images: ['https://via.placeholder.com/400x300'],
    rating: 4.9,
    bookings_count: 62,
    created_at: '2024-03-20T14:00:00Z',
  },
  {
    id: 4,
    name: 'تصميم ديكور',
    name_en: 'Decoration Design',
    description: 'تصميم وتنفيذ ديكورات المناسبات',
    price: 1500,
    duration: 360,
    status: 'active',
    city: { id: 1, name: 'الرياض' },
    category: { id: 4, name: 'ديكور' },
    images: ['https://via.placeholder.com/400x300'],
    rating: 4.6,
    bookings_count: 35,
    created_at: '2024-04-05T09:00:00Z',
  },
];

let nextServiceId = 5;

export const getServices = (params = {}) => {
  let filtered = [...mockServices];
  
  if (params.status && params.status !== 'all') {
    filtered = filtered.filter(s => s.status === params.status);
  }
  if (params.city) {
    filtered = filtered.filter(s => s.city.id === parseInt(params.city));
  }
  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(s => 
      s.name.includes(search) || s.name_en.toLowerCase().includes(search)
    );
  }

  const page = parseInt(params.page) || 1;
  const perPage = parseInt(params.per_page) || 10;
  const start = (page - 1) * perPage;
  const end = start + perPage;

  return {
    data: filtered.slice(start, end),
    meta: {
      current_page: page,
      per_page: perPage,
      total: filtered.length,
      last_page: Math.ceil(filtered.length / perPage),
    },
  };
};

export const getServiceById = (id) => {
  return mockServices.find(s => s.id === parseInt(id)) || null;
};

export const createService = (data) => {
  const newService = {
    id: nextServiceId++,
    ...data,
    status: 'active',
    rating: 0,
    bookings_count: 0,
    created_at: new Date().toISOString(),
    restrictions: false,
  };
  mockServices.push(newService);
  return newService;
};

export const changeServiceStatus = (id, status) => {
  const service = mockServices.find(s => s.id === parseInt(id));
  if (service) {
    service.status = status;
    return service;
  }
  return null;
};

export const getServicesDropdown = () => {
  return mockServices.map(s => ({
    id: s.id,
    name: s.name,
  }));
};

export { mockServices };
