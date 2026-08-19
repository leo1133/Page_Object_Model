import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { loginData } from "../test-data/loginData";

test.describe("Login & Authentication Tests", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test("Test login successfully", async ({ page }) => {
    await loginPage.login(
      loginData.credentials.valid.email,
      loginData.credentials.valid.password,
    );

    // Xác nhận đã chuyển hướng vào trang Admin thành công
    await expect(
      page.getByRole("listitem").filter({ hasText: "ホーム" }),
    ).toBeVisible();
  });
});
