// Central Mock Handlers Registry
import setupAuthHandlers from './handlers/authHandlers';
import setupDashboardHandlers from './handlers/dashboardHandlers';
import setupProfileHandlers from './handlers/profileHandlers';
import setupServicesHandlers from './handlers/servicesHandlers';
import setupBookingsHandlers from './handlers/bookingsHandlers';
import setupCouponsHandlers from './handlers/couponsHandlers';
import setupFinancialHandlers from './handlers/financialHandlers';
import setupReviewsHandlers from './handlers/reviewsHandlers';
import setupHalabikHandlers from './handlers/halabikHandlers';
import setupUtilityHandlers from './handlers/utilityHandlers';

export function setupAllHandlers(mock) {
  console.log('[MOCK API] Setting up all handlers...');
  
  // Register all handlers
  setupAuthHandlers(mock);
  setupDashboardHandlers(mock);
  setupProfileHandlers(mock);
  setupServicesHandlers(mock);
  setupBookingsHandlers(mock);
  setupCouponsHandlers(mock);
  setupFinancialHandlers(mock);
  setupReviewsHandlers(mock);
  setupHalabikHandlers(mock);
  setupUtilityHandlers(mock);
  
  console.log('[MOCK API] All handlers registered successfully');
}
