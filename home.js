import { CATEGORIES, getProductsByCategory } from "../data.js";
import { productCard } from "../components/productCard.js";
import { addToCart } from "../cart.js";
import { showToast } from "../toast.js";

function currentQuery() {
  const [, qs] = window.location.hash.split("?");
  return new URLSearchParams(qs || "");
}

export async function homePage() {
  const activeCategory = currentQuery().get("category") || "All";
  const products = getProductsByCategory(activeCategory);

  return `
    <section class="hero">
      <div class="container">
        <div>
          <p class="hero-eyebrow">Contact Sheet — Roll 001</p>
          <h1>Slow gear for a <em>deliberate</em> kind of picture.</h1>
          <p>Mechanical cameras, hand-loaded film, and darkroom tools chosen for people who'd rather wait for one good frame than shoot a thousand mediocre ones.</p>
          <a class="btn btn-primary" href="#/?category=Cameras">Shop cameras ${""}</a>
        </div>
        <div class="hero-frame">
          <p class="roll-title">Currently loaded</p>
          <ul>
            <li>12 items · 4 categories</li>
            <li>120 &amp; 35mm formats in stock</li>
            <li>Ships in reused film boxes</li>
          </ul>
        </div>
      </div>
    </section>

    <div class="sprockets"></div>

    <section class="section container">
      <div class="section-head">
        <h2>The Catalog</h2>
        <span class="count">${products.length} item${products.length === 1 ? "" : "s"}</span>
      </div>
      <div class="filters" id="filters">
        ${CATEGORIES.map(
          (c) =>
            `<button class="chip ${c === activeCategory ? "active" : ""}" data-category="${c}">${c}</button>`
        ).join("")}
      </div>
      <div class="contact-sheet" id="product-grid">
        ${products.map(productCard).join("")}
      </div>
    </section>
  `;
}

export function mountHomePage() {
  document.getElementById("filters")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    const category = btn.dataset.category;
    window.location.hash = category === "All" ? "/" : `/?category=${encodeURIComponent(category)}`;
  });

  document.getElementById("product-grid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    e.preventDefault();
    addToCart(btn.dataset.add, 1);
    showToast("Added to cart");
  });
}
