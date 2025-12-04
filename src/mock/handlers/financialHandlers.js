// Financial API Handlers
import { getFinancials, getInvoice, getProfits } from '../data/financial';

export default function setupFinancialHandlers(mock) {
  // Get Financial Records
  mock.onGet(/provider\/financials(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get financials request', config.url);
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getFinancials(params);
    return [200, { data: result }];
  });

  // Get Invoice/Receipt
  mock.onGet(/provider\/invoice\/financial\/(\d+)$/).reply((config) => {
    console.log('[MOCK API] Get invoice request', config.url);
    const id = config.url.match(/provider\/invoice\/financial\/(\d+)/)[1];
    const invoice = getInvoice(id);
    if (invoice) {
      return [200, { data: invoice }];
    }
    return [404, { message: 'Invoice not found' }];
  });

  // Get Profits
  mock.onGet(/provider\/profits(\?.*)?$/).reply((config) => {
    console.log('[MOCK API] Get profits request', config.url);
    const url = new URL(config.url, 'http://localhost');
    const params = Object.fromEntries(url.searchParams);
    const result = getProfits(params);
    return [200, { data: result }];
  });
}
