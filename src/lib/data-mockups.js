// src/lib/data-mockups.js

// Data simulasi utama untuk landing page Maison de Parfum.

// ============================================================
// 1. IDENTITAS BRAND DAN INFORMASI WEBSITE
// ============================================================

export const siteConfig = {
  name: "Maison de Parfum",
  initial: "M",
  tagline: "Seni dalam setiap aroma",
  description:
    "Maison de Parfum — rumah parfum dengan racikan aroma yang personal dan berkarakter.",
  language: "id",
  currency: "IDR",
  locale: "id-ID",
};

// ============================================================
// 2. NAVIGASI UTAMA WEBSITE
// ============================================================

// Label desktop dan drawer mobile dapat dibedakan melalui mobileLabel.
export const navigation = [
  {
    label: "Beranda",
    mobileLabel: "Beranda",
    href: "#home",
  },
  {
    label: "Koleksi",
    mobileLabel: "Koleksi parfum",
    href: "#collections",
  },
  {
    label: "Rumah & racikan",
    mobileLabel: "Rumah & racikan",
    href: "#atelier",
  },
  {
    label: "Wajah Maison",
    mobileLabel: "Wajah Maison",
    href: "#models",
  },
  {
    label: "Butik",
    mobileLabel: "Butik & konsultasi",
    href: "#boutique",
  },
];

// ============================================================
// 3. HERO SECTION
// ============================================================

export const heroSlides = [
  {
    id: "hero-01",
    eyebrow: "Rumah parfum dengan karakter",
    title: ["Aroma yang tinggal,", "jauh setelah", "kehadiran."],
    description:
      "Setiap racikan adalah perjalanan dari bahan pilihan menuju jejak aroma yang terasa dekat, personal, dan tak mudah dilupakan.",
    image:
      "https://images.unsplash.com/photo-1733660227163-01bc46e0d7d7?auto=format&fit=crop&w=1400&q=80",
    imageAlt:
      "Botol parfum kaca berisi cairan amber di atas kain satin berwarna champagne",
    caption: "Lebih dari aroma.",
    captionDescription:
      "Sebuah bahasa personal yang tak membutuhkan banyak kata.",
    footnote: {
      index: "01 / 04",
      text: "Racikan untuk dikenang",
    },
    primaryAction: {
      label: "Jelajahi koleksi",
      href: "#collections",
      iconName: "BsArrowUpRight",
    },
    secondaryAction: {
      label: "Tentang Maison",
      href: "#atelier",
      iconName: "BsArrowDownRight",
    },
  },
];

// ============================================================
// 4. FILOSOFI BRAND
// ============================================================

export const brandPhilosophy = {
  sectionNumber: "01",
  sectionLabel: "Filosofi",
  title:
    "Kami percaya, wangi terbaik bukan yang paling lantang. Melainkan yang paling dekat dengan diri Anda.",
  description:
    "Maison de Parfum merayakan seni meracik aroma melalui komposisi yang seimbang. Dari kesan pertama hingga jejak terakhir, setiap lapisan dirancang untuk membangun karakter yang utuh.",
};

// ============================================================
// 5. KATEGORI KOLEKSI PARFUM
// ============================================================

export const fragranceCategories = [
  { id: "all", label: "Semua" },
  { id: "woody", label: "Woody" },
  { id: "floral", label: "Floral" },
  { id: "fresh", label: "Fresh" },
  { id: "oriental", label: "Oriental" },
];

// ============================================================
// 6. DAFTAR PRODUK PARFUM
// ============================================================

