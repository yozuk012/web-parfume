/**
 * Konfigurasi ukuran kartu model.
 *
 * Desktop:
 * - Model pertama: 500px sampai 520px
 * - Model kedua: 370px sampai 390px
 * - Model ketiga: 330px sampai 350px
 *
 * Mobile:
 * - Model pertama: 420px dan mengambil dua kolom
 * - Model kedua dan ketiga: 280px
 */
const modelCardSizeClasses = [
  "h-[500px] lg:h-[520px]",
  "h-[370px] lg:h-[390px]",
  "h-[330px] lg:h-[350px]",
];

/**
 * Mengembalikan ukuran kartu berdasarkan urutan model.
 *
 * @param {number} index
 * @returns {string}
 */
export function getModelCardSizeClass(index) {
  return modelCardSizeClasses[index] ?? "h-[350px]";
}

/**
 * Mengembalikan konfigurasi layout mobile.
 *
 * @param {number} index
 * @returns {string}
 */
export function getModelCardMobileClass(index) {
  if (index === 0) {
    return "max-md:col-span-2 max-md:h-[420px]";
  }

  return "max-md:col-span-1 max-md:h-[280px]";
}

/**
 * Menghasilkan nilai sizes untuk next/image.
 *
 * @param {number} index
 * @returns {string}
 */
export function getModelImageSizes(index) {
  if (index === 0) {
    return [
      "(max-width: 767px) calc(100vw - 32px)",
      "(max-width: 1199px) 40vw",
      "420px",
    ].join(", ");
  }

  return [
    "(max-width: 767px) calc(50vw - 24px)",
    "(max-width: 1199px) 28vw",
    "300px",
  ].join(", ");
}

/**
 * Membuat ID yang aman dipakai sebagai aria-labelledby.
 *
 * @param {string} sectionId
 * @returns {string}
 */
export function createSectionTitleId(sectionId) {
  if (!sectionId || typeof sectionId !== "string") {
    return "models-title";
  }

  return `${sectionId}-title`;
}

/**
 * Memastikan models selalu berupa array model yang valid.
 *
 * @param {unknown} models
 * @returns {Array<{id: string, image: string}>}
 */
export function normalizeModels(models) {
  if (!Array.isArray(models)) {
    return [];
  }

  return models.filter((model) => {
    return (
      model &&
      typeof model === "object" &&
      typeof model.id === "string" &&
      typeof model.image === "string"
    );
  });
}

/**
 * Menggabungkan className tanpa menyertakan nilai kosong.
 *
 * @param {...unknown} classes
 * @returns {string}
 */
export function combineClasses(...classes) {
  return classes.filter(Boolean).join(" ");
}