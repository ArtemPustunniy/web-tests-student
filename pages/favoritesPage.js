import { BasePage } from './basePage.js';

export class FavoritesPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.locator('[data-marker="favorites-title"]');
    this.searchInput = page.locator('[data-marker="favorites-search"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
    this.emptyMessage = page.getByText('В избранном пока пусто', { exact: true });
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

  async search(query) {
    await this.searchInput.fill(query);
  }

  async clearSearch() {
    await this.searchInput.clear();
  }
}
