import { menuItems, tableMap } from "./content";

export const staffNavItems = [
  { href: "#dashboard", label: "Dashboard Staff" },
  { href: "#reservations", label: "Reservation Management" },
  { href: "#checkin", label: "QR Check-In" },
  { href: "#orders", label: "Order Management" },
  { href: "#tables", label: "Table Management" },
  { href: "#payments", label: "Payment Management" },
  { href: "#assistance", label: "Customer Assistance" },
  { href: "#activity", label: "Shift & Activity" },
];

export const adminNavItems = [
  { href: "#dashboard", label: "Admin Dashboard" },
  { href: "#menu", label: "Menu Management" },
  { href: "#promos", label: "Category & Promo" },
  { href: "#tables", label: "Table Management" },
  { href: "#reservations", label: "Reservations" },
  { href: "#users", label: "User & Staff" },
  { href: "#cms", label: "Landing Page CMS" },
  { href: "#analytics", label: "Analytics & Reporting" },
  { href: "#payments", label: "Payment Management" },
  { href: "#settings", label: "System & Security" },
];

export const staffReservations = [
  {
    code: "RM-2401",
    customer: "Nadia",
    phone: "0812-1111-2026",
    time: "18:30",
    guests: 4,
    table: "B2",
    status: "CONFIRMED",
    preorder: ["Tonkotsu Classic x2", "Crispy Gyoza x1"],
    payment: "PAID",
  },
  {
    code: "RM-2402",
    customer: "Bimo",
    phone: "0813-2222-2026",
    time: "19:00",
    guests: 2,
    table: "A2",
    status: "PENDING",
    preorder: ["Karai Miso Ramen x1"],
    payment: "PENDING",
  },
  {
    code: "RM-2403",
    customer: "Sari",
    phone: "0821-3333-2026",
    time: "19:15",
    guests: 6,
    table: "C1",
    status: "CHECKED_IN",
    preorder: ["Pork Belly Shio x3", "Salmon Don x2"],
    payment: "PAID",
  },
  {
    code: "RM-2404",
    customer: "Yoga",
    phone: "0857-4444-2026",
    time: "20:00",
    guests: 3,
    table: "B1",
    status: "CANCELLED",
    preorder: ["Shoyu Minced Ramen x2"],
    payment: "EXPIRED",
  },
];

export const kitchenStatuses = [
  "PENDING",
  "CONFIRMED",
  "CHECKED_IN",
  "COOKING",
  "READY",
  "SERVED",
  "COMPLETED",
];

export const staffOrders = [
  {
    id: "ORD-701",
    reservationCode: "RM-2401",
    table: "B2",
    items: ["Tonkotsu Classic x2", "Crispy Gyoza x1"],
    status: "CONFIRMED",
    total: 148000,
  },
  {
    id: "ORD-702",
    reservationCode: "RM-2403",
    table: "C1",
    items: ["Pork Belly Shio x3", "Salmon Don x2"],
    status: "COOKING",
    total: 310000,
  },
  {
    id: "ORD-703",
    reservationCode: "WALK-IN",
    table: "A1",
    items: ["Karai Miso Ramen x1", "Gyoza x1"],
    status: "READY",
    total: 94000,
  },
];

export const staffPayments = [
  {
    invoice: "INV-2401",
    code: "RM-2401",
    method: "QRIS",
    amount: 148000,
    status: "PAID",
  },
  {
    invoice: "INV-2402",
    code: "RM-2402",
    method: "CASH",
    amount: 62000,
    status: "PENDING",
  },
  {
    invoice: "INV-2403",
    code: "RM-2403",
    method: "EWALLET",
    amount: 310000,
    status: "PAID",
  },
];

export const staffNotifications = [
  "Reservasi baru RM-2405 masuk untuk jam 20:30",
  "Order baru dari meja B2 menunggu konfirmasi dapur",
  "Payment success untuk invoice INV-2403",
];

export const staffActivities = [
  "15:12 - Kasir RamenMura confirmed RM-2401",
  "15:18 - Meja C1 dipindah dari reserved ke occupied",
  "15:26 - Order ORD-702 ditandai cooking",
  "15:31 - Payment cash INV-2402 menunggu input",
];

export const adminDashboardMetrics = [
  { label: "Statistik penjualan", value: "Rp 42,8 jt", trend: "+16%" },
  { label: "Statistik reservasi", value: "318", trend: "+24%" },
  { label: "Statistik customer", value: "1.284", trend: "+11%" },
  { label: "Statistik meja", value: "24 meja", trend: "8 aktif" },
];

export const adminMenuRows = menuItems.map((item, index) => ({
  ...item,
  stock: [18, 12, 22, 9, 31, 14][index] ?? 10,
  categoryName: item.category,
}));

export const adminCategories = [
  { name: "Ramen", count: 4 },
  { name: "Rice Bowl", count: 1 },
  { name: "Side Dish", count: 1 },
  { name: "Drink", count: 0 },
];

export const adminPromos = [
  {
    title: "Lunch Ramen Set",
    channel: "Banner landing page",
    discount: "15%",
    status: "ACTIVE",
  },
  {
    title: "Voucher QRIS Weekend",
    channel: "Voucher discount",
    discount: "20%",
    status: "DRAFT",
  },
];

export const adminTables = tableMap.map((table) => ({
  ...table,
  minSpend: table.seats >= 6 ? "Rp 300.000" : "Rp 120.000",
}));

export const adminUsers = [
  { name: "Dina Prameswari", role: "CUSTOMER", status: "ACTIVE" },
  { name: "Raka Putra", role: "CUSTOMER", status: "ACTIVE" },
  { name: "Kasir RamenMura", role: "STAFF", status: "ACTIVE" },
  { name: "Admin RamenMura", role: "ADMIN", status: "ACTIVE" },
];

export const adminStaff = [
  { name: "Fahmi", role: "Kasir", shift: "Morning" },
  { name: "Nanda", role: "Floor Staff", shift: "Evening" },
  { name: "Ira", role: "Kitchen Lead", shift: "Evening" },
];

export const adminRevenueBars = [
  { day: "Sen", revenue: 62 },
  { day: "Sel", revenue: 48 },
  { day: "Rab", revenue: 78 },
  { day: "Kam", revenue: 56 },
  { day: "Jum", revenue: 92 },
  { day: "Sab", revenue: 100 },
  { day: "Min", revenue: 86 },
];

export const adminTopMenus = [
  { name: "Karai Miso Ramen", sold: 168 },
  { name: "Tonkotsu Classic", sold: 142 },
  { name: "Crispy Gyoza", sold: 121 },
];

export const adminPaymentLogs = [
  { code: "TRX-901", method: "QRIS", status: "PAID", amount: "Rp 148.000" },
  { code: "TRX-902", method: "OVO", status: "VERIFY", amount: "Rp 96.000" },
  { code: "TRX-903", method: "CASH", status: "PAID", amount: "Rp 64.000" },
];

export const adminSecurityItems = [
  "Role permission",
  "Activity logs",
  "Audit logs",
  "Session management",
];
