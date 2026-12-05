import { BasePage } from './basePage.js';

export class CreateAdvertisementPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('[data-marker="create-ad-form"]');
    this.titleInput = page.locator('[data-marker="title-input"]');
    this.descriptionInput = page.locator('[data-marker="description-input"]');
    this.priceInput = page.locator('[data-marker="price-input"]');
    this.photoInput = page.locator('[data-marker="photo-input"]');
    this.photoPreview = page.locator('[data-marker^="new-photo-preview-"]');
    this.quantityToggle = page.locator('[data-marker="quantity-toggle"]');
    this.quantityInput = page.locator('[data-marker="quantity-input"]');
    this.submitButton = page.locator('[data-marker="submit-button"]');
    this.titleError = page.locator('[data-marker="title-error"]');
    this.descriptionError = page.locator('[data-marker="description-error"]');
    this.photoError = page.locator('[data-marker="photo-error"]');
    this.priceError = page.locator('[data-marker="price-error"]');
    this.quantityError = page.locator('[data-marker="quantity-error"]');
  }

  async fill(data) {
    await this.titleInput.fill(data.title);
    await this.descriptionInput.fill(data.description);
    if (data.price !== undefined) await this.priceInput.fill(String(data.price));
    if (data.photoPath) await this.photoInput.setInputFiles(data.photoPath);
    if (data.quantity !== undefined) {
      await this.quantityToggle.click();
      await this.quantityInput.fill(String(data.quantity));
    }
  }

  async submit() {
    await this.submitButton.click();
  }
}
