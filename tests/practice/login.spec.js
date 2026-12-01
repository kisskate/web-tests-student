import { randomUUID } from 'node:crypto';
import { loadCredentials } from '../../configs/environment.js';
import { test, expect } from '../../fixtures/auth.fixture.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await mainPage.open();
  await mainPage.openLogin();

  await loginPopup.submit();

  await expect(loginPopup.emailError).toBeVisible();
  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toBeVisible();
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API открывает профиль с email учебного аккаунта', async ({ authedPage }) => {
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);
  const { email } = loadCredentials();
  await mainPage.open();

  await mainPage.openProfile();

  await expect(profilePage.email).toBeVisible();
  await expect(profilePage.email).toHaveText(email);
});

test('регистрация создаёт профиль с указанным email', async ({ page }) => {
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  const registrationPage = new RegistrationPage(page);
  const profilePage = new ProfilePage(page);
  const user = {
    firstName: 'Анна',
    lastName: 'Иванова',
    email: `ui-practice-${randomUUID()}@example.com`,
    password: `Qa1!${randomUUID()}`,
    birthDate: '2000-05-15',
  };
  await mainPage.open();
  await mainPage.openLogin();
  await loginPopup.openRegistration();

  await registrationPage.register(user);
  await mainPage.openProfile();

  await expect(page).toHaveURL(/\/my\/profile$/);
  await expect(profilePage.email).toBeVisible();
  await expect(profilePage.email).toHaveText(user.email);
});
