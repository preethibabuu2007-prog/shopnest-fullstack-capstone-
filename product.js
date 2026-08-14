import { getProductById } from "../data.js";
import { icon } from "../icons.js";
import { addToCart } from "../cart.js";
import { showToast } from "../toast.js";

export async function productPage({ id }) {
  const product = getProductById(id);
  if (!product) {
    return `<div class="container section"><p>That frame doesn't exist. <a href="#/">Back to catalog</a>.</p></div>`;
  }

  return `
    <div class="container">
      <p class="breadcrumb"><a href="#/">Catalog</a> / ${product.category} / Frame ${product.frame}</p>
      <div class="detail-wrap">
        <div class="detail-media" style="color:${product.accent}">
          ${icon(product.icon, { size: 160 })}
        </div>
        <div class="detail-info">
          <p class="detail-frame-num">Frame ${product.frame} — ${product.category}</p>
          <h1>${product.name}</h1>
          <p class="detail-tagline">${product.tagline}</p>
          <p class="detail-spec">${product.spec}</p>
          <p class="detail-price">$${product.price}</p>
          <p class="detail-desc">${product.description}</p>
          <div class="detail-actions">
            <div class="qty">
              <button id="qty-minus" aria-label="Decrease quantity">${icon("minus", { size: 20 })}</button>
              <span id="qty-value">1</span>
              <button id="qty-plus" aria-label="Increase quantity">${icon("plus", { size: 20 })}</button>
            </div>
            <button class="btn btn-primary" id="add-to-cart">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function mountProductPage({ id }) {
  let qty = 1;
  const qtyEl = document.getElementById("qty-value");
  document.getElementById("qty-minus")?.addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    qtyEl.textContent = String(qty);
  });
  document.getElementById("qty-plus")?.addEventListener("click", () => {
    qty = Math.min(20, qty + 1);
    qtyEl.textContent = String(qty);
  });
  document.getElementById("add-to-cart")?.addEventListener("click", () => {
    addToCart(id, qty);
    showToast(`Added ${qty} to cart`);
  });
}
