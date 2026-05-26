import type { MenuItem, RoleCard } from "@/types/restaurant.types";

export const menuItems: MenuItem[] = [
  {
    id: "tonkotsu-classic",
    name: "Tonkotsu Classic",
    category: "Ramen",
    price: 58000,
    image: "/images/signature-tonkotsu.jpg",
    description:
      "Kaldu tulang sapi 12 jam, chashu, ajitama, daun bawang, dan nori.",
    spicyLevel: 1,
    tags: ["Best seller", "Ajitama"],
    available: true,
    bestSeller: true,
  },
  {
    id: "karai-miso",
    name: "Karai Miso Ramen",
    category: "Ramen",
    price: 62000,
    image: "/images/karai-ramen.jpg",
    description:
      "Miso pedas, minyak cabai, jagung manis, bok choy, dan telur setengah matang.",
    spicyLevel: 4,
    tags: ["Pedas", "Miso"],
    available: true,
    bestSeller: true,
  },
  {
    id: "shoyu-minced",
    name: "Shoyu Minced Ramen",
    category: "Ramen",
    price: 54000,
    image: "/images/shoyu-ramen.jpg",
    description:
      "Kuah shoyu ringan, ayam cincang gurih, wortel, tauge, dan pakcoy.",
    spicyLevel: 2,
    tags: ["Light broth", "Favorit siang"],
    available: true,
  },
  {
    id: "pork-belly-takeaway",
    name: "Pork Belly Shio",
    category: "Ramen",
    price: 64000,
    image: "/images/pork-ramen.jpg",
    description:
      "Shio broth bening dengan pork belly, ajitama, jamur, dan negi.",
    spicyLevel: 1,
    tags: ["Limited", "Shio"],
    available: true,
    bestSeller: true,
  },
  {
    id: "gyoza-crisp",
    name: "Crispy Gyoza",
    category: "Side Dish",
    price: 32000,
    image: "/images/gyoza.jpg",
    description: "Gyoza goreng renyah dengan saus ponzu dan minyak cabai.",
    spicyLevel: 1,
    tags: ["Snack", "Shareable"],
    available: true,
    bestSeller: true,
  },
  {
    id: "salmon-don",
    name: "Salmon Don",
    category: "Rice Bowl",
    price: 59000,
    image: "/images/salmon-don.jpg",
    description:
      "Pilihan rice bowl cepat untuk tamu walk-in yang tidak ingin ramen.",
    spicyLevel: 0,
    tags: ["Quick lunch"],
    available: true,
  },
];

export const bestSellers = menuItems.filter((item) => item.bestSeller);

export const reservationSteps = [
  "Pilih meja dan waktu datang",
  "Tambahkan pre-order ramen",
  "Checkout dan bayar QRIS atau cash",
  "Datang, scan QR, lalu staff mulai cooking",
];

export const roleCards: RoleCard[] = [
  {
    role: "Customer",
    title: "Akses publik tanpa login",
    summary:
      "Customer langsung melihat menu, reservasi, pre-order, checkout, dan membawa QR reservasi tanpa membuat akun.",
    features: [
      "Menu, filter kategori, level pedas, topping",
      "Reservasi meja, checkout, invoice, QR",
      "Tracking status reservasi dan riwayat",
      "Notifikasi status reservasi dan pesanan",
    ],
  },
  {
    role: "Staff",
    title: "Kasir dan operasional lantai",
    summary:
      "Staff login untuk mengelola check-in, pembayaran cash, status order, dan meja aktif.",
    features: [
      "Scan QR atau input kode manual",
      "Update cooking, ready, served, completed",
      "Kelola meja available, reserved, occupied",
      "Activity log shift dan transaksi",
    ],
  },
  {
    role: "Admin",
    title: "Kontrol bisnis restoran",
    summary:
      "Admin login untuk memantau revenue, menu, promo, role user, staff, dan pengaturan sistem.",
    features: [
      "CRUD menu, kategori, promo, meja",
      "Analytics revenue, peak hours, menu terlaris",
      "Role permission, audit log, session",
      "Export PDF dan Excel untuk laporan",
    ],
  },
];

export const reviews = [
  {
    name: "Dina Prameswari",
    quote:
      "Reservasi jam makan malam jadi tenang. Pesanan ramen sudah masuk dapur saat kami scan QR.",
    rating: 5,
  },
  {
    name: "Raka Putra",
    quote:
      "Topping dan level pedasnya jelas. Cocok buat datang rame-rame karena meja bisa dipilih dulu.",
    rating: 5,
  },
  {
    name: "Maya Santoso",
    quote:
      "UI-nya enak, status reservasi juga jelas. Tidak perlu chat admin berkali-kali.",
    rating: 5,
  },
];

export const tableMap = [
  { code: "A1", seats: 2, status: "Available" },
  { code: "A2", seats: 2, status: "Reserved" },
  { code: "B1", seats: 4, status: "Occupied" },
  { code: "B2", seats: 4, status: "Available" },
  { code: "C1", seats: 6, status: "Reserved" },
  { code: "C2", seats: 8, status: "Available" },
];

export const staffQueue = [
  { code: "RM-2401", guest: "Nadia", status: "CONFIRMED", total: "Rp 148.000" },
  { code: "RM-2402", guest: "Bimo", status: "COOKING", total: "Rp 96.000" },
  { code: "RM-2403", guest: "Sari", status: "READY", total: "Rp 210.000" },
];

export const adminMetrics = [
  { label: "Reservasi hari ini", value: "42", trend: "+18%" },
  { label: "Revenue", value: "Rp 8,4 jt", trend: "+12%" },
  { label: "Order aktif", value: "17", trend: "Realtime" },
  { label: "Repeat customer", value: "34%", trend: "+7%" },
];

export const toppings = [
  "Ajitama",
  "Chashu",
  "Nori",
  "Jagung",
  "Bok choy",
  "Extra noodle",
];
