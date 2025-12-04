// Mock Data - Coupons
let mockCoupons = [
  {
    id: 1,
    code: 'WELCOME20',
    discount_type: 'percentage',
    discount_value: 20,
    min_order: 100,
    max_uses: 100,
    used_count: 45,
    status: 'active',
    start_date: '2024-01-01',
    end_date: '2024-12-31',
    services: [{ id: 1, name: 'خدمة تصوير احترافي' }],
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    code: 'SUMMER50',
    discount_type: 'fixed',
    discount_value: 50,
    min_order: 200,
    max_uses: 50,
    used_count: 50,
    status: 'expired',
    start_date: '2024-06-01',
    end_date: '2024-08-31',
    services: [],
    created_at: '2024-06-01T00:00:00Z',
  },
  {
    id: 3,
    code: 'VIP30',
    discount_type: 'percentage',
    discount_value: 30,
    min_order: 500,
    max_uses: 20,
    used_count: 12,
    status: 'active',
    start_date: '2024-10-01',
    end_date: '2025-03-31',
    services: [
      { id: 1, name: 'خدمة تصوير احترافي' },
      { id: 2, name: 'تنظيم حفلات' },
    ],
    created_at: '2024-10-01T00:00:00Z',
  },
];

let nextCouponId = 4;

const mockCouponUsage = [
  { id: 1, user: { name: 'أحمد محمد', email: 'ahmed@example.com' }, used_at: '2024-12-01', order_amount: 500 },
  { id: 2, user: { name: 'سارة علي', email: 'sara@example.com' }, used_at: '2024-12-02', order_amount: 750 },
  { id: 3, user: { name: 'خالد عبدالله', email: 'khalid@example.com' }, used_at: '2024-12-03', order_amount: 300 },
];

export const getCoupons = (params = {}) => {
  let filtered = [...mockCoupons];

  if (params.status && params.status !== 'all') {
    filtered = filtered.filter(c => c.status === params.status);
  }
  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(c => c.code.toLowerCase().includes(search));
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

export const getCouponById = (id) => {
  const coupon = mockCoupons.find(c => c.id === parseInt(id));
  return coupon ? { data: coupon } : null;
};

export const createCoupon = (data) => {
  const newCoupon = {
    id: nextCouponId++,
    ...data,
    used_count: 0,
    status: 'active',
    created_at: new Date().toISOString(),
  };
  mockCoupons.push(newCoupon);
  return newCoupon;
};

export const stopCoupon = (id) => {
  const coupon = mockCoupons.find(c => c.id === parseInt(id));
  if (coupon) {
    coupon.status = 'stopped';
    return coupon;
  }
  return null;
};

export const getCouponServices = () => {
  return [
    { id: 1, name: 'خدمة تصوير احترافي' },
    { id: 2, name: 'تنظيم حفلات' },
    { id: 3, name: 'خدمة الضيافة' },
    { id: 4, name: 'تصميم ديكور' },
  ];
};

export const getCouponUsage = (couponId, params = {}) => {
  const page = parseInt(params.page) || 1;
  const perPage = parseInt(params.per_page) || 10;
  const start = (page - 1) * perPage;
  const end = start + perPage;

  return {
    content: mockCouponUsage.slice(start, end),
    meta: {
      current_page: page,
      per_page: perPage,
      total: mockCouponUsage.length,
      last_page: Math.ceil(mockCouponUsage.length / perPage),
    },
  };
};

export { mockCoupons };
