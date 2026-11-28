/* ============================================================
   SHARED UI — header auth state, toasts, misc helpers
   ============================================================ */

function renderAuthNav() {
  const slot = document.querySelector("[data-auth-slot]");
  if (!slot) return;
  const user = getCurrentUser();
  if (user) {
    slot.innerHTML = `
      <span class="nav-user">Hi, ${user.name.split(" ")[0]}</span>
      <a href="orders.html" class="nav-link">Orders</a>
      <button class="btn-link" data-logout>Logout</button>
    `;
    slot.querySelector("[data-logout]").addEventListener("click", logoutUser);
  } else {
    slot.innerHTML = `
      <a href="login.html" class="nav-link">Login</a>
      <a href="signup.html" class="btn btn-small">Sign Up</a>
    `;
  }
}

function toast(msg, type = "success") {
  let box = document.querySelector(".toast-box");
  if (!box) {
    box = document.createElement("div");
    box.className = "toast-box";
    document.body.appendChild(box);
  }
  const t = document.createElement("div");
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  box.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 300);
  }, 2400);
}

function formatINR(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

function markActiveNav() {
  const page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link[href]").forEach(link => {
    if (link.getAttribute("href") === page) link.classList.add("active");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderAuthNav();
  updateCartBadge();
  markActiveNav();

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
