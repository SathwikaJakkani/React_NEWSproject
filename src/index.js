import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/app.css";

const root = createRoot(document.getElementById("root"));
root.render(<App />);
