import { getProductById } from "./data.js";

const STORAGE_KEY = "frame-and-grain:cart";
let items = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable — cart still works in-memory for the session */
  }
  listeners.forEach((fn) => fn(getCartState()));
}

export function onCartChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function addToCart(id, qty = 1) {
  items[id] = (items[id] || 0) + qty;
  persist();
}

export function setQty(id, qty) {
  if (qty <= 0) {
    delete items[id];
  } else {
    items[id] = qty;
  }
  persist();
}

export function removeFromCart(id) {
  delete items[id];
  persist();
}

export function clearCart() {
  items = {};
  persist();
}

export function getCartState() {
  const lines = Object.entries(items)
    .map(([id, qty]) => {
      const product = getProductById(id);
      return product ? { product, qty } : null;
    })
    .filter(Boolean);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.qty * l.product.price, 0);
  return { lines, count, subtotal };
}
