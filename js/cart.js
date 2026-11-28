/* ============================================================
   CART & ORDERS — persisted in localStorage, scoped per user
   (guest cart merges into the account on login/signup)
   ============================================================ */

function cartKey() {
  const user = getCurrentUser();
  return user ? `sportshub_cart_${user.email}` : "sportshub_cart_guest";
}

function ordersKey(email) {
  return `sportshub_orders_${email}`;
}

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey()) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(cartKey(), JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
}

function updateQty(productId, qty) {
  let cart = getCart();
  if (qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  } else {
    const item = cart.find(i => i.id === productId);
    if (item) item.qty = qty;
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function cartWithDetails() {
  return getCart().map(item => ({ ...item, product: getProductById(item.id) })).filter(i => i.product);
}

function cartTotal() {
  return cartWithDetails().reduce((sum, i) => sum + i.product.price * i.qty, 0);
}

function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function mergeGuestCartInto(email) {
  const guest = JSON.parse(localStorage.getItem("sportshub_cart_guest") || "[]");
  if (!guest.length) return;
  const userKey = `sportshub_cart_${email}`;
  const userCart = JSON.parse(localStorage.getItem(userKey) || "[]");
  guest.forEach(g => {
    const existing = userCart.find(i => i.id === g.id);
    if (existing) existing.qty += g.qty;
    else userCart.push(g);
  });
  localStorage.setItem(userKey, JSON.stringify(userCart));
  localStorage.removeItem("sportshub_cart_guest");
}

function updateCartBadge() {
  document.querySelectorAll("[data-cart-badge]").forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.style.display = n > 0 ? "inline-flex" : "none";
  });
}

/* ---------- Orders ---------- */

function placeOrder(address) {
  const user = getCurrentUser();
  if (!user) return null;
  const items = cartWithDetails().map(i => ({
    id: i.id, name: i.product.name, price: i.product.price, qty: i.qty, category: i.product.category,
  }));
  const order = {
    id: "SH" + Date.now(),
    date: new Date().toISOString(),
    items,
    total: cartTotal(),
    address,
    status: "Confirmed",
  };
  const orders = JSON.parse(localStorage.getItem(ordersKey(user.email)) || "[]");
  orders.unshift(order);
  localStorage.setItem(ordersKey(user.email), JSON.stringify(orders));
  clearCart();
  return order;
}

function getOrders() {
  const user = getCurrentUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem(ordersKey(user.email)) || "[]");
}
