// src/model.ts
export interface Partida {
  puntuacion: number;
  mazo: number[];
  cartasSacadas: number[];
  juegoTerminado: boolean;
}

export const VALORES_CARTAS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];

export const partida: Partida = {
  puntuacion: 0,
  mazo: [],
  cartasSacadas: [],
  juegoTerminado: false,
};

// ---- #1 Tipado para "me planto" ----
export enum PlantarseEstado {
  CONSERVADOR = "CONSERVADOR",
  CANGUELO = "CANGUELO",
  CASI = "CASI",
  CLAVADO = "CLAVADO",
  OTRO = "OTRO",
}

export interface ResultadoPlantarse {
  mensaje: string;
  estado: PlantarseEstado;
}
