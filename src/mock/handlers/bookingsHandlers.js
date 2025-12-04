// Bookings API Handlers
import { getBookings, getBookingById, getServiceBookings } from '../data/bookings';

export default function setupBookingsHandlers(mock) {
  // Get Bookings List
  mock.onGet(/provider\/bookings(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get bookings list request', config.url);
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getBookings(params);
    return [200, { data: result }];
  });

  // Get Service Bookings
  mock.onGet(/provider\/services\/(\d+)\/bookings/).reply((config) => {
    console.log('[MOCK API] Get service bookings request', config.url);
    const serviceId = config.url.match(/provider\/services\/(\d+)\/bookings/)[1];
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getServiceBookings(serviceId, params);
    return [200, { data: result }];
  });

  // Get Booking Details
  mock.onGet(/provider\/bookings\/(\d+)$/).reply((config) => {
    console.log('[MOCK API] Get booking details request', config.url);
    const id = config.url.match(/provider\/bookings\/(\d+)/)[1];
    const booking = getBookingById(id);
    if (booking) {
      return [200, { data: booking }];
    }
    return [404, { message: 'Booking not found' }];
  });
}
