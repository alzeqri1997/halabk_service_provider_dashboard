import { getReviews } from "./reviews";

// Mock Data - Dashboard
export const mockDashboardContent = {
  // Subscription info
  end_date: '2025-06-15',
  package_type: 'Premium',

  // Panel statistics
  profits: 45600,
  package_added: 12,
  current_bookings: 8,
  expired_bookings: 142,

  // Services list

  // 
  services: [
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
    }
  ],

  // Reviews list
  reviews: getReviews().content,
};

export const mockPaymentDetails = {
  payment_url: 'https://payment.mock.halabk.com/checkout/12345',
  transaction_id: 'TXN-2024-001234',
  amount: 299,
  currency: 'SAR',
  status: 'pending',
};
