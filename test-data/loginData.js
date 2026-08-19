// test-data/loginData.js

export const loginData = {
  baseUrl: "/sign-in",

  // Dữ liệu cho Email field
  email: {
    alpha: "admin",
    numeric: "123456",
    withSpaces: "  admin@example.com  ",
    expectedTrimmed: "admin@example.com",
    specialChars: "!@#$%^&*()",
  },

  // Dữ liệu cho Password field
  password: {
    alpha: "password",
    numeric: "123456",
    withSpaces: "pass word",
    specialChars: "!@#$%^&*()",
    paddedSpaces: "  password  ",
  },

  // Tài khoản test
  credentials: {
    valid: {
      email: "admin@admin.com",
      password: "!Ch4ng3Th1sP4ssW0rd!",
    },
    invalidEmail: {
      email: "admin@admin.com1",
      password: "!Ch4ng3Th1sP4ssW0rd!",
    },
    invalidPassword: {
      email: "admin@admin.com",
      password: "12345678",
    },
  },

  // Message lỗi
  messages: {
    invalidEmailFormat: "無効なメールアドレスです。",
    invalidCredentials: "メールアドレスまたはパスワードが正しくありません",
  },
};
