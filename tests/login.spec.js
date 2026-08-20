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
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  /** Validation test case
   * Validate email field 
   */
  test("Case 2: Test nhập email là chữ", async ({ page }) => {
    await loginPage.emailInput.fill(loginData.validateEmail.alphabet)
    await expect(loginPage.emailInput).toHaveValue(loginData.validateEmail.alphabet);
  });

  test("Case 3: Test nhập email là số", async ({ page }) => {
    await loginPage.emailInput.fill(loginData.validateEmail.numberic)
    await expect(loginPage.emailInput).toHaveValue(loginData.validateEmail.numberic);
  });

  /**
   * Validate password field
   */
  test("Case 14: Test nhập password là chữ", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.alphabet)
    await expect(loginPage.passwordInput).toHaveValue(loginData.validatePassword.alphabet);
  });

  test("Case 15: Test nhập password là số", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.numberic)
    await expect(loginPage.passwordInput).toHaveValue(loginData.validatePassword.numberic);
  });

  test("Case 16: Test nhập password có ký tự đặc biệt", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.specialCharacters)
    await expect(loginPage.passwordInput).toHaveValue(loginData.validatePassword.specialCharacters);
  });

  test("Case 17: Test nhập password có khoảng trắng ở đầu cuối", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.spaceBeginEnd)
    await expect(loginPage.passwordInput).toHaveValue(loginData.validatePassword.spaceBeginEnd);
  });

  test("Case 18: Test nhập password có khoảng trắng", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.space)
    await expect(loginPage.passwordInput).toHaveValue(loginData.validatePassword.space);
  });

  test("Case 19: Test nhập password quá dài", async ({ page }) => {
    await loginPage.passwordInput.fill(loginData.validatePassword.longPassword)
    await expect(loginPage.passwordInput).toHaveValue(loginData.validatePassword.longPassword);
  });

  // Bussiness test case: test business logic
  test("Case 20: Để trống email", async ({ page }) => {
    await loginPage.login("", loginData.credentials.valid.password);
    await loginPage.verifyEmailError(loginData.messages.emailRequired);
  });

  test("Case 21: Để trống mật khẩu", async ({ page }) => {
    await loginPage.login(loginData.credentials.valid.email, "");
    await loginPage.verifyPasswordError(loginData.messages.passwordRequired);
  });

  test("Case 22: Để trống email và mật khẩu", async ({ page }) => {
    await loginPage.login("", "");
    await loginPage.verifyEmailError(loginData.messages.emailRequired);
    await loginPage.verifyPasswordError(loginData.messages.passwordRequired);
  });

  test("Case 23: Nhập sai email", async ({ page }) => {
    await loginPage.login(loginData.credentials.invalidEmail.email, loginData.credentials.validEmail.password);
    await loginPage.verifyToastError(loginData.messages.invalidCredentials);
  });

  test("Case 24: Đăng nhập thành công với email", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.validEmail.email,
      loginData.credentials.validEmail.password,
    );

    // Xác nhận đã chuyển hướng vào trang Admin thành công
    await expect(
      page.getByRole("listitem").filter({ hasText: "ホーム" }),
    ).toBeVisible();
  });

  test("Case 25: Đăng nhập thành công với ID", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.validID.email,
      loginData.credentials.validID.password,
    );

    // Xác nhận đã chuyển hướng vào trang Admin thành công
    await expect(
      page.getByRole("listitem").filter({ hasText: "ホーム" }),
    ).toBeVisible();
  });
});