export const products = [
  // =========================
  // WOODY
  // =========================

  {
    id: "bois-daube",
    number: "01",
    name: "Bois d’Aube",
    family: "Woody",
    category: "woody",
    description:
      "Kayu cendana yang hangat bertemu vetiver dan rempah lembut, membentuk aroma yang tenang dan dalam.",
    short: "Kayu cendana, vetiver, dan rempah hangat.",
    image:
      "https://images.unsplash.com/photo-1743915834302-59e283ed17cd?auto=format&fit=crop&w=900&q=78",
    imageAlt: "Botol parfum dengan nuansa botani dan cahaya alami",
    longevity: "8 jam",
    sillage: "Moderat",
    prices: {
      50: 1280000,
      100: 1890000,
    },
    notes: {
      top: {
        copy: "Kesan pertama yang segar dengan kilau sitrus dan rempah.",
        list: ["Bergamot", "Lada hitam"],
      },
      heart: {
        copy:
          "Bagian inti menghadirkan karakter kayu yang halus dan aromatik.",
        list: ["Cedarwood", "Geranium"],
      },
      base: {
        copy: "Jejak akhir yang hangat, kering, dan menetap lembut.",
        list: ["Sandalwood", "Vetiver", "Amber"],
      },
    },
  },
  {
    id: "cedre-fumee",
    number: "02",
    name: "Cèdre Fumé",
    family: "Woody",
    category: "woody",
    description:
      "Aroma kayu cedar panggang berpadu dengan sentuhan asap tipis dan lumut hutan yang menenangkan.",
    short: "Kayu cedar, dupa halus, dan lumut hutan.",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=78",
    imageAlt: "Botol parfum kaca gelap dengan latar elemen kayu",
    longevity: "9 jam",
    sillage: "Kuat",
    prices: {
      50: 1360000,
      100: 1990000,
    },
    notes: {
      top: {
        copy:
          "Aksen rempah kering dan daun cemara membuka aroma dengan tegas.",
        list: ["Cardamom", "Cypress"],
      },
      heart: {
        copy:
          "Kayu cedar Virginia memberikan tulang punggung aroma yang kokoh.",
        list: ["Virginia Cedar", "Incense"],
      },
      base: {
        copy:
          "Lumut ek dan guaiac wood menciptakan kesan bersahaja yang tahan lama.",
        list: ["Oakmoss", "Guaiac wood"],
      },
    },
  },
  {
    id: "vetiver-terre",
    number: "03",
    name: "Vétiver de Terre",
    family: "Woody",
    category: "woody",
    description:
      "Kesegaran akar vetiver setelah hujan dipadukan dengan jeruk pahit dan sentuhan tanah yang bersih.",
    short: "Akar vetiver, jeruk pahit, dan nilam.",
    image:
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=900&q=78",
    imageAlt: "Botol parfum minimalis di atas permukaan batu alami",
    longevity: "8 jam",
    sillage: "Moderat",
    prices: {
      50: 1310000,
      100: 1920000,
    },
    notes: {
      top: {
        copy:
          "Percikan grapefruit pahit memberikan kesegaran alami yang tajam.",
        list: ["Grapefruit", "Pink pepper"],
      },
      heart: {
        copy: "Akar vetiver berpadu dengan daun violet yang hijau.",
        list: ["Haitian Vetiver", "Violet leaf"],
      },
      base: {
        copy: "Nilam dan kayu kering menutup komposisi dengan rapi.",
        list: ["Patchouli", "Dry woods"],
      },
    },
  },

  // =========================
  // FLORAL
  // =========================

  {
    id: "fleur-minuit",
    number: "04",
    name: "Fleur de Minuit",
    family: "Floral",
    category: "floral",
    description:
      "Kelopak mawar dan iris berpadu dengan sentuhan musk yang lembut, seperti taman setelah senja.",
    short: "Mawar, iris, dan musk yang lembut.",
    image:
      "https://images.unsplash.com/photo-1739390346134-a9b564de5dfc?auto=format&fit=crop&w=900&q=78",
    imageAlt: "Botol parfum kaca di samping rangkaian bunga",
    longevity: "7 jam",
    sillage: "Lembut",
    prices: {
      50: 1350000,
      100: 1980000,
    },
    notes: {
      top: {
        copy:
          "Pembukaan floral yang jernih dengan kesegaran bunga putih.",
        list: ["Neroli", "Pear"],
      },
      heart: {
        copy: "Lapisan tengah terasa lembut, berkelopak, dan elegan.",
        list: ["Rose", "Iris"],
      },
      base: {
        copy:
          "Musk dan kayu memberi akhir yang halus dan dekat dengan kulit.",
        list: ["White musk", "Cashmere wood"],
      },
    },
  },
  {
    id: "jasmin-blanc",
    number: "05",
    name: "Jasmin Blanc",
    family: "Floral",
    category: "floral",
    description:
      "Melati putih yang mekar di pagi hari dipadukan dengan kelopak magnolia dan sentuhan madu tipis.",
    short: "Melati sambac, magnolia, dan musk lembut.",
    image:
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=900&q=78",
    imageAlt: "Botol parfum elegan di antara kelopak bunga putih",
    longevity: "8 jam",
    sillage: "Moderat",
    prices: {
      50: 1380000,
      100: 2010000,
    },
    notes: {
      top: {
        copy:
          "Kesan hijau segar dari batang bunga dan jeruk mandarin.",
        list: ["Green stems", "Mandarin"],
      },
      heart: {
        copy:
          "Melati sambac dan magnolia menghadirkan keharuman bunga yang murni.",
        list: ["Jasmine Sambac", "Magnolia"],
      },
      base: {
        copy:
          "Musk lembut dan sedikit cendana menahan aroma tetap anggun.",
        list: ["Soft musk", "Sandalwood"],
      },
    },
  },
  {
    id: "pivoine-douce",
    number: "06",
    name: "Pivoine Douce",
    family: "Floral",
    category: "floral",
    description:
      "Aroma bunga peony yang ringan dan berembun, dipermanis oleh leci segar dan kelopak mawar muda.",
    short: "Peony berembun, leci, dan mawar muda.",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=78",
    imageAlt: "Botol parfum dengan nuansa merah muda lembut",
    longevity: "6 jam",
    sillage: "Lembut",
    prices: {
      50: 1260000,
      100: 1850000,
    },
    notes: {
      top: {
        copy:
          "Leci dan bergamot memberikan pembukaan yang cerah dan bersahabat.",
        list: ["Lychee", "Bergamot"],
      },
      heart: {
        copy:
          "Bunga peony dan mawar muda mekar dengan tekstur ringan.",
        list: ["Peony", "Pink Rose"],
      },
      base: {
        copy:
          "Kayu cedar putih dan musk menjaga kesegaran floral tetap bersih.",
        list: ["White cedar", "Musk"],
      },
    },
  },

  // =========================
  // FRESH
  // =========================

  {
    id: "brume-claire",
    number: "07",
    name: "Brume Claire",
    family: "Fresh",
    category: "fresh",
    description:
      "Sitrus yang cerah dan teh hijau menciptakan kesan bersih, ringan, dan lapang.",
    short: "Bergamot, teh hijau, dan musk bersih.",
    image:
      "https://images.unsplash.com/photo-1615108395437-df128ad79e80?auto=format&fit=crop&w=900&q=78",
    imageAlt:
      "Botol parfum bening dengan bunga putih dan latar terang",
    longevity: "6 jam",
    sillage: "Ringan",
    prices: {
      50: 1180000,
      100: 1740000,
    },
    notes: {
      top: {
        copy:
          "Awal yang ringan dan berkilau dengan karakter sitrus.",
        list: ["Bergamot", "Lemon zest"],
      },
      heart: {
        copy:
          "Teh hijau dan neroli memberi rasa bersih yang seimbang.",
        list: ["Green tea", "Neroli"],
      },
      base: {
        copy:
          "Musk transparan menjaga aroma tetap ringan di kulit.",
        list: ["White musk", "Cedar"],
      },
    },
  },
  {
    id: "eau-de-figue",
    number: "08",
    name: "Eau de Figue",
    family: "Fresh",
    category: "fresh",
    description:
      "Kesegaran daun ara yang diremas berpadu dengan buah ara muda dan angin musim panas yang sejuk.",
    short: "Daun ara, buah ara hijau, dan kayu putih.",
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=900&q=78",
    imageAlt:
      "Botol parfum bernuansa hijau segar di bawah sinar matahari",
    longevity: "7 jam",
    sillage: "Moderat",
    prices: {
      50: 1270000,
      100: 1860000,
    },
    notes: {
      top: {
        copy:
          "Daun ara hijau memberikan sensasi segar yang alami dan renyah.",
        list: ["Fig leaf", "Mandarin"],
      },
      heart: {
        copy:
          "Buah ara muda dan teh putih menambah kelembutan organik.",
        list: ["Green fig", "White tea"],
      },
      base: {
        copy:
          "Kayu pohon ara dan musk menutup aroma dengan hangat dan bersih.",
        list: ["Fig wood", "White musk"],
      },
    },
  },
  {
    id: "sel-marin",
    number: "09",
    name: "Sel Marin",
    family: "Fresh",
    category: "fresh",
    description:
      "Percikan garam laut di atas batu karang berpadu dengan kulit jeruk nipis dan angin pesisir yang bebas.",
    short: "Garam laut, jeruk nipis, dan kayu apung.",
    image:
      "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=900&q=78",
    imageAlt:
      "Botol parfum kaca bening dengan pantulan cahaya biru lembut",
    longevity: "6 jam",
    sillage: "Ringan",
    prices: {
      50: 1220000,
      100: 1790000,
    },
    notes: {
      top: {
        copy:
          "Kulit jeruk nipis dan bergamot membuka aroma dengan energi cerah.",
        list: ["Lime zest", "Bergamot"],
      },
      heart: {
        copy:
          "Kristal garam laut dan sage menghadirkan nuansa udara pantai.",
        list: ["Sea salt", "Clary sage"],
      },
      base: {
        copy:
          "Kayu apung dan ambrette memberi jejak mineral yang bersih.",
        list: ["Driftwood", "Ambrette"],
      },
    },
  },

  // =========================
  // ORIENTAL
  // =========================

  {
    id: "ambre-serein",
    number: "10",
    name: "Ambre Serein",
    family: "Oriental",
    category: "oriental",
    description:
      "Amber, saffron, dan vanila bertemu dalam komposisi hangat dengan kedalaman yang lembut.",
    short: "Amber, saffron, dan vanila hangat.",
    image:
      "https://images.unsplash.com/photo-1733660227163-01bc46e0d7d7?auto=format&fit=crop&w=900&q=78",
    imageAlt:
      "Botol parfum berisi cairan amber dengan pantulan cahaya hangat",
    longevity: "9 jam",
    sillage: "Kuat",
    prices: {
      50: 1420000,
      100: 2080000,
    },
    notes: {
      top: {
        copy:
          "Saffron membuka komposisi dengan aksen rempah yang halus.",
        list: ["Saffron", "Mandarin"],
      },
      heart: {
        copy:
          "Amber resin menghadirkan inti yang hangat dan kaya.",
        list: ["Amber", "Labdanum"],
      },
      base: {
        copy:
          "Vanila dan tonka meninggalkan jejak lembut yang panjang.",
        list: ["Vanilla", "Tonka bean"],
      },
    },
  },
  {
    id: "oud-velours",
    number: "11",
    name: "Oud Velours",
    family: "Oriental",
    category: "oriental",
    description:
      "Kayu gaharu yang halus berpadu dengan kelopak mawar gelap dan resin kemenyan yang elegan.",
    short: "Kayu gaharu halus, mawar gelap, dan benzoin.",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=78",
    imageAlt:
      "Botol parfum dengan cairan berwarna keemasan pekat",
    longevity: "10 jam",
    sillage: "Kuat",
    prices: {
      50: 1580000,
      100: 2290000,
    },
    notes: {
      top: {
        copy:
          "Lada merah muda dan kayu manis tipis membuka aroma dengan hangat.",
        list: ["Pink pepper", "Cinnamon"],
      },
      heart: {
        copy:
          "Mawar Damaskus melembutkan karakter kayu gaharu yang dalam.",
        list: ["Damask Rose", "Agarwood (Oud)"],
      },
      base: {
        copy:
          "Resin benzoin dan cendana memberi akhir yang mewah dan tenang.",
        list: ["Benzoin", "Sandalwood"],
      },
    },
  },
  {
    id: "vanille-epicee",
    number: "12",
    name: "Vanille Épicée",
    family: "Oriental",
    category: "oriental",
    description:
      "Polong vanila Madagaskar yang tidak terlalu manis, diimbangi kayu manis, cengkeh, dan tembakau halus.",
    short:
      "Vanila Madagaskar, kayu manis, dan daun tembakau.",
    image:
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=900&q=78",
    imageAlt:
      "Botol parfum kaca dengan nuansa cokelat hangat",
    longevity: "9 jam",
    sillage: "Moderat",
    prices: {
      50: 1390000,
      100: 2040000,
    },
    notes: {
      top: {
        copy:
          "Kayu manis dan kapulaga memberi kehangatan rempah sejak awal.",
        list: ["Cinnamon bark", "Cardamom"],
      },
      heart: {
        copy:
          "Daun tembakau manis berpadu dengan bunga orkid vanila.",
        list: ["Tobacco leaf", "Vanilla orchid"],
      },
      base: {
        copy:
          "Vanila bourbon dan amber menciptakan pelukan aroma yang nyaman.",
        list: ["Bourbon Vanilla", "Amber"],
      },
    },
  },
];

