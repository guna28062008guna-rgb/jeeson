/* ============================================================
   AUTH — signup / login / session, all persisted in localStorage
   ============================================================ */

const DB_USERS = "sportshub_users";
const DB_SESSION = "sportshub_session";

function getUsers() {
  return JSON.parse(localStorage.getItem(DB_USERS) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(DB_USERS, JSON.stringify(users));
}

function getCurrentUser() {
  const email = localStorage.getItem(DB_SESSION);
  if (!email) return null;
  return getUsers().find(u => u.email === email) || null;
}

function signupUser({ name, email, password, phone }) {
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, message: "Oru account already iruku indha email la. Login pannunga." };
  }
  const newUser = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password, // demo store only — plain text, static/local project
    phone: phone || "",
    joined: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  localStorage.setItem(DB_SESSION, newUser.email);
  mergeGuestCartInto(newUser.email);
  return { ok: true, user: newUser };
}

function loginUser({ email, password }) {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) return { ok: false, message: "Account illa indha email ku. Signup pannunga." };
  if (user.password !== password) return { ok: false, message: "Password match aagala. Try again." };
  localStorage.setItem(DB_SESSION, user.email);
  mergeGuestCartInto(user.email);
  return { ok: true, user };
}

function logoutUser() {
  localStorage.removeItem(DB_SESSION);
  window.location.href = "login.html";
}

function requireLogin() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html?next=" + encodeURIComponent(window.location.pathname.split("/").pop());
  }
  return user;
}
