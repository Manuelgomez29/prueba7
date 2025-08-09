import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  iniciarPartida,
  estaFuera,
  hasGanado,
  map1a10AValorCarta,
  generarNumeroCarta,
  getValorCarta,
} from "./motor";
import { partida } from "./model";

describe("Siete y media - condición de victoria", () => {
  beforeEach(() => {
    iniciarPartida();
  });

  it("NO gana con 7.0", () => {
    // Arrange
    partida.puntuacion = 7.0;
    // Act
    const gana = hasGanado();
    const fuera = estaFuera();
    // Assert
    expect(gana).toBe(false);
    expect(fuera).toBe(false);
  });

  it("Gana con exactamente 7.5", () => {
    // Arrange
    partida.puntuacion = 7.5;
    // Act
    const gana = hasGanado();
    const fuera = estaFuera();
    // Assert
    expect(gana).toBe(true);
    expect(fuera).toBe(false);
  });

  it("NO gana y está fuera si > 7.5", () => {
    // Arrange
    partida.puntuacion = 8.0;
    // Act
    const gana = hasGanado();
    const fuera = estaFuera();
    // Assert
    expect(gana).toBe(false);
    expect(fuera).toBe(true);
  });

  it("Gana si puntuación mockeada (spyOn getter) es 7.5", () => {
    // Arrange (mock del getter de puntuacion)
    const spy = vi.spyOn(partida, "puntuacion", "get").mockReturnValue(7.5);
    // Act / Assert
    expect(hasGanado()).toBe(true);
    expect(estaFuera()).toBe(false);
    // Cleanup
    spy.mockRestore();
  });
});

describe("Regla del generador: map1a10AValorCarta", () => {
  it("mapea 1..7 a sí mismos", () => {
    for (let n = 1; n <= 7; n++) {
      expect(map1a10AValorCarta(n)).toBe(n);
    }
  });

  it("mapea 8→10, 9→11, 10→12", () => {
    expect(map1a10AValorCarta(8)).toBe(10);
    expect(map1a10AValorCarta(9)).toBe(11);
    expect(map1a10AValorCarta(10)).toBe(12);
  });

  it("solo devuelve valores válidos del mazo", () => {
    const validos = new Set([1, 2, 3, 4, 5, 6, 7, 10, 11, 12]);
    for (let n = 1; n <= 10; n++) {
      expect(validos.has(map1a10AValorCarta(n))).toBe(true);
    }
  });
});

describe("generarNumeroCarta (mock de Math.random)", () => {
  it("devuelve 12 cuando random cae alto (~10)", () => {
    const spy = vi.spyOn(Math, "random").mockReturnValue(0.999);
    expect(generarNumeroCarta()).toBe(12);
    spy.mockRestore();
  });

  it("devuelve 3 cuando random cae para ~3", () => {
    const spy = vi.spyOn(Math, "random").mockReturnValue(0.20);
    expect(generarNumeroCarta()).toBe(3);
    spy.mockRestore();
  });
});

describe("getValorCarta", () => {
  it("devuelve valor nominal para 1..7", () => {
    for (let c = 1; c <= 7; c++) {
      expect(getValorCarta(c)).toBe(c);
    }
  });

  it("devuelve 0.5 para 10, 11, 12", () => {
    [10, 11, 12].forEach((c) => expect(getValorCarta(c)).toBe(0.5));
  });
});
