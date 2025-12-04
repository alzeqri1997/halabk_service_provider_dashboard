// Profile API Handlers
import { 
  mockProfileInfo, 
  mockBusinessProfileInfo, 
  updateProfileInfo, 
  updateBusinessProfileInfo, 
  updateBusinessContacts 
} from '../data/profile';

export default function setupProfileHandlers(mock) {
  // Get Profile Info
  mock.onGet('provider/profile').reply(() => {
    console.log('[MOCK API] Get profile request');
    return [200, { data: mockProfileInfo }];
  });

  // Get Business Profile Info
  mock.onGet('provider/profile/business').reply(() => {
    console.log('[MOCK API] Get business profile request');
    return [200, { data: mockBusinessProfileInfo }];
  });

  // Update Business Profile Info
  mock.onPost('provider/profile/business').reply((config) => {
    console.log('[MOCK API] Update business profile request');
    const data = JSON.parse(config.data);
    const updated = updateBusinessProfileInfo(data);
    return [200, { data: updated }];
  });

  // Update Business Profile Contacts
  mock.onPost('provider/profile/business/contacts').reply((config) => {
    console.log('[MOCK API] Update business contacts request');
    const data = JSON.parse(config.data);
    const updated = updateBusinessContacts(data);
    return [200, { data: updated }];
  });
}
