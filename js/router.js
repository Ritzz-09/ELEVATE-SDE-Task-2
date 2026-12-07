const routes = new Map();
let notFoundHandler = null;

export function registerRoute(path, handler) {
  routes.set(normalizePath(path), handler);
}

export function setNotFoundHandler(handler) {
  notFoundHandler = handler;
}

export function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

export function navigate(path, { replace = false } = {}) {
  const target = normalizePath(path);
  const current = normalizePath(window.location.pathname);
  if (target !== current) {
    if (replace) {
      window.history.replaceState({}, "", target);
    } else {
      window.history.pushState({}, "", target);
    }
  }
  renderCurrentRoute();
}

export function renderCurrentRoute() {
  const path = normalizePath(window.location.pathname);
  const handler = routes.get(path);
  if (handler) {
    handler(path);
  } else if (notFoundHandler) {
    notFoundHandler(path);
  }
  window.scrollTo(0, 0);
}

export function startRouter() {
  window.addEventListener("popstate", () => {
    renderCurrentRoute();
  });

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[data-link]");
    if (!anchor) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const href = anchor.getAttribute("href");
    if (href) {
      navigate(href);
    }
  });

  renderCurrentRoute();
}
