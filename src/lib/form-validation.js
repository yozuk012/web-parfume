// src/lib/form-validation.js

/**
 * Membersihkan karakter kontrol dan membatasi panjang input sebelum validasi.
 */
export function sanitizeInput(value, limit = 100) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, limit);
}

/**
 * Memvalidasi satu field form dan mengembalikan pesan error (string kosong jika valid).
 *
 * @param {string} name - Nama field (name, phone, boutique, preference)
 * @param {string} value - Nilai field
 * @returns {string} Pesan error atau string kosong jika valid
 */
export function validateField(name, value) {
  const cleanValue = value.trim();

  if (name === "name" && !/^[\p{L}\s.'-]{2,70}$/u.test(cleanValue)) {
    return "Masukkan nama minimal 2 karakter.";
  }

  if (name === "phone") {
    const digits = cleanValue.replace(/\D/g, "");

    if (!/^[0-9+()\s.-]+$/.test(cleanValue)) {
      return "Gunakan angka dan tanda +, spasi, tanda hubung, atau kurung.";
    }

    if (digits.length < 9 || digits.length > 15) {
      return "Masukkan nomor telepon dengan 9–15 digit.";
    }
  }

  if (["boutique", "preference"].includes(name) && !cleanValue) {
    return "Pilih salah satu opsi untuk melanjutkan.";
  }

  return "";
}

/**
 * Memvalidasi seluruh form dan mengembalikan objek errors.
 *
 * @param {Object} formData - Data form { name, phone, boutique, preference }
 * @returns {Object} Objek errors { name: "", phone: "", ... }
 */
export function validateForm(formData) {
  return Object.fromEntries(
    Object.entries(formData).map(([name, value]) => [
      name,
      validateField(name, value),
    ])
  );
}