import { BasePage } from './basePage.js';

export class CatalogPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
  }

  cardByTitle(title) {
    return this.cards.filter({ has: this.page.locator('[data-marker="ad-card-title"]', { hasText: title }) });
  }

  titleInCard(title) {
    return this.cardByTitle(title).locator('[data-marker="ad-card-title"]');
  }

  favoriteButton(title) {
    return this.cardByTitle(title).locator('[data-marker="favorite-button"]');
  }

  async search(title) {
    await this.searchInput.fill(title);
    await this.searchInput.press('Enter');
  }

  async openCard(title) {
    await this.cardByTitle(title).locator('a').click();
  }
}
