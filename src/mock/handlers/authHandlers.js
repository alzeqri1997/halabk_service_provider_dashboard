// Auth API Handlers
import { generateLoginResponse, generateSignupResponse, mockToken } from '../data/auth';

export default function setupAuthHandlers(mock) {
  // Login
  mock.onPost('login').reply((config) => {
    console.log('[MOCK API] Login request');
    const data = JSON.parse(config.data);
    
    // Simple validation - accept any email with password 'password123' or 'test123'
    if (data.email && (data.password === 'password123' || data.password === 'test123' || data.password)) {
      return [200, { data: generateLoginResponse(data.email).data }];
    }
    return [401, { message: 'Invalid credentials', code: 'invalid_credentials' }];
  });

  // Provider Signup
  mock.onPost('provider/signup').reply((config) => {
    console.log('[MOCK API] Signup request');
    const data = JSON.parse(config.data);
    return [200, { data: generateSignupResponse(data).data }];
  });

  // Refresh Token
  mock.onPost('refresh').reply(() => {
    console.log('[MOCK API] Refresh token request');
    return [200, { data: { ...mockToken, token: mockToken.access_token } }];
  });

  // Forget Password
  mock.onPost('forget-password').reply(() => {
    console.log('[MOCK API] Forget password request');
    return [200, { data: { message: 'Reset code sent' } }];
  });

  // Resend Code
  mock.onPost('resend-code').reply(() => {
    console.log('[MOCK API] Resend code request');
    return [200, { data: { message: 'Code resent' } }];
  });

  // Confirm Code
  mock.onPost('confirm-code').reply(() => {
    console.log('[MOCK API] Confirm code request');
    return [200, { data: 'mock-reset-token-12345' }];
  });

  // Reset Password
  mock.onPost('reset-password').reply(() => {
    console.log('[MOCK API] Reset password request');
    return [200, { data: { message: 'Password reset successfully' } }];
  });

  // Verify Account
  mock.onPost('verify-account').reply(() => {
    console.log('[MOCK API] Verify account request');
    return [200, { data: { message: 'Account verified' } }];
  });

  // Resend Verify
  mock.onPost('resent-verify').reply(() => {
    console.log('[MOCK API] Resend verify request');
    return [200, { data: { message: 'Verification code resent' } }];
  });

  // Provider Resend Information
  mock.onPost('provider/resend-information').reply(() => {
    console.log('[MOCK API] Resend information request');
    return [200, { data: { message: 'Information resent' } }];
  });

  // Change Password
  mock.onPost('user/profile/change-password').reply(() => {
    console.log('[MOCK API] Change password request');
    return [200, { data: { message: 'Password changed' } }];
  });
}
