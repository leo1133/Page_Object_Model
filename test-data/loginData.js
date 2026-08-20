// test-data/loginData.js

export const loginData = {
  baseUrl: "/sign-in",

  // validate email 
  validateEmail: {
    alphabet: "email",
    numberic: "123456",
    spaceBeginEnd: " email ",
    spaceBetween: "admin @admin.com",
    missingAt: "admin.admin.com",
    missingDomain: "admin@admin",
    missingTopLevelDomain: "admin@admin.", missingLocalPart: "@admin.com",
    duplicateAt: "admin@@admin.com",
  },

  // validate password
  validatePassword: {
    alphabet: "password",
    numberic: "123456",
    specialCharacters: "password#$",
    spaceBeginEnd: "  password  ",
    space: "password with space",
    longPassword: "[PASSWORD]"
  },

  // Tài khoản test
  credentials: {
    validEmail: {
      email: "admin@admin.com",
      password: "!Ch4ng3Th1sP4ssW0rd!",
    },

    validID: {
      email: "admin",
      password: "!Ch4ng3Th1sP4ssW0rd!",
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
    invalidCredentials: "メールアドレス・IDまたはパスワードが一致しません。もう一度入力してください。",
  },
};
