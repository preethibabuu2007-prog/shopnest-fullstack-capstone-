import { getCartState, setQty, removeFromCart } from "../cart.js";
import { icon } from "../icons.js";

export async function cartPage() {
  const { lines, subtotal } = getCartState();

  if (lines.length === 0) {
    return `
      <div class="container cart-page">
        <h1>Your cart</h1>
        <div class="empty-state">
          <p>No frames loaded yet.</p>
          <a class="btn btn-primary" href="#/">Browse the catalog</a>
        </div>
      </div>
    `;
  }

  const shipping = subtotal > 150 ? 0 : 12;
  const total = subtotal + shipping;

  return `
    <div class="container cart-page">
      <h1>Your cart</h1>
      <div id="cart-lines">
        ${lines
          .map(
            ({ product, qty }) => `
          <div class="cart-row" data-id="${product.id}">
            <div class="thumb" style="color:${product.accent}">${icon(product.icon, { size: 40 })}</div>
            <div>
              <h4>${product.name}</h4>
              <p class="meta">Frame ${product.frame} · $${product.price} each</p>
            </div>
            <div class="qty">
              <button data-decr aria-label="Decrease quantity">${icon("minus", { size: 18 })}</button>
              <span>${qty}</span>
              <button data-incr aria-label="Increase quantity">${icon("plus", { size: 18 })}</button>
            </div>
            <span class="price">$${(product.price * qty).toFixed(0)}</span>
            <button class="icon-btn" data-remove aria-label="Remove ${product.name}">${icon("trash", { size: 18 })}</button>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="cart-summary">
        <div class="row"><span>Subtotal</span><span>$${subtotal.toFixed(0)}</span></div>
        <div class="row"><span>Shipping</span><span>${shipping === 0 ? "Free" : "$" + shipping}</span></div>
        <div class="row total"><span>Total</span><span>$${total.toFixed(0)}</span></div>
        <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:16px" id="checkout-btn">Checkout (demo)</button>
      </div>
    </div>
  `;
}

export function mountCartPage() {
  const container = document.getElementById("cart-lines");
  container?.addEventListener("click", (e) => {
    const row = e.target.closest(".cart-row");
    if (!row) return;
    const id = row.dataset.id;
    const state = getCartState();
    const line = state.lines.find((l) => l.product.id === id);
    if (!line) return;

    if (e.target.closest("[data-incr]")) setQty(id, line.qty + 1);
    else if (e.target.closest("[data-decr]")) setQty(id, line.qty - 1);
    else if (e.target.closest("[data-remove]")) removeFromCart(id);
    else return;

    // re-render cart page in place
    import("../router.js").then(() => {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
  });

  document.getElementById("checkout-btn")?.addEventListener("click", () => {
    import("../toast.js").then(({ showToast }) =>
      showToast("This is a demo — no real checkout is wired up.")
    );
  });
}
