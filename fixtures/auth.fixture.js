import { test as base, expect } from '@playwright/test';
import { loadCredentials } from '../configs/environment.js';
import { applyAuthToLocalStorage, login } from '../helpers/auth.js';

export const test = base.extend({
  account: async ({ request }, use) => {
    const auth = await login(request, loadCredentials());
    if (!auth.user.id) throw new Error('В ответе входа отсутствует ID пользователя');
    await use(auth);
  },

  authedPage: async ({ account, page, baseURL }, use) => {
    await applyAuthToLocalStorage(page, baseURL, account);
    await use(page);
  },
});

export { expect };
