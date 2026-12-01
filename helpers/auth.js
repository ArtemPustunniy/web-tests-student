import { baseURL } from '../configs/environment.js';

export async function login(request, credentials) {
    const res = await request.post('/api/v1/auth/login', {
        data: credentials
    });
    if (!res.ok()) {
        throw new Error('Ошибка входа: ' + res.status());
    }
    return res.json();
}

export async function applyAuthToLocalStorage(page, auth) {
  const { token, user } = auth;

  if (!token || !user) {
    throw new Error('В ответе API-входа нет token или user');
  }

  await page.addInitScript(({ origin, token, user }) => {
    if (location.origin !== origin) return;

    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    localStorage.setItem(
      'auth-storage',
      JSON.stringify({ state: { user, token }, version: 0 }),
    );
  }, { origin: new URL(baseURL).origin, token, user });
}