import { BasePage } from "./basePage.js";

export class MainPage extends BasePage {
    constructor(page) {
        super(page);
    }
    async openLogin() {
        await this.page.locator('[data-marker="login-button-desktop"]').click();
    }
    async openProfile() {
        await this.page.locator('[data-marker="user-menu-button"]').click();
        await this.page.locator('[data-marker="profile-link"]').click();
    }
}