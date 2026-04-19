// src/utils/cartUtils.test.js

import { describe, it, expect } from "vitest";
import { calculateTotal, applyDiscount } from "./cartUtils";

describe("calculateTotal", () => {
  describe("Basic functionality", () => {
    it("should return 0 for an empty cart", () => {
      expect(calculateTotal([])).toBe(0);
    });

    it("should calculate total for a single item (price × quantity)", () => {
      const items = [{ price: 10, quantity: 2 }];
      expect(calculateTotal(items)).toBe(20);
    });

    it("should calculate total for multiple items", () => {
      const items = [
        { price: 10, quantity: 2 }, // 20
        { price: 5, quantity: 3 }, // 15
        { price: 7.5, quantity: 1 }, // 7.5
      ];
      expect(calculateTotal(items)).toBe(42.5);
    });
  });

  describe("Edge cases", () => {
    it("should return 0 when quantity is 0", () => {
      const items = [{ price: 100, quantity: 0 }];
      expect(calculateTotal(items)).toBe(0);
    });

    it("should return 0 when price is 0", () => {
      const items = [{ price: 0, quantity: 5 }];
      expect(calculateTotal(items)).toBe(0);
    });

    it("should handle items with zero price and zero quantity", () => {
      const items = [{ price: 0, quantity: 0 }];
      expect(calculateTotal(items)).toBe(0);
    });
  });

  describe("Invalid input handling", () => {
    it("should return 0 if items is not an array", () => {
      expect(calculateTotal(null)).toBe(0);
      expect(calculateTotal(undefined)).toBe(0);
      expect(calculateTotal("not array")).toBe(0);
    });

    it("should treat missing price as 0", () => {
      const items = [{ quantity: 5 }];
      expect(calculateTotal(items)).toBe(0);
    });

    it("should treat missing quantity as 0", () => {
      const items = [{ price: 10 }];
      expect(calculateTotal(items)).toBe(0);
    });

    it("should treat negative price as 0", () => {
      const items = [{ price: -5, quantity: 2 }];
      expect(calculateTotal(items)).toBe(0);
    });

    it("should treat negative quantity as 0", () => {
      const items = [{ price: 10, quantity: -3 }];
      expect(calculateTotal(items)).toBe(0);
    });
  });
});

describe("applyDiscount", () => {
  describe("Normal discount scenarios", () => {
    it("should apply a 10% discount correctly", () => {
      expect(applyDiscount(100, 10)).toBe(90);
    });

    it("should apply a 25% discount", () => {
      expect(applyDiscount(80, 25)).toBe(60);
    });

    it("should handle decimal totals", () => {
      expect(applyDiscount(49.99, 10)).toBe(44.99);
    });
  });

  describe("Zero discount", () => {
    it("should return the same total when discount is 0%", () => {
      expect(applyDiscount(100, 0)).toBe(100);
    });
  });

  describe("Edge cases", () => {
    it("should return 0 for 100% discount", () => {
      expect(applyDiscount(100, 100)).toBe(0);
    });

    it("should clamp discount greater than 100% to 100%", () => {
      expect(applyDiscount(100, 150)).toBe(0);
      expect(applyDiscount(100, 200)).toBe(0);
    });

    it("should clamp negative discount to 0%", () => {
      expect(applyDiscount(100, -10)).toBe(100);
      expect(applyDiscount(100, -50)).toBe(100);
    });
  });

  describe("Invalid inputs", () => {
    it("should return 0 if total is negative", () => {
      expect(applyDiscount(-50, 10)).toBe(0);
    });

    it("should return total if discount is not a number", () => {
      expect(applyDiscount(100, null)).toBe(100);
      expect(applyDiscount(100, "10%")).toBe(100);
    });

    it("should return 0 if total is not a number", () => {
      expect(applyDiscount("abc", 10)).toBe(0);
    });
  });
});
