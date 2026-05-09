// Simulated inventory database
const inventory = {
  'sku_iphone_case': { name: 'iPhone Case', stock: 5, price: 29.99 },
  'sku_usb_cable': { name: 'USB-C Cable', stock: 100, price: 12.99 },
  'sku_keyboard': { name: 'Mechanical Keyboard', stock: 2, price: 149.99 },
};

/**
 * Get stock for a given SKU.
 * Returns the inventory item or undefined if not found.
 */
async function getStock(sku) {
  return inventory[sku];
}

/**
 * Reserve stock (decrement).
 * WARNING: Does not check if stock is sufficient — caller must verify.
 */
async function reserveStock(sku, quantity) {
  if (inventory[sku]) {
    inventory[sku].stock -= quantity;
  }
}

module.exports = { getStock, reserveStock };
