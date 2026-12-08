import { BasePage } from './basePage.js';

export class AdvertisementPage extends BasePage {
    async openById(id) {
        await this.open(`/advertisements/${id}`);
    }
}
