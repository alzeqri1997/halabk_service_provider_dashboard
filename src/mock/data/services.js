// Mock Data - Services/Packages
let mockServices = [
    {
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
      images: [
        'https://images.unsplash.com/photo-1682686580036-b5e25932ce9a?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://plus.unsplash.com/premium_photo-1661964177687-57387c2cbd14?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      ],
      start_date: '2024-01-01',
      end_date: '2024-12-31',
      status: 'active',
      others: {
        feature_status: null,
        cancel_status: null,
        cancel_reason: null,
        admin_cancel_message: null,
        cancel_date: null,
        admin_feature_message: null,
        feature_date: null,
      }
    },
    {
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
      images: [
        'https://plus.unsplash.com/premium_photo-1663011528178-8784c8f6d767?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1527838832700-50592524d78b?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      ],
      start_date: '2024-02-01',
      end_date: '2024-11-30',
      status: 'active',
      others: {
        feature_status: 'pending',
        cancel_status: null,
        cancel_reason: null,
        admin_cancel_message: null,
        cancel_date: null,
        admin_feature_message: null,
        feature_date: null,
      }
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1553355202-f869c36581ca?q=80&w=1041&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      ],
      start_date: '2024-03-15',
      end_date: '2024-10-15',
      status: 'soon',
      others: {
        feature_status: null,
        cancel_status: null,
        cancel_reason: null,
        admin_cancel_message: null,
        cancel_date: null,
        admin_feature_message: null,
        feature_date: null,
      }
    },
    {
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
      images: [
        'https://images.unsplash.com/photo-1529260830199-42c24126f198?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      ],
      start_date: '2024-04-01',
      end_date: '2024-09-30',
      status: 'expired',
      others: {
        feature_status: null,
        cancel_status: 'approved',
        cancel_reason: 'انتهاء الموسم',
        admin_cancel_message: 'تم قبول طلب الإلغاء',
        cancel_date: '2024-09-30',
        admin_feature_message: null,
        feature_date: null,
      }
    }
  ];

let nextServiceId = 5;

export const getServices = (params = {}) => {
  let filtered = [...mockServices];
  
  if (params.status && params.status !== 'all') {
    filtered = filtered.filter(s => s.status === params.status);
  }
  if (params.city) {
    // Assuming city is stored as string in new mock data, or update mock data to have city objects if needed.
    // The current mock data has city as string (e.g. 'دبي'). The filter might expect ID or name.
    // Let's assume params.city is the city name for now or adjust logic.
    // The previous mock data had city: { id: 1, name: '...' }.
    // The new mock data has city: 'دبي'.
    // If params.city is an ID, this won't work directly without mapping.
    // For simplicity, let's filter by string inclusion if it's a string.
    filtered = filtered.filter(s => s.city.includes(params.city));
  }
  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(s => 
      s.title.includes(search)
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
