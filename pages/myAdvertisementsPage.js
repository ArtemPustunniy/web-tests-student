import { BasePage } from './basePage.js';

export class MyAdvertisementsPage extends BasePage {
  constructor(page) {
    super(page);
    this.cards = page.locator('[data-marker="my-ad-card"]');
  }

  cardByTitle(title) {
    return this.cards.filter({ has: this.page.locator('[data-marker="my-ad-card-title"]', { hasText: title }) });
  }

  titleInCard(title) {
    return this.cardByTitle(title).locator('[data-marker="my-ad-card-title"]');
  }
}
