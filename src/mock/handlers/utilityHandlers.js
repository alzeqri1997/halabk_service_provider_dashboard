// Utilities API Handlers (Skills, Sections, Applicants, Filters, File Upload)
import { 
  mockSkills, 
  mockSections, 
  getApplicants, 
  getApplicantById,
  getFilterData 
} from '../data/utilities';

export default function setupUtilityHandlers(mock) {
  // Get Skills
  mock.onGet('skills').reply(() => {
    console.log('[MOCK API] Get skills request');
    return [200, { data: { content: mockSkills } }];
  });

  // Get Sections
  mock.onGet('sections').reply(() => {
    console.log('[MOCK API] Get sections request');
    return [200, { data: { content: mockSections } }];
  });

  // Get Applicants
  mock.onGet(/jobs\/applicants(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get applicants request', config.url);
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getApplicants(params);
    return [200, { data: result }];
  });

  // Get Applicant Details
  mock.onGet(/jobs\/applicants\/(\d+)$/).reply((config) => {
    console.log('[MOCK API] Get applicant details request', config.url);
    const id = config.url.match(/jobs\/applicants\/(\d+)/)[1];
    const applicant = getApplicantById(id);
    if (applicant) {
      return [200, { data: applicant }];
    }
    return [404, { message: 'Applicant not found' }];
  });

  // Get Filter Data
  mock.onGet(/provider\/filters(\?.*)?$/).reply(() => {
    console.log('[MOCK API] Get filter data request');
    return [200, { data: getFilterData() }];
  });

  // File Upload - Returns mock URL
  mock.onPost('upload-files').reply((config) => {
    console.log('[MOCK API] File upload request');
    // Generate a mock file URL
    const timestamp = Date.now();
    const mockFileUrl = `https://mock.halabk.com/uploads/file_${timestamp}.jpg`;
    return [200, { data: mockFileUrl }];
  });

  mock.onPost('/upload-files').reply((config) => {
    console.log('[MOCK API] File upload request (with slash)');
    const timestamp = Date.now();
    const mockFileUrl = `https://mock.halabk.com/uploads/file_${timestamp}.jpg`;
    return [200, { data: mockFileUrl }];
  });

  // File Download (mock - returns a blob-like response)
  mock.onGet(/file\/download\/(.+)$/).reply((config) => {
    console.log('[MOCK API] File download request', config.url);
    // Return empty blob for mock
    return [200, new Blob(['Mock file content'], { type: 'application/octet-stream' })];
  });

  // Jobs change state (from coupons actions)
  mock.onPut(/jobs\/(\d+)\/change-state/).reply((config) => {
    console.log('[MOCK API] Job change state request');
    return [200, { data: { message: 'State changed' } }];
  });
}
