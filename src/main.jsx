import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "./index.css";
// NOTE: Do NOT import vite default App.css — delete or clear that file

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
