// test-data/loginData.js

export const loginData = {
  baseUrl: "/sign-in",

  // Quản lý các chuỗi văn bản trên giao diện (UI Labels & Messages)
  items: {
    email: "メール/ID",
    password: "パスワード",
    loginButton: "ログイン",
    forgotPassword: "パスワードを忘れた方",
  },

  forgotPasswordScreen: {
    title: "パスワード忘れ",
  },

  // validate email
  validateEmail: {
    emptyEmail: "",
    alphabet: "email",
    numeric: "123456",
    specialCharacters: "!@#$%^&*()_+=-[]{}|\\;:",
    spaceBeginEnd: " admin@domain.com ",
    spaceBetween: "admin @domain.com",
    missingAt: "admindomain.com",
    missingDomain: "admin@",
    missingLocalPart: "@domain.com",
    duplicateAt: "admin@@domain.com",
    invalidDomain: "admin@admin",
  },

  // validate password
  validatePassword: {
    emptyPassword: "",
    alphabet: "password",
    numeric: "123456",
    specialCharacters: "password#$",
    spaceBeginEnd: "  password  ",
    space: "password with space",
    longPassword: "[PASSWORD]",
  },

  // Tài khoản test
  credentials: {
    validEmail: {
      email: "admin@admin.com",
      password: "!Ch4ng3Th1sP4ssW0rd!",
      textLoginSuccess: "ホーム",
    },

    validID: {
      ID: "admin",
      password: "!Ch4ng3Th1sP4ssW0rd!",
      textLoginSuccess: "ホーム",
    },

    invalidEmail: {
      email: "admin1@admin.com",
      password: "!Ch4ng3Th1sP4ssW0rd!",
    },

    invalidPassword: {
      email: "admin@admin.com",
      password: "12345678",
    },
  },

  // Message lỗi
  messages: {
    emailRequired: "メール/IDは空欄にできません。",
    passwordRequired: "パスワードは空欄にできません。",
    invalidCredentials:
      "メールアドレス・IDまたはパスワードが一致しません。もう一度入力してください。",
  },
};
