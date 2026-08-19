import { expect } from "@playwright/test";
import { loginData } from "../test-data/loginData";

export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Form Inputs & Links
    this.emailInput = page.getByRole("textbox", { name: "メール/ID" });
    this.passwordInput = page.getByRole("textbox", { name: "パスワード入力" });
    this.loginButton = page.getByRole("button", { name: "ログイン" });
    this.forgotPasswordLink = page.getByRole("link", {
      name: "パスワードを忘れた方",
    });
  }

  // --- Actions ---
  async goto() {
    await this.page.goto(loginData.baseUrl);
  }

  async login(email, password) {
    if (email !== undefined) {
      await this.emailInput.fill(email);
    }
    if (password !== undefined) {
      await this.passwordInput.fill(password);
    }
    await this.loginButton.click();
  }
}
