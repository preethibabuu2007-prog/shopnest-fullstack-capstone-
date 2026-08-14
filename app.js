import { registerRoute, registerNotFound, initRouter } from "./router.js";
import { renderHeader, mountHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { homePage, mountHomePage } from "./pages/home.js";
import { productPage, mountProductPage } from "./pages/product.js";
import { cartPage, mountCartPage } from "./pages/cart.js";
import { aboutPage } from "./pages/about.js";

function shell() {
  document.getElementById("app").innerHTML = `
    ${renderHeader()}
    <main id="outlet"></main>
    ${renderFooter()}
  `;
  mountHeader();
}

registerRoute("/", async () => homePage());
registerRoute("/product/:id", async (params) => productPage(params));
registerRoute("/cart", async () => cartPage());
registerRoute("/about", async () => aboutPage());
registerNotFound(async () => `
  <div class="container section">
    <h1>404</h1>
    <p>No frame at that address. <a href="#/">Back to the catalog</a>.</p>
  </div>
`);

// Route-specific mount logic runs after each render, since page HTML is
// injected fresh each time and needs its event listeners re-attached.
document.addEventListener("route:rendered", ({ detail }) => {
  const path = detail.path;
  if (path === "/") mountHomePage();
  else if (path.startsWith("/product/")) mountProductPage({ id: path.split("/")[2] });
  else if (path === "/cart") mountCartPage();
});

shell();
initRouter();