// ============================================================
// 7. PENGATURAN DETAIL PRODUK
// ============================================================

export const productOptions = {
  sizes: [
    { value: 50, label: "50 ml" },
    { value: 100, label: "100 ml" },
  ],
  defaultSize: 50,
  defaultNote: "top",
  notesOrder: ["top", "heart", "base"],
};

// ============================================================
// 8. FILOSOFI DAN PROSES ATELIER
// ============================================================

export const atelierSection = {
  sectionNumber: "04",
  sectionLabel: "Rumah & racikan",
  title: "Dari bahan alam, menjadi cerita yang personal.",
  description:
    "Meracik parfum berarti memahami bagaimana bahan saling bertemu. Kami memulai dari karakter setiap bahan botani, menyusun lapisan aroma dengan cermat, lalu memberi ruang bagi komposisi untuk berkembang di kulit.",
  principles: [
    {
      number: "01",
      title: "Bahan yang berbicara",
      description:
        "Karakter kayu, bunga, rempah, dan sitrus dipilih berdasarkan perannya di dalam komposisi.",
    },
    {
      number: "02",
      title: "Keseimbangan racikan",
      description:
        "Top, heart, dan base notes disusun agar transisi aroma terasa alami dan menyatu.",
    },
    {
      number: "03",
      title: "Kesadaran pada kemasan",
      description:
        "Desain kemasan diarahkan pada bentuk yang sederhana dan komponen yang mudah dipilah.",
    },
  ],
};

