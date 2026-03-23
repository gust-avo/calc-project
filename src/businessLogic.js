import { add, subtract, multiply, divide } from "./coreMath.js";

export function calculateAverage(purchases) {
  if (!Array.isArray(purchases) || purchases.length === 0) {
    throw new Error("Entrada inválida");
  }

  let total = 0;

  for (let i = 0; i < purchases.length; i++) {
    total = add(total, purchases[i]);
  }

  return divide(total, purchases.length);
}

export function calculateDiscountedPrice(price, discountPercent) {
  if (price <= 0) {
    throw new Error("Preço inválido");
  }

  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("Desconto inválido");
  }

  const discountValue = divide(multiply(price, discountPercent), 100);

  return subtract(price, discountValue);
}
