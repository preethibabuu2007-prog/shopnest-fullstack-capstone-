import { icon } from "../icons.js";

export function productCard(product) {
  return `
    <article class="frame-card">
      <a class="card-link" href="#/product/${product.id}" aria-label="View ${product.name}"></a>
      <span class="frame-num">Frame ${product.frame}</span>
      <div class="frame-media" style="color:${product.accent}">
        ${icon(product.icon, { size: 64 })}
      </div>
      <h3>${product.name}</h3>
      <p class="frame-tagline">${product.tagline}</p>
      <p class="frame-spec">${product.spec}</p>
      <div class="frame-foot">
        <span class="price">$${product.price}</span>
        <button class="icon-btn add-btn" data-add="${product.id}" aria-label="Add ${product.name} to cart">
          ${icon("plus", { size: 20 })}
        </button>
      </div>
    </article>
  `;
}
