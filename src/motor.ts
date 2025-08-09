import { VALORES_CARTAS, partida, PlantarseEstado, ResultadoPlantarse } from "./model";

export const iniciarPartida = (): void => {
  partida.mazo = [...VALORES_CARTAS];
  partida.cartasSacadas = [];
  partida.puntuacion = 0;
  partida.juegoTerminado = false;
};

export const getValorCarta = (carta: number): number =>
  carta >= 10 ? 0.5 : carta;

export const dameCarta = (): number | null => {
  if (partida.mazo.length === 0) return null;
  const index = Math.floor(Math.random() * partida.mazo.length);
  const carta = partida.mazo.splice(index, 1)[0];
  partida.cartasSacadas.push(carta);
  return carta;
};

export const sumarPuntuacion = (valor: number): void => {
  partida.puntuacion += valor;
};

export const estaFuera = (): boolean => partida.puntuacion > 7.5;

// ---- #1 Función para testear condición de victoria ----
export const hasGanado = (): boolean => partida.puntuacion === 7.5;

// ---- Función pura para mapear valores de 1..10 a la baraja ----
export const map1a10AValorCarta = (n: number): number => (n > 7 ? n + 2 : n);

// ---- Generador de carta (usa Math.random) ----
export const generarNumeroCarta = (): number => {
  const n = Math.floor(Math.random() * 10) + 1; // 1..10
  return map1a10AValorCarta(n);
};

// ---- #1 Mensajes de "me planto" fuera y tipados ----
export const evaluarPlantarse = (): ResultadoPlantarse => {
  const p = partida.puntuacion;

  if (p < 4)
    return { mensaje: "Has sido muy conservador.", estado: PlantarseEstado.CONSERVADOR };

  if (p === 5)
    return { mensaje: "Te ha entrado el canguelo eh?", estado: PlantarseEstado.CANGUELO };

  if (p === 6 || p === 7)
    return { mensaje: "Casi casi...", estado: PlantarseEstado.CASI };

  if (p === 7.5)
    return { mensaje: "¡Lo has clavado! ¡Enhorabuena!", estado: PlantarseEstado.CLAVADO };

  return { mensaje: "Bien jugado.", estado: PlantarseEstado.OTRO };
};

export const plantarse = (): ResultadoPlantarse => {
  partida.juegoTerminado = true;
  return evaluarPlantarse();
};