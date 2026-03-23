import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "../src/coreMath.js";

describe("add()", () => {
  it("soma dois positivos", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("soma com negativo", () => {
    expect(add(5, -2)).toBe(3);
  });

  it("soma com zero", () => {
    expect(add(5, 0)).toBe(5);
  });
});

describe("subtract()", () => {
  it("subtração básica", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  it("resultado negativo", () => {
    expect(subtract(3, 5)).toBe(-2);
  });

  it("subtração com zero", () => {
    expect(subtract(5, 0)).toBe(5);
  });
});

describe("multiply()", () => {
  it("multiplica dois positivos", () => {
    expect(multiply(2, 3)).toBe(6);
  });

  it("multiplicação por zero", () => {
    expect(multiply(5, 0)).toBe(0);
  });

  it("resultado negativo", () => {
    expect(multiply(5, -2)).toBe(-10);
  });
});

describe("divide()", () => {
  it("divisão exata", () => {
    expect(divide(6, 3)).toBe(2);
  });

  it("resultado decimal", () => {
    expect(divide(7, 2)).toBe(3.5);
  });

  it("divisão por zero deve lançar erro", () => {
    expect(() => divide(5, 0)).toThrow();
  });
});
