import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadEnvFile } from 'node:process';

const envPath = fileURLToPath(new URL('../.env', import.meta.url));

if (existsSync(envPath)) {
    loadEnvFile(envPath);
}

export const baseURL = process.env.BASE_URL;

if (!baseURL?.trim()) {
    throw new Error('Заполните BASE_URL в .env');
}

export function loadCredentials() {
    const email = process.env.E2E_USER_EMAIL;
    const password = process.env.E2E_USER_PASSWORD;

    if (!email?.trim() || !password) {
        throw new Error('Заполните E2E_USER_EMAIL и E2E_USER_PASSWORD в .env');
    }

    return { email, password };
}