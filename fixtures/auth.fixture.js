import { test as base, expect } from '@playwright/test';
import { applyAuthToLocalStorage, login } from '../helpers/auth.js';
import { createAdvertisement, deleteOwnedAdvertisement } from '../helpers/advertisements.js';
import { loadCredentials } from '../configs/environment.js';

export const test = base.extend({
  authSession: async ({ request }, use) => {
    await use(await login(request, loadCredentials()));
  },

  authedPage: async ({ page, authSession }, use) => {
    const auth = authSession;
    await applyAuthToLocalStorage(page, auth);
    await use(page);
  },

  adManager: async ({ request, authSession }, use) => {
    const advertisementIds = [];
    const manager = {
      track(id) {
        if (id && !advertisementIds.includes(id)) advertisementIds.push(id);
      },
      async create(data) {
        const advertisement = await createAdvertisement(request, authSession, data);
        advertisementIds.push(advertisement.id);
        return advertisement;
      },
    };

    await use(manager);

    const cleanupErrors = [];
    for (const id of advertisementIds.reverse()) {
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
