// index.js
// Entry point of the application.
// Uses React 18's ReactDOM.createRoot() API (no JSX used anywhere).

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Shorthand for React.createElement, used across the whole project.
const e = React.createElement;

// Find the root DOM node from public/index.html
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);

// Render the App component (React.StrictMode helps catch potential problems)
root.render(e(React.StrictMode, null, e(App, null)));
