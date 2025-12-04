// Mock API Setup
// This file initializes axios-mock-adapter when mock mode is enabled
import MockAdapter from 'axios-mock-adapter';
import Vue from 'vue';
import { setupAllHandlers } from '@/mock';

let mockInstance = null;

/**
 * Initialize the Mock API if enabled via environment variable
 * Set VUE_APP_USE_MOCK_API=true in .env.local or .env.mock to enable
 */
export function initMockApi() {
  const useMockApi = process.env.VUE_APP_USE_MOCK_API === 'true';
  
  if (useMockApi) {
    console.log('╔════════════════════════════════════════════╗');
    console.log('║     🎭 MOCK API MODE ENABLED               ║');
    console.log('║     All API requests will be intercepted   ║');
    console.log('╚════════════════════════════════════════════╝');
    
    // Wait for Vue.$http to be available
    if (!Vue.prototype.$http) {
      console.warn('[MOCK API] Vue.$http not initialized yet. Mock setup deferred.');
      return null;
    }
    
    // Create mock adapter
    // { delayResponse: 300 } adds a slight delay to simulate network latency
    mockInstance = new MockAdapter(Vue.prototype.$http, { 
      delayResponse: 300,
      onNoMatch: 'passthrough' // Pass through unmatched requests
    });
    
    // Setup all handlers
    setupAllHandlers(mockInstance);
    
    // Expose for debugging
    window.MOCK_API_ENABLED = true;
    window.mockAdapter = mockInstance;
    
    console.log('[MOCK API] Mock API initialized successfully');
    console.log('[MOCK API] Test credentials: any email with any password');
    
    return mockInstance;
  } else {
    console.log('[MOCK API] Mock API disabled (VUE_APP_USE_MOCK_API !== "true")');
    window.MOCK_API_ENABLED = false;
    return null;
  }
}

/**
 * Reset mock adapter (useful for testing)
 */
export function resetMockApi() {
  if (mockInstance) {
    mockInstance.reset();
  }
}

/**
 * Restore original axios (disable mocking)
 */
export function restoreMockApi() {
  if (mockInstance) {
    mockInstance.restore();
    mockInstance = null;
    window.MOCK_API_ENABLED = false;
  }
}

export default mockInstance;
