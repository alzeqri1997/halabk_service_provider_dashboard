// Mock Data - Financial and Profits
const mockFinancialRecords = [
  {
    id: 1,
    type: 'income',
    description: 'حجز خدمة تصوير - أحمد محمد',
    amount: 500,
    date: '2024-12-01',
    status: 'completed',
    booking_id: 1,
    invoice_number: 'INV-2024-001',
  },
  {
    id: 2,
    type: 'income',
    description: 'حجز تنظيم حفل - سارة علي',
    amount: 2000,
    date: '2024-12-02',
    status: 'pending',
    booking_id: 2,
    invoice_number: 'INV-2024-002',
  },
  {
    id: 3,
    type: 'expense',
    description: 'رسوم اشتراك شهري',
    amount: -99,
    date: '2024-12-01',
    status: 'completed',
    booking_id: null,
    invoice_number: 'INV-2024-SUB-001',
  },
  {
    id: 4,
    type: 'income',
    description: 'حجز خدمة ضيافة - خالد عبدالله',
    amount: 800,
    date: '2024-11-28',
    status: 'completed',
    booking_id: 3,
    invoice_number: 'INV-2024-003',
  },
];

const mockProfits = [
  {
    id: 1,
    period: '2024-12',
    total_income: 3300,
    total_expense: 99,
    net_profit: 3201,
    bookings_count: 3,
    status: 'calculated',
  },
  {
    id: 2,
    period: '2024-11',
    total_income: 4500,
    total_expense: 99,
    net_profit: 4401,
    bookings_count: 5,
    status: 'paid',
  },
  {
    id: 3,
    period: '2024-10',
    total_income: 6200,
    total_expense: 99,
    net_profit: 6101,
    bookings_count: 8,
    status: 'paid',
  },
];

export const getFinancials = (params = {}) => {
  let filtered = [...mockFinancialRecords];

  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(f => f.description.includes(search));
  }

  if (params.year) {
    filtered = filtered.filter(f => new Date(f.date).getFullYear() === parseInt(params.year));
  }

  if (params.month) {
    filtered = filtered.filter(f => new Date(f.date).getMonth() + 1 === parseInt(params.month));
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

export const getInvoice = (id) => {
  const record = mockFinancialRecords.find(f => f.id === parseInt(id));
  if (record) {
    return {
      ...record,
      provider: {
        name: 'مزود الخدمة التجريبي',
        email: 'provider@halabk.test',
        phone: '+966500000000',
      },
      pdf_url: `https://mock.halabk.com/invoices/${record.invoice_number}.pdf`,
    };
  }
  return null;
};

export const getProfits = (params = {}) => {
  let filtered = [...mockProfits];

  if (params.status && params.status !== 'all') {
    filtered = filtered.filter(p => p.status === params.status);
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

export { mockFinancialRecords, mockProfits };
