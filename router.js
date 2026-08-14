// Minimal client-side router — hash-based so it works on any static host
// (no server rewrite rules required), matched against registered path patterns.

const routes = [];
let notFoundHandler = () => "<p>Page not found.</p>";

export function registerRoute(pattern, handler) {
  const paramNames = [];
  const regex = new RegExp(
    "^" +
      pattern.replace(/:[^/]+/g, (m) => {
        paramNames.push(m.slice(1));
        return "([^/]+)";
      }) +
      "$"
  );
  routes.push({ regex, paramNames, handler });
}

export function registerNotFound(handler) {
  notFoundHandler = handler;
}

function currentPath() {
  const hash = window.location.hash.slice(1);
  return hash.startsWith("/") ? hash : "/" + hash;
}

async function render() {
  const path = currentPath().split("?")[0] || "/";
  const outlet = document.getElementById("outlet");
  if (!outlet) return;

  for (const route of routes) {
    const match = path.match(route.regex);
    if (match) {
      const params = {};
      route.paramNames.forEach((name, i) => (params[name] = match[i + 1]));
      const html = await route.handler(params);
      outlet.innerHTML = html;
      outlet.classList.remove("page-enter");
      void outlet.offsetWidth; // restart animation
      outlet.classList.add("page-enter");
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      document.dispatchEvent(new CustomEvent("route:rendered", { detail: { path } }));
      return;
    }
  }

  outlet.innerHTML = await notFoundHandler();
}

export function navigate(path) {
  window.location.hash = path;
}

export function initRouter() {
  window.addEventListener("hashchange", render);
  window.addEventListener("DOMContentLoaded", render);
  if (document.readyState !== "loading") render();
}