// ============================================================
// 9. WAJAH MAISON
// ============================================================

export const modelsSection = {
  id: "models",
  sectionNumber: "05",
  sectionLabel: "Wajah Maison",
  title: "Aroma, dikenakan dengan cara yang personal.",
  description:
    "Tiga suasana yang menerjemahkan karakter koleksi: tenang, berani, dan ringan tanpa kehilangan kedekatannya.",

  models: [
    {
      id: "maison-woody",
      title: "Karakter yang tenang.",
      description:
        "Woody dan amber untuk jejak yang hangat, berlapis, dan dekat.",
      image:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80",
      imageAlt:
        "Model mengenakan busana gelap dalam potret editorial",
      width: 960,
      height: 1200,
      fragranceFamily: "Woody",
    },
    {
      id: "maison-floral",
      title: "Kehadiran yang lembut.",
      description:
        "Floral yang menyatu perlahan, tidak mendominasi.",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80",
      imageAlt:
        "Model dalam potret editorial dengan cahaya lembut",
      width: 800,
      height: 920,
      fragranceFamily: "Floral",
    },
    {
      id: "maison-fresh",
      title: "Kesan yang jernih.",
      description:
        "Fresh notes untuk ritme hari yang ringan dan lapang.",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80",
      imageAlt:
        "Model dalam potret editorial monokromatik",
      width: 800,
      height: 820,
      fragranceFamily: "Fresh",
    },
  ],

  note:
    "Foto model merupakan materi contoh untuk prototipe dan dapat diganti dengan kampanye resmi Maison de Parfum.",

  action: {
    label: "Temukan karakter aroma Anda",
    href: "#boutique",
    iconName: "BsArrowDownRight",
  },
};

