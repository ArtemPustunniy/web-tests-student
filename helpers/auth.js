export async function login(request, credentials) {
  const response = await request.post('/api/v1/auth/login', { data: credentials });
  if (!response.ok()) {
    throw new Error(`API login failed with status ${response.status()}: ${await response.text()}`);
  }

  const auth = await response.json();
  if (!auth.user || !auth.token) {
    throw new Error('API login response does not contain user and token');
  }
  return auth;
}

export async function applyAuthToLocalStorage(page, auth) {
  await page.addInitScript(({ user, token }) => {
    localStorage.setItem('auth-storage', JSON.stringify({
      state: { user, token },
      version: 0,
    }));
    localStorage.setItem('auth_user', JSON.stringify(user));
    localStorage.setItem('auth_token', token);
  }, auth);

  await page.goto('/', { waitUntil: 'domcontentloaded' });
}
