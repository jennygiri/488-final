import * as React from "react";
import * as ReactDOM from "react-dom/client"; // 👈 note: "react-dom/client"

import App from "./App";
import "./styles.css";

const mountNode = document.getElementById("app");
if (mountNode) {
  const root = ReactDOM.createRoot(mountNode); // 👈 new API
  root.render(<App />);
}