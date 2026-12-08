import { test, expect } from '../../fixtures/ads.fixture.js';
import { AdsPage } from '../../pages/adsPage.js';

test('при первом открытии избранное гостя пусто', async ({ page }) => {
  const catalog = new AdsPage(page);
  await catalog.open();
  await catalog.openFavorites();

  await expect(catalog.favoritesTitle).toHaveText('Избранное');
  await expect(catalog.empty).toBeVisible();
  await expect(catalog.cards).toHaveCount(0);
});

test('сердечко добавляет карточку с тем же ID и названием', async ({ page, ads }) => {
  const ad = await ads.create();
  const catalog = new AdsPage(page);
  await catalog.open();
  await catalog.search(ad.title);
  await expect(catalog.title(ad)).toHaveText(ad.title);
  await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'false');
  await catalog.toggle(ad);

  await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'true');
  await catalog.openFavorites();
  await expect(catalog.card(ad)).toBeVisible();
  await expect(catalog.title(ad)).toHaveText(ad.title);
});

test('после обновления избранного сохраняются карточка и выбранное сердечко', async ({ page, ads }) => {
  const ad = await ads.create();
  const catalog = new AdsPage(page);
  await catalog.open();
  await catalog.search(ad.title);
  await catalog.toggle(ad);
  await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'true');
  await catalog.openFavorites();
  await expect(catalog.card(ad)).toBeVisible();

  await page.reload();
  await expect(catalog.title(ad)).toHaveText(ad.title);
  await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'true');
});

test('удаление из избранного снимает выбор в каталоге', async ({ page, ads }) => {
  const ad = await ads.create();
  const catalog = new AdsPage(page);
  await catalog.open();
  await catalog.search(ad.title);
  await catalog.toggle(ad);
  await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'true');
  await catalog.openFavorites();
  await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'true');
  await catalog.toggle(ad);

  await expect(catalog.card(ad)).toHaveCount(0);
  await expect(catalog.empty).toBeVisible();
  await expect(catalog.cards).toHaveCount(0);
  await catalog.open();
  await catalog.search(ad.title);
  await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'false');
});

test('поиск без совпадений и очистка поиска возвращают обе карточки', async ({ page, ads }) => {
  const items = [await ads.create(), await ads.create()];
  const catalog = new AdsPage(page);
  await catalog.open();
  for (const ad of items) {
    await catalog.search(ad.title);
    await catalog.toggle(ad);
    await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'true');
  }
  await catalog.openFavorites();
  await expect(catalog.cards).toHaveCount(2);
  await catalog.filterFavorites('Планетарий');

  await expect(catalog.empty).toBeVisible();
  await expect(catalog.cards).toHaveCount(0);
  await catalog.filterFavorites('');
  await expect(catalog.cards).toHaveCount(2);
  for (const ad of items) {
    await expect(catalog.title(ad)).toHaveText(ad.title);
    await expect(catalog.heart(ad)).toHaveAttribute('aria-pressed', 'true');
  }
});
