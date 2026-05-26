# RamenMura

Prototype website untuk sistem reservasi dan pre-order restoran ramen. Konsep
fitur mengikuti dokumen:

- Customer: landing page, menu, kustomisasi, reservasi meja, pre-order,
  checkout, QR reservation, tracking, history, profile, notifikasi. Customer
  tidak perlu login.
- Staff/Kasir: dashboard realtime, QR check-in, order status, table management,
  payment verification, activity log. Staff login lewat `/login?role=staff`.
- Admin: menu, kategori, promo, meja, user, staff, CMS landing page,
  analytics, reporting, payment monitoring, audit log. Admin login lewat
  `/login?role=admin`.

Stack awal mengikuti dokumen tech stack: Next.js App Router, TypeScript,
TailwindCSS, Mantine UI, Tabler Icons, Axios, Zod, React Hook Form, Zustand,
Prisma, dan PostgreSQL.

## Getting Started

Jalankan development server:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Struktur Penting

- `src/app/page.tsx`: landing page utama RamenMura.
- `src/app/login`: login mock khusus karyawan dan admin.
- `src/app/staff`: dashboard operasional karyawan/kasir.
- `src/app/admin`: dashboard manajemen admin.
- `src/features/menu`: menu showcase dengan search, filter, dan add to
  pre-order.
- `src/features/reservation`: form reservasi dan pre-order dengan React Hook
  Form, Zod, Mantine, dan Zustand.
- `src/features/dashboard`: preview Customer, Staff, Admin, dan CTA role.
- `src/components/RoleShell.tsx`: layout dashboard sekaligus guard akses role.
- `src/app/api/menus` dan `src/app/api/reservations`: contoh REST API route
  handler.
- `prisma/schema.prisma`: fondasi model database production.

## Demo Login

- Staff/Kasir: `staff@ramenmura.test`, password `staff123`
- Admin: `admin@ramenmura.test`, password `admin123`

Password boleh dikosongkan untuk mempercepat demo prototype, tetapi jika diisi
harus sesuai password demo.

## Next Step Backend

1. Buat database PostgreSQL atau Neon.
2. Copy `.env.example` menjadi `.env` dan isi credential.
3. Jalankan `npx prisma generate`.
4. Lanjutkan endpoint auth, order, payment, table, analytics, dan users.

## Asset

Foto makanan dan interior disimpan di `public/images` agar prototype tetap
punya visual restoran yang nyata saat dijalankan lokal.

## Deploy

Target deployment: Vercel. Database production: Neon PostgreSQL.
