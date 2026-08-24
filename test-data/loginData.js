export const loginData = {
  url: "/sign-in",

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

  showToastMgs: {
    msg: "listitem",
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
    account: process.env.EMAIL,
    password: process.env.PASSWORD,
    textLoginSuccess: "Surreal Dolls - ダッシュボード",
    accountId: process.env.ID,
    wrongPassword: "12345678",
    wrongEmail: "admin1@gmail.com",
  },

  // Message lỗi
  messages: {
    accountRequired: "メール/IDは空欄にできません。",
    passwordRequired: "パスワードは空欄にできません。",
    invalidCredentials:
      "メールアドレス・IDまたはパスワードが一致しません。もう一度入力してください。",
  },
};
