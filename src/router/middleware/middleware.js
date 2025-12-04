import store from '@/store/index';
import Vue from 'vue';
export default function middleware({ to, next }) {
  let loginRoutes = [
    'login',
    'signup',
    'forgot-password',
    'reset-password',
    'validate-email',
    'verify-email',
  ];
  let loginData = Vue.$cookies.get('login-data', { parseJSON: true });
  if (loginData) {
    return next();
  } else {
    if (!loginRoutes.includes(to.name))
      return next({ name: 'login', params: { lang: to.params.lang } });
    else return next();
  }
}
