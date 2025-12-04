// Mock Data - Reviews
let mockReviews = [
  {
    id: 1,
    rate: 5,
    comment: 'خدمة ممتازة وتصوير احترافي جداً',
    name: 'أحمد محمد',
    avatar: 'https://plus.unsplash.com/premium_vector-1727952230626-26e0abea2eed?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image: 'https://images.unsplash.com/photo-1682686580036-b5e25932ce9a?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    service: {
      id: 1,
      title: 'رحلة سفاري صحراوية',
      excerpt: 'تجربة سفاري مثيرة في صحراء دبي مع عشاء بدوي',
      slug: 'desert-safari-dubai',
      city: 'دبي',
      country: 'الإمارات',
      provider: 'مغامرات الصحراء',
      max_people: 6,
      rate: 4.7,
      available_people: 2,
      price: 200,
      offer: null,
      image: 'https://images.unsplash.com/photo-1682686580036-b5e25932ce9a?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    created_at: '2024-12-01T14:30:00Z',
    showImages: false,
  },
  {
    id: 2,
    rate: 4,
    comment: 'تنظيم رائع للحفل، شكراً لكم',
    name: 'سارة علي',
    avatar: 'https://plus.unsplash.com/premium_vector-1727955580379-b469f58888e9?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image: 'https://plus.unsplash.com/premium_photo-1663011528178-8784c8f6d767?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    service: {
      id: 2,
      title: 'جولة بحرية في البوسفور',
      excerpt: 'استمتع بجمال إسطنبول من مضيق البوسفور على متن يخت فاخر',
      slug: 'bosphorus-cruise-istanbul',
      city: 'إسطنبول',
      country: 'تركيا',
      provider: 'رحلات البوسفور',
      max_people: 12,
      rate: 4.9,
      available_people: 7,
      price: 150,
      offer: {
        discount_percent: 5,
      },
      image: 'https://plus.unsplash.com/premium_photo-1663011528178-8784c8f6d767?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    created_at: '2024-11-28T10:00:00Z',
    showImages: false,
  },
  {
    id: 3,
    rate: 3,
    comment: 'ضيافة راقية وطاقم محترف',
    name: 'خالد عبدالله',
    avatar: 'https://plus.unsplash.com/premium_vector-1727956885330-0b80b9df0fc7?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    image: 'https://images.unsplash.com/photo-1553355202-f869c36581ca?q=80&w=1041&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    service: {
      id: 3,
      title: 'زيارة كابادوكيا بالمنطاد',
      excerpt: 'تجربة فريدة لمشاهدة مناظر كابادوكيا الطبيعية من منطاد الهواء الساخن',
      slug: 'cappadocia-hot-air-balloon',
      city: 'كابادوكيا',
      country: 'تركيا',
      provider: 'مناطيد الفجر',
      max_people: 20,
      rate: 5.0,
      available_people: 15,
      price: 800,
      offer: {
        discount_percent: 20,
      },
      image: 'https://images.unsplash.com/photo-1553355202-f869c36581ca?q=80&w=1041&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    created_at: '2024-11-25T18:00:00Z',
    showImages: false,
  },
  {
    id: 4,
    rate: 2,
    comment: 'ديكور جميل والتنفيذ كان سريع',
    name: 'فاطمة حسن',
    avatar: 'https://plus.unsplash.com/premium_vector-1727953895325-daac71d2ecef?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    service: {
      id: 4,
      title: 'جولة في مدينة لندن التاريخية',
      excerpt: 'اكتشف تاريخ لندن العريق ومعالمها الشهيرة مع مرشد محلي',
      slug: 'historic-london-tour',
      city: 'لندن',
      country: 'المملكة المتحدة',
      provider: 'لندن تورز',
      max_people: 15,
      rate: 4.6,
      available_people: 10,
      price: 120,
      offer: null,
      image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    created_at: '2024-11-20T12:00:00Z',
    showImages: false,
  },
];

export const getReviews = (params = {}) => {
  const page = parseInt(params.page) || 1;
  const perPage = parseInt(params.per_page) || 10;
  const start = (page - 1) * perPage;
  const end = start + perPage;

  // Calculate statistics
  const totalReviews = mockReviews.length;
  const totalRate = mockReviews.reduce((sum, review) => sum + review.rate, 0);
  const rateAverage = totalReviews > 0 ? (totalRate / totalReviews).toFixed(1) : 0;

  const ratesCount = {
    5: 0, 4: 0, 3: 0, 2: 0, 1: 0
  };
  mockReviews.forEach(r => {
    if (ratesCount[r.rate] !== undefined) ratesCount[r.rate]++;
  });

  const ratesArray = Object.keys(ratesCount).map(rate => ({
    rate: parseInt(rate),
    rate_count: ratesCount[rate]
  })).sort((a, b) => b.rate - a.rate);

  return {
    content: mockReviews.slice(start, end),
    total: totalReviews,
    last_page: Math.ceil(totalReviews / perPage),
    rate_avg: rateAverage,
    rates: {
      rate_count: totalReviews,
      rates: ratesArray
    },
    // Keep meta for backward compatibility if needed, or remove if unused
    meta: {
      current_page: page,
      per_page: perPage,
      total: totalReviews,
      last_page: Math.ceil(totalReviews / perPage),
    },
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
