import { User } from "./models.js";

export function registerUser(name, email, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.some((u) => u.email === email)) return false;
  users.push(new User(name, email, password));
  localStorage.setItem("users", JSON.stringify(users));
  return true;
}

export function loginUser(email, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const found = users.find((u) => u.email === email);
  if (!found) return false;

  const userInstance = new User(found.name, found.email, found.password);
  if (userInstance.checkPassword(password)) {
    localStorage.setItem("currentUser", JSON.stringify(found));
    return true;
  }
  return false;
}

export function logoutUser() {
  localStorage.removeItem("currentUser");
}

export function getCurrentUser() {
  const raw = localStorage.getItem("currentUser");
  return raw ? JSON.parse(raw) : null;
}

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const tabLoginBtn = document.getElementById("tab-login-btn");
  const tabRegBtn = document.getElementById("tab-register-btn");

  if (!loginForm) return;

  tabLoginBtn.addEventListener("click", () => {
    tabLoginBtn.classList.add("active");
    tabRegBtn.classList.remove("active");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
  });

  tabRegBtn.addEventListener("click", () => {
    tabRegBtn.classList.add("active");
    tabLoginBtn.classList.remove("active");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const pass = document.getElementById("reg-password").value;

    if (registerUser(name, email, pass)) {
      alert("Регистрация успешна! Войдите.");
      tabLoginBtn.click();
    } else {
      alert("Пользователь с таким email уже есть.");
    }
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const pass = document.getElementById("login-password").value;

    if (loginUser(email, pass)) {
      window.location.href = "index.html";
    } else {
      alert("Неверный email или пароль.");
    }
  });
});
