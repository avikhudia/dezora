import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { preloadRoute } from "./routePages";
import "./index.css";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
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
  if (rootElement.hasChildNodes()) {
    await preloadRoute(window.location.pathname);
    ReactDOM.hydrateRoot(rootElement, app);
    return;
  }
  ReactDOM.createRoot(rootElement).render(app);
}

start();
