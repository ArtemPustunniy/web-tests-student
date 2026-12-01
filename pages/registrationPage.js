import { BasePage } from './basePage.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstName = page.locator('[data-marker="first-name-input"]');
    this.lastName = page.locator('[data-marker="last-name-input"]');
    this.email = page.locator('[data-marker="email-input"]');
    this.password = page.locator('[data-marker="password-input"]');
    this.confirmPassword = page.locator('[data-marker="confirm-password-input"]');
    this.birthdate = page.locator('[data-marker="birthdate-input"]');
    this.submitButton = page.locator('[data-marker="submit-button"]');
  }

  async register({ firstName, lastName, email, password, birthdate }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(password);
    await this.birthdate.fill(birthdate);
    await this.submitButton.click();
  }
}
