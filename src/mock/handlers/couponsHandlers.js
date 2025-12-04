// Coupons API Handlers
import { 
  getCoupons, 
  getCouponById, 
  createCoupon, 
  stopCoupon,
  getCouponServices,
  getCouponUsage 
} from '../data/coupons';

export default function setupCouponsHandlers(mock) {
  // Get Coupons List
  mock.onGet(/provider\/coupons(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get coupons list request', config.url);
    // Check if it's the services endpoint
    if (config.url.includes('/services')) {
      return [200, { data: getCouponServices() }];
    }
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getCoupons(params);
    return [200, { data: result }];
  });

  // Get Coupon Services (for dropdown)
  mock.onGet('provider/coupons/services').reply(() => {
    console.log('[MOCK API] Get coupon services dropdown');
    return [200, { data: getCouponServices() }];
  });

  // Create Coupon
  mock.onPost('provider/coupons/create').reply((config) => {
    console.log('[MOCK API] Create coupon request');
    const data = JSON.parse(config.data);
    const newCoupon = createCoupon(data);
    return [200, { data: newCoupon }];
  });

  // Get Coupon Usage
  mock.onGet(/provider\/coupons\/(\d+)\/usage/).reply((config) => {
    console.log('[MOCK API] Get coupon usage request', config.url);
    const couponId = config.url.match(/provider\/coupons\/(\d+)\/usage/)[1];
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getCouponUsage(couponId, params);
    return [200, { data: result }];
  });

  // Stop Coupon
  mock.onPost(/provider\/coupons\/(\d+)\/stop/).reply((config) => {
    console.log('[MOCK API] Stop coupon request', config.url);
    const couponId = config.url.match(/provider\/coupons\/(\d+)\/stop/)[1];
    const result = stopCoupon(couponId);
    if (result) {
      return [200, { data: result }];
    }
    return [404, { message: 'Coupon not found' }];
  });

  // Get Coupon Details
  mock.onGet(/provider\/coupons\/(\d+)$/).reply((config) => {
    console.log('[MOCK API] Get coupon details request', config.url);
    const id = config.url.match(/provider\/coupons\/(\d+)/)[1];
    const coupon = getCouponById(id);
    if (coupon) {
      return [200, coupon];
    }
    return [404, { message: 'Coupon not found' }];
  });
}
