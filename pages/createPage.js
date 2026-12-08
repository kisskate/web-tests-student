import { BasePage } from './basePage.js';

export class CreatePage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('[data-marker="create-ad-form"]');
    this.title = this.form.locator('[data-marker="title-input"]');
    this.description = this.form.locator('[data-marker="description-input"]');
    this.price = this.form.locator('[data-marker="price-input"]');
    this.toggle = this.form.locator('[data-marker="quantity-toggle"]');
    this.quantity = this.form.locator('[data-marker="quantity-input"]');
    this.photo = this.form.locator('[data-marker="photo-input"]');
    this.preview = this.form.locator('[data-marker="new-photo-preview-0"] img');
    this.submit = this.form.locator('[data-marker="submit-button"]');
    this.loginHeading = page.getByRole('heading', { name: 'Вход в аккаунт', exact: true });
  }

  async open() {
    await super.open('/advertisements/create');
  }

  async fill(data, photoPath) {
    await this.title.fill(data.title);
    await this.description.fill(data.description);
    await this.price.fill(data.price);
    await this.toggle.click();
    await this.quantity.fill(data.quantity);
    await this.photo.setInputFiles(photoPath);
    await this.preview.waitFor();
  }

  async publish() {
    await this.submit.click();
  }

  error(field) {
    return this.form.locator(`[data-marker="${field}-error"]`);
  }
}
