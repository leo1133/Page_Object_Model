import dotenv from "dotenv";
import path from "path";

// Tải trực tiếp biến môi trường dựa trên ENV truyền vào hoặc mặc định là 'dev'
const ENV = process.env.ENV || "dev";
dotenv.config({ path: path.resolve(process.cwd(), `.env.${ENV}`) });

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
  get credentials() {
    return {
      validEmail: {
        account: process.env.EMAIL,
        password: process.env.PASSWORD,
        textLoginSuccess: "ホーム",
      },
      validID: {
        account: process.env.ID,
        password: process.env.PASSWORD,
        textLoginSuccess: "ホーム",
      },
      invalidEmail: {
        account: "admin1@admin.com",
        password: process.env.PASSWORD,
      },
      invalidPassword: {
        account: process.env.EMAIL,
        password: "12345678",
      },
    };
  },

  // Message lỗi
  messages: {
    accountRequired: "メール/IDは空欄にできません。",
    passwordRequired: "パスワードは空欄にできません。",
    invalidCredentials:
      "メールアドレス・IDまたはパスワード一致しません。もう一度入力してください。",
  }
};
