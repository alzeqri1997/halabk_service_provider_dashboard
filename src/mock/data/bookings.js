// Mock Data - Bookings
const mockBookings = [
  {
    id: 1,
    booking_number: 'BK-2024-001',
    service: { id: 1, name: 'خدمة تصوير احترافي' },
    customer: {
      id: 1,
      name: 'أحمد محمد',
      phone: '+966501234567',
      email: 'ahmed@example.com',
    },
    date: '2024-12-15',
    time: '14:00',
    duration: 120,
    status: 'confirmed',
    amount: 500,
    payment_status: 'paid',
    notes: 'تصوير حفل تخرج',
    created_at: '2024-12-01T10:00:00Z',
  },
  {
    id: 2,
    booking_number: 'BK-2024-002',
    service: { id: 2, name: 'تنظيم حفلات' },
    customer: {
      id: 2,
      name: 'سارة علي',
      phone: '+966502345678',
      email: 'sara@example.com',
    },
    date: '2024-12-20',
    time: '18:00',
    duration: 480,
    status: 'pending',
    amount: 2000,
    payment_status: 'pending',
    notes: 'حفل زفاف',
    created_at: '2024-12-02T15:30:00Z',
  },
  {
    id: 3,
    booking_number: 'BK-2024-003',
    service: { id: 3, name: 'خدمة الضيافة' },
    customer: {
      id: 3,
      name: 'خالد عبدالله',
      phone: '+966503456789',
      email: 'khalid@example.com',
    },
    date: '2024-12-10',
    time: '20:00',
    duration: 240,
    status: 'completed',
    amount: 800,
    payment_status: 'paid',
    notes: 'مناسبة عائلية',
    created_at: '2024-11-28T09:00:00Z',
  },
  {
    id: 4,
    booking_number: 'BK-2024-004',
    service: { id: 1, name: 'خدمة تصوير احترافي' },
    customer: {
      id: 4,
      name: 'فاطمة حسن',
      phone: '+966504567890',
      email: 'fatima@example.com',
    },
    date: '2024-12-25',
    time: '10:00',
    duration: 180,
    status: 'confirmed',
    amount: 750,
    payment_status: 'paid',
    notes: 'جلسة تصوير عائلية',
    created_at: '2024-12-03T11:00:00Z',
  },
];

export const getBookings = (params = {}) => {
  let filtered = [...mockBookings];

  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(b =>
      b.booking_number.toLowerCase().includes(search) ||
      b.customer.name.includes(search) ||
      b.service.name.includes(search)
    );
  }

  if (params.year) {
    filtered = filtered.filter(b => new Date(b.date).getFullYear() === parseInt(params.year));
  }

  if (params.month) {
    filtered = filtered.filter(b => new Date(b.date).getMonth() + 1 === parseInt(params.month));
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

export const getBookingById = (id) => {
  return mockBookings.find(b => b.id === parseInt(id)) || null;
};

export const getServiceBookings = (serviceId, params = {}) => {
  let filtered = mockBookings.filter(b => b.service.id === parseInt(serviceId));
  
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

export { mockBookings };
