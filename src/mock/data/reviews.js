// Mock Data - Reviews
let mockReviews = [
  {
    id: 1,
    rating: 5,
    comment: 'خدمة ممتازة وتصوير احترافي جداً',
    customer: { id: 1, name: 'أحمد محمد', image: 'https://via.placeholder.com/50' },
    service: { id: 1, name: 'خدمة تصوير احترافي' },
    created_at: '2024-12-01T14:30:00Z',
  },
  {
    id: 2,
    rating: 4,
    comment: 'تنظيم رائع للحفل، شكراً لكم',
    customer: { id: 2, name: 'سارة علي', image: 'https://via.placeholder.com/50' },
    service: { id: 2, name: 'تنظيم حفلات' },
    created_at: '2024-11-28T10:00:00Z',
  },
  {
    id: 3,
    rating: 5,
    comment: 'ضيافة راقية وطاقم محترف',
    customer: { id: 3, name: 'خالد عبدالله', image: 'https://via.placeholder.com/50' },
    service: { id: 3, name: 'خدمة الضيافة' },
    created_at: '2024-11-25T18:00:00Z',
  },
  {
    id: 4,
    rating: 4,
    comment: 'ديكور جميل والتنفيذ كان سريع',
    customer: { id: 4, name: 'فاطمة حسن', image: 'https://via.placeholder.com/50' },
    service: { id: 4, name: 'تصميم ديكور' },
    created_at: '2024-11-20T12:00:00Z',
  },
];

export const getReviews = (params = {}) => {
  const page = parseInt(params.page) || 1;
  const perPage = parseInt(params.per_page) || 10;
  const start = (page - 1) * perPage;
  const end = start + perPage;

  return {
    content: mockReviews.slice(start, end),
    meta: {
      current_page: page,
      per_page: perPage,
      total: mockReviews.length,
      last_page: Math.ceil(mockReviews.length / perPage),
    },
    average_rating: 4.5,
    total_reviews: mockReviews.length,
  };
};

export const deleteReview = (id) => {
  const index = mockReviews.findIndex(r => r.id === parseInt(id));
  if (index !== -1) {
    mockReviews.splice(index, 1);
    return true;
  }
  return false;
};

export { mockReviews };
