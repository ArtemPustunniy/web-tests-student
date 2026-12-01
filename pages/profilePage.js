import { BasePage } from "./basePage.js";

export class ProfilePage extends BasePage {
    constructor(page) {
        super(page);
    }
    email(email) {
        return this.page.getByText(email, { exact: true });
    }
}