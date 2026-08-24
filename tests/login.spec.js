import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { loginData } from "../test-data/loginData";

test.describe("Login & Authentication Tests", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // UI test case: test hiển thị của form
  test("Case 1: Test hiển thị của form login", async ({ page }) => {
    await expect(loginPage.accountInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  /** Validation test case
   * Validate email field
   */
  test("Case 2: Test nhập email là chữ", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.alphabet);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.alphabet,
    );
  });

  test("Case 3: Test nhập email là số", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.numeric);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.numeric,
    );
  });

  test("Case 4: Test nhập email là ký tự đặc biệt", async ({ page }) => {
    await loginPage.accountInput.fill(
      loginData.validateEmail.specialCharacters,
    );
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.specialCharacters,
    );
  });

  test("Case 5: Test nhập email có khoảng trắng ở đầu cuối", async ({
    page,
  }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.spaceBeginEnd);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.spaceBeginEnd,
    );
  });

  test("Case 6: Test nhập email có khoảng trắng ở giữa", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.spaceBetween);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.spaceBetween,
    );
  });

  test("Case 7: Test nhập email không có ký tự @", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.missingAt);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.missingAt,
    );
  });

  test("Case 8: Test nhập email không có miền", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.missingDomain);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.missingDomain,
    );
  });

  test("Case 9: Test nhập email không username", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.missingLocalPart);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.missingLocalPart,
    );
  });

  test("Case 10: Test nhập email có 2 ký tự @", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.duplicateAt);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.duplicateAt,
    );
  });

  test("Case 11: Test nhập email có miền không hợp lệ", async ({ page }) => {
    await loginPage.accountInput.fill(loginData.validateEmail.invalidDomain);
    await expect(loginPage.accountInput).toHaveValue(
      loginData.validateEmail.invalidDomain,
    );
  });

  /**
   * Validate password field
   */
  test("Case 12: Test nhập password là chữ", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.alphabet);
    await expect(loginPage.passwordInput).toHaveValue(
      loginData.validatePassword.alphabet,
    );
  });

  test("Case 13: Test nhập password là số", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.numeric);
    await expect(loginPage.passwordInput).toHaveValue(
      loginData.validatePassword.numeric,
    );
  });

  test("Case 14: Test nhập password có ký tự đặc biệt", async ({ page }) => {
    await loginPage.passwordInput.fill(
      loginData.validatePassword.specialCharacters,
    );
    await expect(loginPage.passwordInput).toHaveValue(
      loginData.validatePassword.specialCharacters,
    );
  });

  test("Case 15: Test nhập password có khoảng trắng ở đầu cuối", async ({
    page,
  }) => {
    await loginPage.passwordInput.fill(
      loginData.validatePassword.spaceBeginEnd,
    );
    await expect(loginPage.passwordInput).toHaveValue(
      loginData.validatePassword.spaceBeginEnd,
    );
  });

  test("Case 16: Test nhập password có khoảng trắng", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.space);
    await expect(loginPage.passwordInput).toHaveValue(
      loginData.validatePassword.space,
    );
  });

  test("Case 17: Test nhập password quá dài", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.longPassword);
    await expect(loginPage.passwordInput).toHaveValue(
      loginData.validatePassword.longPassword,
    );
  });

  // Business test case: test business logic
  test("Case 18: Để trống email", async ({ page }) => {
    await loginPage.login(
      loginData.validateEmail.emptyEmail,
      loginData.credentials.password,
    );
    await loginPage.verifyAccountError(loginData.messages.accountRequired);
  });

  test("Case 19: Để trống mật khẩu", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.account,
      loginData.validatePassword.emptyPassword,
    );
    await loginPage.verifyPasswordError(loginData.messages.passwordRequired);
  });

  test("Case 20: Để trống email và mật khẩu", async ({ page }) => {
    await loginPage.login(
      loginData.validateEmail.emptyEmail,
      loginData.validatePassword.emptyPassword,
    );
    await loginPage.verifyAccountError(loginData.messages.accountRequired);
    await loginPage.verifyPasswordError(loginData.messages.passwordRequired);
  });

  test("Case 21: Nhập sai email", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.wrongEmail,
      loginData.credentials.password,
    );
    await expect(
      page
        .getByRole("listitem")
        .filter({ hasText: loginData.messages.invalidCredentials }),
    ).toBeVisible();
  });

  test("Case 22: Đăng nhập sai password", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.account,
      loginData.credentials.wrongPassword,
    );
    await expect(
      page
        .getByRole("listitem")
        .filter({ hasText: loginData.messages.invalidCredentials }),
    ).toBeVisible();
  });

  test("Case 23: Đăng nhập sai cả email và password", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.wrongEmail,
      loginData.credentials.wrongPassword,
    );
    await expect(
      page
        .getByRole("listitem")
        .filter({ hasText: loginData.messages.invalidCredentials }),
    ).toBeVisible();
    // await loginPage.verifyToastError(loginData.messages.invalidCredentials);
  });

  test("Case 24: Đăng nhập thành công với email", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.account,
      loginData.credentials.password,
    );

    // Xác nhận đã chuyển hướng vào trang Admin thành công
    await expect(
      page
        .getByRole("listitem")
        .filter({ hasText: loginData.credentials.textLoginSuccess }),
    ).toBeVisible();
  });

  test("Case 25: Đăng nhập thành công với ID", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.accountId,
      loginData.credentials.password,
    );

    // Xác nhận đã chuyển hướng vào trang Admin thành công
    await expect(
      page
        .getByRole("listitem")
        .filter({ hasText: loginData.credentials.textLoginSuccess }),
    ).toBeVisible();
  });

  test("Case 26: Kiểm tra khi click hyperlink Forgot password", async ({
    page,
  }) => {
    await page
      .getByRole("link", { name: loginData.items.forgotPassword })
      .click();
    await expect(
      page.getByText(loginData.forgotPasswordScreen.title, { exact: true }),
    ).toBeVisible();
  });
});
