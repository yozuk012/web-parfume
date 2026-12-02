
// src/lib/formatters.js

// Mengubah angka menjadi format mata uang Rupiah.
export function formatPrice(value) {
  if (!Number.isFinite(value)) return "Rp0";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\u00a0/g, "");
}

// Mengubah angka menjadi format harga singkat untuk kebutuhan UI.
export function formatCompactPrice(value) {
  if (!Number.isFinite(value)) return "Rp0";

  return new Intl.NumberFormat("id-ID", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
