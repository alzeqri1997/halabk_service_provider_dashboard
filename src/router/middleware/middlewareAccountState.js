import Vue from 'vue';
import store from '@/store/index';

export default function middlewareAccountState({ to, next }) {
  const loginData = Vue.$cookies.get('login-data', { parseJSON: true });
  if (loginData) {
    return next();
  }
  return next({ name: 'login', params: { lang: to.params.lang } });
}
