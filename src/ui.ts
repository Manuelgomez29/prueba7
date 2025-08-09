// src/ui.ts
import { partida } from "./model";
import {
  dameCarta,
  getValorCarta,
  iniciarPartida,
  plantarse,
  estaFuera,
  sumarPuntuacion,
} from "./motor";

// ---- #2 Helpers seguros para el DOM (sin "as" ni "!") ----
type TypeGuard<T extends Element> = (el: Element) => el is T;

const byId = <T extends Element>(
  id: string,
  guard: TypeGuard<T>,
  esperado: string
): T | null => {
  const el = document.getElementById(id);
  if (!el) {
    console.error(`No se encontró #${id} en el DOM`);
    return null;
  }
  if (!guard(el)) {
    console.error(`#${id} no es un ${esperado}`);
    return null;
  }
  return el;
};

const isImg: TypeGuard<HTMLImageElement> = (el): el is HTMLImageElement =>
  el instanceof HTMLImageElement;
const isDiv: TypeGuard<HTMLDivElement> = (el): el is HTMLDivElement =>
  el instanceof HTMLDivElement;
const isBtn: TypeGuard<HTMLButtonElement> = (el): el is HTMLButtonElement =>
  el instanceof HTMLButtonElement;

// Elementos (todos opcionales; si falta alguno, lo registramos y seguimos)
const cartaImg = byId("carta", isImg, "<img>");
const puntuacionDiv = byId("puntuacion", isDiv, "<div>");
const mensajeDiv = byId("mensaje", isDiv, "<div>");
const resultadoRestoDiv = byId("resultado-resto", isDiv, "<div>");
const btnPedir = byId("btn-pedir", isBtn, "<button>");
const btnPlantarse = byId("btn-plantarse", isBtn, "<button>");
const btnReiniciar = byId("btn-reiniciar", isBtn, "<button>");
const btnVerResto = byId("btn-ver-resto", isBtn, "<button>");

// ---- #3 URL de carta para mostrar imágenes ----
const getUrlCarta = (carta: number | null): string => {
  const base =
    "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/";
  if (carta === null) return `${base}back.jpg`;

  const mapa: Record<number, string> = {
    1: "copas/1_as-copas.jpg",
    2: "copas/2_dos-copas.jpg",
    3: "copas/3_tres-copas.jpg",
    4: "copas/4_cuatro-copas.jpg",
    5: "copas/5_cinco-copas.jpg",
    6: "copas/6_seis-copas.jpg",
    7: "copas/7_siete-copas.jpg",
    10: "copas/10_sota-copas.jpg",
    11: "copas/11_caballo-copas.jpg",
    12: "copas/12_rey-copas.jpg",
  };

  return `${base}${mapa[carta]}`;
};

// ---- UI helpers ----
const mostrarCarta = (carta: number | null): void => {
  if (!cartaImg) return;
  cartaImg.src = getUrlCarta(carta);
};

const mostrarPuntuacion = (): void => {
  if (!puntuacionDiv) return;
  puntuacionDiv.textContent = `Puntuación: ${partida.puntuacion}`;
};

const mostrarMensaje = (texto: string): void => {
  if (!mensajeDiv) return;
  mensajeDiv.textContent = texto;
};

const terminarJuegoUI = (): void => {
  if (btnPedir) btnPedir.disabled = true;
  if (btnPlantarse) btnPlantarse.disabled = true;
  if (btnReiniciar) btnReiniciar.style.display = "inline-block";
  if (btnVerResto) btnVerResto.style.display = "inline-block";
};

// ---- Listeners y orquestación ----
export const configurarUI = (): void => {
  // Pedir carta
  btnPedir?.addEventListener("click", () => {
    if (partida.juegoTerminado) return;

    const carta = dameCarta();
    if (carta === null) return;

    const valor = getValorCarta(carta);
    sumarPuntuacion(valor);
    mostrarCarta(carta);
    mostrarPuntuacion();

    if (estaFuera()) {
      mostrarMensaje("💥 Te has pasado... Game Over.");
      terminarJuegoUI();
    }
  });

  // Me planto
  btnPlantarse?.addEventListener("click", () => {
    if (partida.juegoTerminado) return;

    const { mensaje } = plantarse(); // objeto tipado {mensaje, estado}
    mostrarMensaje(mensaje);
    terminarJuegoUI();
  });

  // Nueva partida
  btnReiniciar?.addEventListener("click", () => {
    iniciarPartida();
    mostrarCarta(null);
    mostrarPuntuacion();
    mostrarMensaje("");
    if (resultadoRestoDiv) resultadoRestoDiv.innerHTML = "";

    if (btnPedir) btnPedir.disabled = false;
    if (btnPlantarse) btnPlantarse.disabled = false;
    if (btnReiniciar) btnReiniciar.style.display = "none";
    if (btnVerResto) btnVerResto.style.display = "none";
  });

  // ---- #3 ¿Qué habría pasado? (con imágenes) ----
  btnVerResto?.addEventListener("click", () => {
    if (!resultadoRestoDiv) return;

    let total = partida.puntuacion;
    const items = partida.mazo.map((carta) => {
      const valor = getValorCarta(carta);
      total += valor;
      const linea = `Valor: ${valor} → Total: ${total.toFixed(1)}`;
      const img = `<img src="${getUrlCarta(carta)}" alt="Carta ${carta}" width="60" height="90" style="vertical-align:middle;margin-right:8px;" />`;
      return `<li style="margin:6px 0;">${img}<span>Carta: ${carta} — ${linea}</span></li>`;
    });

    // Marca el primer “pasado” si aplica
    let firstOver = items.findIndex((_, idx) => {
      const parcial =
        partida.puntuacion +
        partida.mazo.slice(0, idx + 1).reduce((acc, c) => acc + getValorCarta(c), 0);
      return parcial > 7.5;
    });

    // Construcción del HTML
    let html = `<h3>¿Qué habría pasado?</h3><ul style="list-style:none;padding-left:0;">`;
    html += items.join("");
    if (firstOver !== -1) {
      html += `<li style="margin-top:8px;"><strong>💥 Te habrías pasado en la carta #${firstOver + 1}.</strong></li>`;
    }
    html += `</ul>`;

    resultadoRestoDiv.innerHTML = html;
  });
};
