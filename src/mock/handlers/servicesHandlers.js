// Services/Packages API Handlers
import { 
  getServices, 
  getServiceById, 
  createService, 
  changeServiceStatus,
  getServicesDropdown,
  mockServices 
} from '../data/services';

export default function setupServicesHandlers(mock) {
  // Get Services List (with pagination and filters) - using regex to match query params
  mock.onGet(/provider\/services(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get services list request', config.url);
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getServices(params);
    return [200, result];
  });

  // Get Services Dropdown
  mock.onGet('provider/services/dropdown').reply(() => {
    console.log('[MOCK API] Get services dropdown request');
    return [200, { data: getServicesDropdown() }];
  });

  // Get Service Details by ID - must be before the general pattern
  mock.onGet(/provider\/services\/(\d+)$/).reply((config) => {
    console.log('[MOCK API] Get service details request', config.url);
    const id = config.url.match(/provider\/services\/(\d+)/)[1];
    const service = getServiceById(id);
    if (service) {
      return [200, { data: service }];
    }
    return [404, { message: 'Service not found' }];
  });

  // Create Service
  mock.onPost('provider/services/create').reply((config) => {
    console.log('[MOCK API] Create service request');
    let data;
    if (config.data instanceof FormData) {
      data = {};
      config.data.forEach((value, key) => {
        data[key] = value;
      });
    } else {
      data = JSON.parse(config.data);
    }
    const newService = createService(data);
    return [200, { data: newService }];
  });

  // Change Service Status
  mock.onPost('provider/services/change-status').reply((config) => {
    console.log('[MOCK API] Change service status request');
    const data = JSON.parse(config.data);
    const updated = changeServiceStatus(data.id, data.status);
    if (updated) {
      return [200, { data: updated }];
    }
    return [404, { message: 'Service not found' }];
  });

  // Get All Services (simple list)
  mock.onGet('services').reply(() => {
    console.log('[MOCK API] Get all services request');
    return [200, { data: { content: mockServices } }];
  });
}
