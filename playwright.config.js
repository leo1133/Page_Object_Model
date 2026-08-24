import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// 1. Lấy tên môi trường từ biến ENV truyền vào Terminal (mặc định là 'dev')
const ENV = process.env.ENV || 'dev';

// 2. Load file .env tương ứng (.env.dev hoặc .env.staging)
dotenv.config({ path: path.resolve(process.cwd(), `.env.${ENV}`) });

export default defineConfig({
  testDir: './tests',

  /* Tăng thời gian tối đa cho 1 test case lên 60s (mặc định 30s) */
  timeout: 60 * 1000,

  /* Cấu hình thời gian chờ cho lệnh expect() lên 10s (mặc định 5s) */
  expect: {
    timeout: 10 * 1000,
  },
  fullyParallel: true,
  /* Bỏ qua test.only khi chạy trên CI */
  forbidOnly: !!process.env.CI,
  /* Thử lại nếu fail trên CI */
  retries: process.env.CI ? 2 : 0,
  /* Số lượng worker chạy song song */
  workers: process.env.CI ? 1 : 2,
  /* Kiểu báo cáo kết quả */
  reporter: 'html',

  use: {
    /* Đọc baseURL tự động từ file .env được nạp */
    baseURL: process.env.BASE_URL,

    /* Tự động điền Basic Auth nếu trong .env có khai báo BASIC_AUTH_USER */
    httpCredentials: process.env.BASIC_AUTH_USER
      ? {
        username: process.env.BASIC_AUTH_USER,
        password: process.env.BASIC_AUTH_PASS || '',
      }
      : undefined,

    /* Ghi log trace khi test bị fail ở lần thử lại đầu tiên */
    trace: 'on-first-retry',
  },

  /* Cấu hình các trình duyệt chạy test */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});