// ============================================================
// 10. KONSULTASI BUTIK
// ============================================================

export const consultationSection = {
  sectionNumber: "06",
  sectionLabel: "Butik & konsultasi",
  title: "Temukan aroma yang terasa seperti Anda.",
  description:
    "Dalam sesi konsultasi, preferensi aroma Anda menjadi titik awal untuk mengenali keluarga wewangian dan menemukan racikan yang paling sesuai.",

  appointmentTitle: "Kunjungan personal",
  appointmentDescription:
    "Alamat butik dan ketersediaan jadwal akan dikonfirmasi setelah permintaan konsultasi diterima.",

  fields: {
    name: {
      label: "Nama lengkap",
      placeholder: "Nama Anda",
    },
    phone: {
      label: "Nomor WhatsApp / telepon",
      placeholder: "08xx xxxx xxxx",
    },
    boutique: {
      label: "Pilihan konsultasi",
      placeholder: "Pilih cara konsultasi",
      options: [
        {
          value: "Butik — jadwal dikonfirmasi",
          label: "Kunjungan butik",
        },
        {
          value: "Konsultasi daring",
          label: "Konsultasi daring",
        },
      ],
    },
    preference: {
      label: "Preferensi aroma",
      placeholder: "Pilih karakter aroma",
      options: [
        {
          value: "Woody",
          label: "Woody — hangat dan berkarakter",
        },
        {
          value: "Floral",
          label: "Floral — lembut dan anggun",
        },
        {
          value: "Fresh",
          label: "Fresh — bersih dan ringan",
        },
        {
          value: "Oriental",
          label: "Oriental — kaya dan dalam",
        },
        {
          value: "Belum yakin",
          label: "Belum yakin, ingin dibantu memilih",
        },
      ],
    },
  },

  submitLabel: "Kirim permintaan konsultasi",
  submitIconName: "BsArrowUpRight",
  helperText:
    "Form ini merupakan simulasi dan belum mengirim data ke server.",
};

