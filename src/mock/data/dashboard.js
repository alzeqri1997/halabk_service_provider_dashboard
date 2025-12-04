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
  services: [
    {
      id: 1,
      title: 'خدمة تصوير احترافي',
      excerpt: 'تصوير احترافي للمناسبات والفعاليات بأحدث المعدات',
      slug: 'professional-photography',
      city: 'الرياض',
      country: 'السعودية',
      provider: 'استوديو الإبداع',
      max_people: 10,
      rate: 4.8,
      available_people: 3,
      price: 500,
      offer: {
        discount_percent: 15,
      },
      image: 'https://images.unsplash.com/photo-1614088459293-5669fadc3448?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 2,
      title: 'تنظيم حفلات',
      excerpt: 'تنظيم وإدارة الحفلات والمناسبات الخاصة',
      slug: 'party-organization',
      city: 'جدة',
      country: 'السعودية',
      provider: 'شركة الأفراح',
      max_people: 50,
      rate: 4.5,
      available_people: 20,
      price: 1200,
      offer: null,
      image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 3,
      title: 'خدمة الضيافة',
      excerpt: 'خدمات ضيافة فاخرة للمناسبات والاجتماعات',
      slug: 'hospitality-service',
      city: 'الدمام',
      country: 'السعودية',
      provider: 'ضيافة الخليج',
      max_people: 30,
      rate: 4.9,
      available_people: 5,
      price: 800,
      offer: {
        discount_percent: 10,
      },
      image: 'https://plus.unsplash.com/premium_photo-1719955781545-c60219441bfc?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ],

  // Reviews list
  reviews: [
    {
      id: 1,
      customer_name: 'أحمد محمد',
      customer_image: 'https://via.placeholder.com/50x50',
      rating: 5,
      comment: 'خدمة ممتازة وأنصح بها بشدة',
      date: '2024-12-01',
      service_name: 'خدمة تصوير احترافي',
    },
    {
      id: 2,
      customer_name: 'سارة علي',
      customer_image: 'https://via.placeholder.com/50x50',
      rating: 4,
      comment: 'تجربة رائعة والفريق محترف جداً',
      date: '2024-12-02',
      service_name: 'تنظيم حفلات',
    },
    {
      id: 3,
      customer_name: 'خالد عبدالله',
      customer_image: 'https://via.placeholder.com/50x50',
      rating: 5,
      comment: 'سرعة في التنفيذ وجودة عالية',
      date: '2024-12-03',
      service_name: 'خدمة الضيافة',
    },
    {
      id: 4,
      customer_name: 'فاطمة حسن',
      customer_image: 'https://via.placeholder.com/50x50',
      rating: 4,
      comment: 'خدمة مميزة وسأتعامل معهم مرة أخرى',
      date: '2024-11-28',
      service_name: 'خدمة تصوير احترافي',
    },
  ],
};

export const mockPaymentDetails = {
  payment_url: 'https://payment.mock.halabk.com/checkout/12345',
  transaction_id: 'TXN-2024-001234',
  amount: 299,
  currency: 'SAR',
  status: 'pending',
};
