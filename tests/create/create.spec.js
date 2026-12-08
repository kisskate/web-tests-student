import { test, expect } from '../../fixtures/ads.fixture.js';
import { photoPath } from '../../helpers/advertisements.js';
import { CreatePage } from '../../pages/createPage.js';
import { AdsPage } from '../../pages/adsPage.js';
import { AdDetailsPage } from '../../pages/adDetailsPage.js';

test('публикация объявления и проверка в профиле, поиске и карточке', async ({ authedPage, publication }) => {
  const form = new CreatePage(authedPage);
  const ads = new AdsPage(authedPage);
  const details = new AdDetailsPage(authedPage);
  const { data } = publication;
  await form.open();
  await form.fill(data, photoPath);
  await form.publish();

  await expect(authedPage).toHaveURL(/\/my\/advertisements$/, { timeout: 15000 });
  expect(publication.requests, 'Форма должна отправить один запрос создания').toHaveLength(1);
  await ads.openMyAds();
  await expect(ads.myTitles.filter({ hasText: data.title })).toHaveText(data.title);

  await ads.open();
  await ads.search(data.title);
  await expect(ads.result(data.title)).toBeVisible();
  await ads.openResult(data.title);

  await expect(details.title).toHaveText(data.title);
  await expect(details.description).toHaveText(data.description);
  await expect(details.price).toHaveText(`${Number(data.price).toLocaleString('ru-RU')} ₽`);
  await expect(details.quantity).toHaveText(`В наличии ${data.quantity} шт.`);
  const photo = details.photo(data.title);
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate(img => img.naturalWidth), {
    message: 'Фотография в карточке должна загрузиться',
  }).toBeGreaterThan(0);
});

test('пустая форма остаётся открытой и показывает три ошибки', async ({ authedPage, publication }) => {
  const form = new CreatePage(authedPage);
  await form.open();
  await form.publish();

  await expect(form.form).toBeVisible();
  for (const [field, message] of [
    ['title', 'Введите название объявления'],
    ['description', 'Добавьте описание'],
    ['photo', 'Загрузите хотя бы одну фотографию'],
  ]) {
    await expect(form.error(field)).toBeVisible();
    await expect(form.error(field)).toHaveText(message);
  }
  expect(publication.requests, 'Пустая форма не должна отправлять запрос создания').toEqual([]);
});

for (const scenario of [
  { name: 'цена выше лимита', field: 'price', value: '1000001', error: 'Цена не должна превышать 1 000 000 ₽' },
  { name: 'количество выше лимита', field: 'quantity', value: '101', error: 'Количество не должно превышать 100' },
]) {
  test(scenario.name, async ({ authedPage, publication }) => {
    const form = new CreatePage(authedPage);
    const data = { ...publication.data, [scenario.field]: scenario.value };
    await form.open();
    await form.fill(data, photoPath);
    await form.publish();

    await expect(form.error(scenario.field)).toBeVisible();
    await expect(form.error(scenario.field)).toHaveText(scenario.error);
    await expect(form.title).toHaveValue(data.title);
    await expect(form.description).toHaveValue(data.description);
    await expect(form.price).toHaveValue(data.price);
    await expect(form.quantity).toHaveValue(data.quantity);
    await expect(form.preview).toBeVisible();
    expect(publication.requests, 'При ошибке валидации POST создания должен отсутствовать').toEqual([]);
  });
}

test('гость при открытии формы попадает на страницу входа', async ({ page }) => {
  const form = new CreatePage(page);
  await form.open();
  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(form.loginHeading).toBeVisible();
});
