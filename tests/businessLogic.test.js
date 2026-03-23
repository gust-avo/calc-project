import { describe, it, expect } from "vitest";
import {
  calculateAverage,
  calculateDiscountedPrice,
} from "../src/businessLogic.js";

describe("calculateAverage()", () => {
  it("média com múltiplos valores", () => {
    expect(calculateAverage([10, 20, 30])).toBe(20);
  });

  it("array com um único valor", () => {
    expect(calculateAverage([10])).toBe(10);
  });

  it("array vazio deve lançar erro", () => {
    expect(() => calculateAverage([])).toThrow();
  });

  it("entrada inválida deve lançar erro", () => {
    expect(() => calculateAverage(null)).toThrow();
  });
});

describe("calculateDiscountedPrice()", () => {
  it("desconto válido", () => {
    expect(calculateDiscountedPrice(200, 10)).toBe(180);
  });

  it("desconto 0%", () => {
    expect(calculateDiscountedPrice(200, 0)).toBe(200);
  });

  it("desconto 100%", () => {
    expect(calculateDiscountedPrice(200, 100)).toBe(0);
  });

  it("desconto maior que 100 deve lançar erro", () => {
    expect(() => calculateDiscountedPrice(200, 150)).toThrow();
  });

  it("preço zero ou negativo deve lançar erro", () => {
    expect(() => calculateDiscountedPrice(0, 10)).toThrow();
  });
});
