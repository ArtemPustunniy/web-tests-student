import { test as base, expect } from '@playwright/test';
import { loadCredentials } from "../configs/environment.js";
import { login, applyAuthToLocalStorage } from '../helpers/auth.js';
import { createAdvertisement, deleteOwnedAdvertisement } from '../helpers/advertisements.js';
import { clearRecentlyViewed } from '../helpers/recentlyViewed.js';

export const test = base.extend({
    authSession: async ({ request }, use) => {
        await use(await login(request, loadCredentials()));
    },
    authedPage: async ({ page, authSession }, use) => {
        const auth = authSession;
        await applyAuthToLocalStorage(page, auth);
        await use(page);
    },
    authedRecentlyViewedPage: async ({ request, page, authSession }, use) => {
        await clearRecentlyViewed(request, authSession);
        await applyAuthToLocalStorage(page, authSession);
        await use(page);
        await clearRecentlyViewed(request, authSession);
    },
    adManager: async ({ request, authSession }, use) => {
        const ids = [];
        const manager = {
            async create(overrides = {}) {
                const advertisement = await createAdvertisement(request, authSession, overrides);
                ids.push(advertisement.id);
                return advertisement;
            },
        };

        await use(manager);

        const cleanupErrors = [];
        for (const id of ids.reverse()) {
            try {
                await deleteOwnedAdvertisement(request, authSession, id);
            } catch (error) {
                cleanupErrors.push(error.message);
            }
        }
        if (cleanupErrors.length) {
            throw new Error(`Advertisement cleanup failed:\n${cleanupErrors.join('\n')}`);
        }
    },
});
export { expect };
