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
    this.passwordInput = page.getByRole("textbox", { name: "パスワード" });
    this.loginButton = page.getByRole("button", { name: "ログイン" });
    this.forgotPasswordLink = page.getByRole("link", { name: "パスワードを忘れた方" });

    // --- Bổ sung các locator báo lỗi còn thiếu ở đây ---
    this.emailErrorMsg = page.getByText("メール/IDは空欄にできません。");
    this.passwordErrorMsg = page.getByText("パスワードは空欄にできません。");
    this.toastErrorMsg = page.getByText("メールアドレス・ID");
  }
  // --- Actions ---
  async goto() {
    await this.page.goto(loginData.baseUrl);
  }

  async login(email, password) {
    // Dùng undefined để vẫn nhận giá trị chuỗi rỗng ''
    if (email !== undefined) {
      await this.emailInput.fill(email);
    }
    if (password !== undefined) {
      await this.passwordInput.fill(password);
    }
    await this.loginButton.click();
  }

  // --- Assertions ---
  async verifyEmailError(expectedMessage) {
    await expect(this.emailErrorMsg).toHaveText(expectedMessage);
  }

  async verifyPasswordError(expectedMessage) {
    await expect(this.passwordErrorMsg).toHaveText(expectedMessage);
  }

  async verifyToastError(expectedMessage) {
    await expect(this.toastErrorMsg).toHaveText(expectedMessage);
  }
}
