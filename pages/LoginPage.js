import { expect } from "@playwright/test";
import { loginData } from "../test-data/loginData";

export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Form Inputs & Links
    this.emailInput = page.getByRole("textbox", {
      name: loginData.items.email,
    });
    this.passwordInput = page.getByRole("textbox", {
      name: loginData.items.password,
    });
    this.loginButton = page.getByRole("button", {
      name: loginData.items.loginButton,
    });
    this.forgotPasswordLink = page.getByRole("link", {
      name: loginData.items.forgotPassword,
    });

    // --- message errors ---
    this.emailErrorMsg = page.getByText(loginData.messages.emailRequired);
    this.passwordErrorMsg = page.getByText(loginData.messages.passwordRequired);
    this.toastErrorMsg = page.getByText(loginData.messages.invalidCredentials);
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