// ============================================================
// 11. KERANJANG BELANJA
// ============================================================

export const cartConfig = {
  storageKey: "maison-de-parfum-cart-v1",
  maxQuantityPerVariant: 10,
  emptyMessage:
    "Tas Anda masih kosong. Temukan aroma yang ingin dibawa pulang.",
  checkoutMessage:
    "Pemesanan dan pembayaran belum tersedia pada prototipe ini.",
  checkoutLabel: "Lanjutkan ke konsultasi",
  checkoutIconName: "BsArrowUpRight",
};

// ============================================================
// 12. FOOTER
// ============================================================

export const footerSection = {
  brandInitial: "M",
  brandName: "Maison de Parfum",

  description:
    "Sebuah konsep rumah parfum dengan pendekatan editorial, komposisi aroma, dan pengalaman konsultasi personal.",

  links: [
    {
      label: "Koleksi",
      href: "#collections",
    },
    {
      label: "Rumah & racikan",
      href: "#atelier",
    },
    {
      label: "Wajah Maison",
      href: "#models",
    },
    {
      label: "Konsultasi",
      href: "#boutique",
    },
    {
      label: "Kembali ke atas",
      href: "#home",
    },
  ],

  copyrightText: "Prototipe konsep.",

  disclaimer:
    "Nama varian, komposisi, performa, dan harga merupakan konten simulasi.",

  photoCredit: {
    label: "Unsplash",
    url: "https://unsplash.com",
  },
};