import { BasePage } from './basePage.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('[data-marker="register-form"]');
    this.firstName = this.form.locator('[data-marker="first-name-input"]');
    this.lastName = this.form.locator('[data-marker="last-name-input"]');
    this.email = this.form.locator('[data-marker="email-input"]');
    this.password = this.form.locator('[data-marker="password-input"]');
    this.confirmPassword = this.form.locator('[data-marker="confirm-password-input"]');
    this.birthDate = this.form.locator('[data-marker="birthdate-input"]');
    this.submitButton = this.form.locator('[data-marker="submit-button"]');
  }

  async register({ firstName, lastName, email, password, birthDate }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(password);
    await this.birthDate.fill(birthDate);
    await this.submitButton.click();
    await this.form.waitFor({ state: 'hidden' });
  }
}
