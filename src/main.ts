// src/main.ts
import { iniciarPartida } from "./motor";
import { configurarUI } from "./ui";

document.addEventListener("DOMContentLoaded", () => {
  iniciarPartida();
  configurarUI();
});
