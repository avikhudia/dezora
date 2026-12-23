import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { preloadRoute } from "./routePages";
import { redirectDestination } from "./siteMeta";
import "./index.css";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "@fortawesome/fontawesome-free/css/solid.min.css";
import "./brand.css";
import "./performance.css";

const rootElement = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

async function start() {
  // Normalize legacy/trailing-slash URLs before hydration. A router redirect
  // during hydration makes React render the page twice.
  const destination = redirectDestination(window.location.pathname);
  if (destination && destination !== window.location.pathname) {
    window.history.replaceState(
      null,
      "",
      `${destination}${window.location.search}${window.location.hash}`,
    );
  }
  if (rootElement.hasChildNodes()) {
    await preloadRoute(window.location.pathname);
    ReactDOM.hydrateRoot(rootElement, app);
    return;
  }
  ReactDOM.createRoot(rootElement).render(app);
}

start();
