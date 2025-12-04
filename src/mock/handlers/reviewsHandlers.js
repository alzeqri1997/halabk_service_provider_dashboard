// Reviews API Handlers
import { getReviews, deleteReview } from '../data/reviews';

export default function setupReviewsHandlers(mock) {
  // Get Reviews List
  mock.onGet(/provider\/reviews(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get reviews request', config.url);
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getReviews(params);
    return [200, { data: result }];
  });

  // Delete Review
  mock.onDelete(/provider\/reviews\/(\d+)$/).reply((config) => {
    console.log('[MOCK API] Delete review request', config.url);
    const id = config.url.match(/provider\/reviews\/(\d+)/)[1];
    const deleted = deleteReview(id);
    if (deleted) {
      return [200, { data: { message: 'Review deleted' } }];
    }
    return [404, { message: 'Review not found' }];
  });
}
