import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const photoPath = fileURLToPath(new URL('../assets/test-photo.png', import.meta.url));
export const createPath = '/api/v1/advertisement';

export async function createAd(request, account, data) {
  const response = await request.post(createPath, {
    headers: { Authorization: `Bearer ${account.token}` },
    multipart: {
      ...data,
      photos: { name: 'test-photo.png', mimeType: 'image/png', buffer: await readFile(photoPath) },
    },
  });
  if (response.status() !== 201) {
    throw new Error(`Создание «${data.title}» — ожидался HTTP 201, получен ${response.status()}`);
  }
  return response.json();
}

export async function removeAd(request, account, { id, title }) {
  const options = { params: { id }, headers: { Authorization: `Bearer ${account.token}` } };
  const response = await request.get(createPath, options);
  if (response.status() === 404) return;
  if (!response.ok()) throw new Error(`Проверка объявления ${id} — HTTP ${response.status()}`);
  const ad = await response.json();
  if (ad.id !== id || ad.user_id !== account.user.id || ad.title !== title) {
    throw new Error(`Очистка остановлена для ${id}. Проверьте ID, владельца и название объявления`);
  }
  const deleted = await request.delete(createPath, options);
  if (![204, 404].includes(deleted.status())) {
    throw new Error(`Удаление объявления ${id} — ожидался HTTP 204, получен ${deleted.status()}`);
  }
}
