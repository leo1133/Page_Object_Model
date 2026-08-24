import { expect } from "@playwright/test";
import { loginData } from "../test-data/loginData";

export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Form Inputs & Links
    this.accountInput = page.getByRole("textbox", {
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
    this.accountErrorMsg = page.getByText(loginData.messages.accountRequired);
    this.passwordErrorMsg = page.getByText(loginData.messages.passwordRequired);
    this.toastErrorMsg = page.getByText(loginData.messages.invalidCredentials);
  }
  // --- Actions ---
  async goto() {
    await this.page.goto(loginData.url);
  }

  async login(account, password) {
    // Dùng undefined để vẫn nhận giá trị chuỗi rỗng ''
    if (account !== undefined) {
      await this.accountInput.fill(account);
    }
    if (password !== undefined) {
      await this.passwordInput.fill(password);
    }
    await this.loginButton.click();
  }

  // --- Assertions ---
  async verifyAccountError(expectedMessage) {
    await expect(this.accountErrorMsg).toHaveText(expectedMessage);
  }

  async verifyPasswordError(expectedMessage) {
    await expect(this.passwordErrorMsg).toHaveText(expectedMessage);
  }

  async verifyToastError(expectedMessage) {
    const toast = this.page
      .getByRole(loginData.showToastMgs.msg)
      .filter({ hasText: loginData.messages.invalidCredentials });
    await expect(toast).toBeVisible();
    await expect(toast).toBeHidden({ timeout: 5000 });
  }
  async verifyLoginSuccess(expectedMessage) {
    await expect(this.page).toHaveURL(process.env.BASE_URL + "/");
    await expect(this.page).toHaveTitle(expectedMessage);
  }
}
