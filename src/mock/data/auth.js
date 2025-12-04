// Mock Data - User and Authentication
export const mockUser = {
  id: 1,
  name: 'مزود الخدمة التجريبي',
  name_en: 'Test Service Provider',
  email: 'provider@halabk.test',
  phone: '+966500000000',
  image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  complete_status: 'active',
  provider_type: 'individual',
  status: 'active',
  created_at: '2024-01-15T10:30:00Z',
};

export const mockToken = {
  access_token: 'mock-jwt-token-halabk-provider-2024',
  token_type: 'Bearer',
  expires_in: 86400,
  refresh_token: 'mock-refresh-token-halabk-2024',
};

export const generateLoginResponse = (email) => ({
  data: {
    ...mockUser,
    email: email || mockUser.email,
    token: mockToken,
    complete_status: 'active',
  },
});

export const generateSignupResponse = (data) => ({
  data: {
    ...mockUser,
    name: data.name || mockUser.name,
    email: data.email || mockUser.email,
    phone: data.phone || mockUser.phone,
    token: mockToken,
    complete_status: 'active',
  },
});
