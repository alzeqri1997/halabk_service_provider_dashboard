// Dashboard API Handlers
import { mockDashboardContent, mockPaymentDetails } from '../data/dashboard';

export default function setupDashboardHandlers(mock) {
  // Get Dashboard Content
  mock.onGet('provider/dashboard').reply(() => {
    console.log('[MOCK API] Dashboard content request');
    return [200, { data: mockDashboardContent }];
  });

  // Subscribe to Payment
  mock.onPost('/provider/payment/subscribe').reply(() => {
    console.log('[MOCK API] Payment subscribe request');
    return [200, { data: mockPaymentDetails }];
  });

  // Renew Payment
  mock.onPost('/provider/payment/payment').reply(() => {
    console.log('[MOCK API] Payment renewal request');
    return [200, { data: mockPaymentDetails }];
  });
}
