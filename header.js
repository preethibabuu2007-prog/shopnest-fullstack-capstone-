import { icon } from "../icons.js";
import { onCartChange, getCartState } from "../cart.js";

const NAV_LINKS = [
  { path: "/", label: "Catalog" },
  { path: "/about", label: "About" },
];

export function renderHeader() {
  return `
    <header class="site-header">
      <div class="bar container">
        <a class="brand" href="#/">
          Frame &amp; Grain <span class="brand-sub">Analog Supply Co.</span>
        </a>
        <nav class="main-nav" id="main-nav">
          ${NAV_LINKS.map((l) => `<a href="#${l.path}" data-path="${l.path}">${l.label}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <a class="cart-btn" href="#/cart" aria-label="View cart">
            ${icon("cart", { size: 24 })}
            <span class="cart-count" id="cart-count">0</span>
          </a>
          <button class="menu-toggle" id="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
            ${icon("menu", { size: 24 })}
          </button>
        </div>
      </div>
      <div class="sprockets light"></div>
    </header>
  `;
}

export function mountHeader() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  toggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  const updateCount = (state) => {
    const el = document.getElementById("cart-count");
    if (el) el.textContent = String(state.count);
  };
  updateCount(getCartState());
  onCartChange(updateCount);

  const setActive = () => {
    const path = (window.location.hash.slice(1) || "/").split("?")[0];
    document.querySelectorAll(".main-nav a").forEach((a) => {
      a.classList.toggle("active", a.dataset.path === path || (a.dataset.path === "/" && path === ""));
    });
    nav?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  };
  window.addEventListener("hashchange", setActive);
  setActive();
}
