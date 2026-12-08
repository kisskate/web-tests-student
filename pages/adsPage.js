import { MainPage } from './mainPage.js';

export class AdsPage extends MainPage {
  constructor(page) {
    super(page);
    this.cards = page.locator('[data-marker="advertisement-card"], [data-marker="advertisement-row"]');
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.favoritesLink = page.locator('[data-marker="favorites-link-guest"]');
    this.favoritesTitle = page.locator('[data-marker="favorites-title"]');
    this.empty = page.getByRole('heading', { name: 'В избранном пока пусто', exact: true });
    this.favoritesSearch = page.locator('[data-marker="favorites-search"]');
    this.myAdsLink = page.locator('[data-marker="my-ads-link"]');
    this.myTitles = page.locator('[data-marker="my-ad-card-title"]');
  }

  card({ id }) {
    return this.cards.filter({ has: this.page.locator(`a[href="/advertisements/${id}"]`) });
  }

  title(ad) {
    return this.card(ad).getByRole('heading');
  }

  heart(ad) {
    return this.card(ad).locator('[data-marker="favorite-button"]');
  }

  async toggle(ad) {
    await this.heart(ad).click();
  }

  async openFavorites() {
    await this.favoritesLink.click();
    await this.favoritesTitle.waitFor();
  }

  async search(title) {
    await this.loginButton.or(this.userMenuButton).waitFor({ state: 'visible' });
    await this.searchInput.fill(title);
    await this.page.getByText(`«${title}»:`, { exact: true }).waitFor({ timeout: 15000 });
    await this.result(title).waitFor({ timeout: 15000 });
  }

  async filterFavorites(text) {
    await this.favoritesSearch.fill(text);
  }

  async openMyAds() {
    await this.openProfile();
    await this.page.waitForURL('**/my/profile');
    await this.myAdsLink.click();
  }

  async openResult(title) {
    await this.result(title).click();
  }

  result(title) {
    return this.cards.getByRole('heading', { name: title, exact: true });
  }
}
