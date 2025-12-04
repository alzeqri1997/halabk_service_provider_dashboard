// Halabik Reference Data API Handlers
import { 
  mockSubscriptionPlans,
  mockInterests,
  mockCountries,
  mockSaudiCities,
  mockAccountTypes,
  getNotifications,
  markNotificationsRead,
  mockSubscriptionDetails
} from '../data/halabik';

export default function setupHalabikHandlers(mock) {
  // Get Subscription Plans
  mock.onGet('/halabk/subscriptions').reply(() => {
    console.log('[MOCK API] Get subscriptions request');
    return [200, { data: mockSubscriptionPlans }];
  });

  // Get Interests
  mock.onGet('halabk/interests').reply(() => {
    console.log('[MOCK API] Get interests request');
    return [200, { data: mockInterests }];
  });

  // Get Countries
  mock.onGet('halabk/countries').reply(() => {
    console.log('[MOCK API] Get countries request');
    return [200, { data: mockCountries }];
  });

  // Get Saudi Cities
  mock.onGet('halabk/saudia-cities').reply(() => {
    console.log('[MOCK API] Get Saudi cities request');
    return [200, { data: mockSaudiCities }];
  });

  // Get Account Types
  mock.onGet('halabk/account-types').reply(() => {
    console.log('[MOCK API] Get account types request');
    return [200, { data: mockAccountTypes }];
  });

  // Get Notifications
  mock.onGet(/provider\/notifications(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get notifications request');
    const url = new URL(config.url, 'http://localhost');
    const perPage = url.searchParams.get('per_page') || 10;
    const result = getNotifications(perPage);
    return [200, { data: result }];
  });

  // Mark Notifications as Read
  mock.onPost('provider/notifications/mark-read').reply(() => {
    console.log('[MOCK API] Mark notifications read request');
    const result = markNotificationsRead();
    return [200, { data: result }];
  });

  // Get Subscription Details
  mock.onGet('provider/subscription').reply(() => {
    console.log('[MOCK API] Get subscription details request');
    return [200, { data: mockSubscriptionDetails }];
  });
}
