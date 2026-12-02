// src/lib/cart-utils.js

/**
 * Normalisasi id item keranjang.
 * Mendukung dua bentuk data: { id } dan { productId }.
 */
export function getItemId(item) {
  return item.id ?? item.productId;
}

/**
 * Menghitung subtotal hanya dari produk dan varian yang dikenal katalog.
 * Mengabaikan item yang produknya tidak ditemukan untuk keamanan data.
 */
export function getSubtotal(items, products) {
  return items.reduce((total, item) => {
    const product = products.find((entry) => entry.id === getItemId(item));
    return total + (product ? product.prices[Number(item.size)] * item.quantity : 0);
  }, 0);
}