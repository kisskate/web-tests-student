try {
  process.loadEnvFile(new URL('../.env', import.meta.url));
} catch (error) {
  if (error.code !== 'ENOENT') {
    throw error;
  }
}

export const baseURL = process.env.BASE_URL || 'https://testboard.avito.com';

export function loadCredentials() {
  const { E2E_USER_EMAIL: email, E2E_USER_PASSWORD: password } = process.env;
  if (!email || !password) {
    throw new Error('Укажите E2E_USER_EMAIL и E2E_USER_PASSWORD в локальном .env.');
  }

  return { email, password };
}
