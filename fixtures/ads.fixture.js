import { randomUUID } from 'node:crypto';
import { test as base, expect } from './auth.fixture.js';
import { createAd, createPath, removeAd } from '../helpers/advertisements.js';

function newAd() {
  return {
    title: `Велосипед ${randomUUID()}`,
    description: 'Городской велосипед с корзиной',
    price: '1250',
    quantity: '3',
  };
}

export const test = base.extend({
  ads: async ({ request, account }, use) => {
    const created = [];
    function remember(id, data) {
      if (!id) throw new Error(`В ответе создания «${data.title}» отсутствует ID`);
      const ad = { ...data, id };
      created.push(ad);
      return ad;
    }
    try {
      await use({
        remember,
        async create() {
          const data = newAd();
          const result = await createAd(request, account, data);
          return remember(result.id, data);
        },
      });
    } finally {
      const results = await Promise.allSettled(created.map(ad => removeAd(request, account, ad)));
      const errors = results.filter(result => result.status === 'rejected');
      if (errors.length) throw new AggregateError(errors.map(result => result.reason), 'Ошибка очистки объявлений');
    }
  },

  publication: async ({ authedPage, ads }, use) => {
    const data = newAd();
    const requests = [];
    const pending = [];
    const errors = [];
    function track(request) {
      if (request.method() !== 'POST' || new URL(request.url()).pathname !== createPath) return;
      requests.push(request.url());
      pending.push(request.response().then(async response => {
        if (!response || response.status() !== 201) {
          throw new Error(`Публикация — ожидался HTTP 201, получен ${response?.status() ?? 'обрыв соединения'}`);
        }
        const { id } = await response.json();
        ads.remember(id, data);
      }).catch(error => errors.push(error)));
    }
    authedPage.on('request', track);
    try {
      await use({ data, requests });
    } finally {
      authedPage.off('request', track);
      await Promise.all(pending);
      if (errors.length) throw errors[0];
    }
  },
});

export { expect };
