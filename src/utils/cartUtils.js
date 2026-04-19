/**
 * Calculate total price of items in cart
 * @param {Array} items - Array of {price, quantity} objects
 * @returns {number} Total price
 */
export function calculateTotal(items) {
  if (!Array.isArray(items)) return 0;

  return items.reduce((total, item) => {
    const price =
      typeof item?.price === "number" && item.price >= 0 ? item.price : 0;
    const quantity =
      typeof item?.quantity === "number" && item.quantity >= 0
        ? item.quantity
        : 0;
    return total + price * quantity;
  }, 0);
}

/**
 * Apply percentage discount to a total
 * @param {number} total - Original total
 * @param {number} discountPercent - Discount percentage (0-100)
 * @returns {number} Discounted total (never below 0)
 */
export function applyDiscount(total, discountPercent) {
  if (typeof total !== "number" || total < 0) return 0;
  if (typeof discountPercent !== "number") return total;

  const validDiscount = Math.min(100, Math.max(0, discountPercent));
  const discounted = total * (1 - validDiscount / 100);
  return Math.round(discounted * 100) / 100;
}
