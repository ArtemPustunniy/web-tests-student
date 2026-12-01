import { BasePage } from "./basePage.js";

export class LoginPopupPage extends BasePage {
    constructor(page) {
        super(page);
        this.emailError = page.locator('[data-marker="email-error"]');
        this.passwordError = page.locator('[data-marker="password-error"]');
    }
    async submit() {
        await this.page.locator('[data-marker="login-submit-button"]').click();
    }
    async openRegistration() {
        await this.page.locator('[data-marker="login-modal-register-link"]').click();
    }
}
