"use client";

import {
  IconAdjustments,
  IconChartBar,
  IconCreditCard,
  IconFileExport,
  IconLockAccess,
  IconPhotoEdit,
  IconPlus,
  IconReceiptRefund,
  IconSettings,
  IconTable,
  IconTicket,
  IconToolsKitchen2,
  IconUsers,
} from "@tabler/icons-react";

import { RoleShell } from "@/components/RoleShell";
import { formatCurrency } from "@/lib/format";
import {
  adminCategories,
  adminDashboardMetrics,
  adminMenuRows,
  adminNavItems,
  adminPaymentLogs,
  adminPromos,
  adminRevenueBars,
  adminSecurityItems,
  adminStaff,
  adminTables,
  adminTopMenus,
  adminUsers,
  staffReservations,
} from "@/lib/role-content";

const managementActions = ["Tambah", "Edit", "Hapus"];

const settingCards = [
  { title: "Jam operasional restoran", value: "11:00 - 21:30" },
  { title: "Pajak restoran", value: "10%" },
  { title: "Service charge", value: "5%" },
  { title: "Pengaturan QR", value: "Prefix RAMENMURA" },
  { title: "Payment gateway", value: "Midtrans sandbox" },
];

export function AdminDashboard() {
  return (
    <RoleShell
      role="ADMIN"
      title="Dashboard kontrol admin"
      description="Admin mengelola keseluruhan sistem restoran: menu, kategori, promo, meja, reservasi, user, staff, CMS landing page, analytics, payment, settings, dan security."
      navItems={adminNavItems}
    >
      <section id="dashboard" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminDashboardMetrics.map((metric) => (
          <div key={metric.label} className="rounded-lg bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-zinc-500">{metric.label}</p>
            <p className="mt-3 text-3xl font-black">{metric.value}</p>
            <p className="mt-2 rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
              {metric.trend}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_0.8fr]">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconChartBar className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                Grafik revenue
              </p>
              <h2 className="text-2xl font-black">Revenue dan order harian</h2>
            </div>
          </div>
          <div className="mt-8 grid h-64 grid-cols-7 items-end gap-3">
            {adminRevenueBars.map((bar) => (
              <div key={bar.day} className="flex h-full flex-col justify-end gap-2">
                <div
                  className="mx-auto w-full max-w-10 rounded-t-md bg-red-600"
                  style={{ height: `${Math.max(bar.revenue, 12)}%` }}
                />
                <span className="text-center text-xs font-black text-zinc-500">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-zinc-950 p-5 text-white shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
            Menu terlaris
          </p>
          <div className="mt-5 grid gap-3">
            {adminTopMenus.map((menu, index) => (
              <div key={menu.name} className="rounded-lg bg-white/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black">
                    {index + 1}. {menu.name}
                  </p>
                  <p className="text-sm text-red-200">{menu.sold} sold</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-7 text-zinc-400">
            Peak hours: 18:00 - 20:00. Repeat customer: 34%.
          </p>
        </div>
      </section>

      <section id="menu" className="rounded-lg bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
              Menu Management
            </p>
            <h2 className="mt-2 text-2xl font-black">
              CRUD menu, upload gambar, harga, stok, kategori.
            </h2>
          </div>
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-sm font-black text-white">
            <IconPlus size={18} aria-hidden />
            Tambah menu
          </button>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="border-b border-zinc-200 text-xs uppercase tracking-[0.12em] text-zinc-500">
              <tr>
                <th className="py-3">Menu</th>
                <th>Kategori</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {adminMenuRows.map((item) => (
                <tr key={item.id} className="border-b border-zinc-100">
                  <td className="py-4">
                    <p className="font-black">{item.name}</p>
                    <p className="text-xs text-zinc-500">Upload gambar menu ready</p>
                  </td>
                  <td>{item.categoryName}</td>
                  <td className="font-bold">{formatCurrency(item.price)}</td>
                  <td>{item.stock}</td>
                  <td>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
                      {item.available ? "AVAILABLE" : "HABIS"}
                    </span>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      {managementActions.map((action) => (
                        <button
                          key={action}
                          className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-black"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="promos" className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconToolsKitchen2 className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                Category Management
              </p>
              <h2 className="text-2xl font-black">Tambah, edit, hapus kategori.</h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {adminCategories.map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between rounded-lg border border-zinc-200 p-4"
              >
                <div>
                  <p className="font-black">{category.name}</p>
                  <p className="text-sm text-zinc-500">{category.count} menu</p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-black">
                    Edit
                  </button>
                  <button className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconTicket className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                Promo Management
              </p>
              <h2 className="text-2xl font-black">
                Promo, banner landing page, voucher discount.
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {adminPromos.map((promo) => (
              <div key={promo.title} className="rounded-lg border border-zinc-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-black">{promo.title}</p>
                    <p className="mt-1 text-sm text-zinc-500">
                      {promo.channel} · {promo.discount}
                    </p>
                  </div>
                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
                    {promo.status}
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  {managementActions.map((action) => (
                    <button
                      key={action}
                      className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-black"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tables" className="rounded-lg bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <IconTable className="text-red-600" size={30} aria-hidden />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
              Table Management
            </p>
            <h2 className="text-2xl font-black">
              CRUD meja, kapasitas, status, dan minimum spend.
            </h2>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {adminTables.map((table) => (
            <div key={table.code} className="rounded-lg border border-zinc-200 p-4">
              <div className="flex items-center justify-between">
                <p className="text-2xl font-black">{table.code}</p>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-black">
                  {table.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-500">
                {table.seats} kursi · {table.minSpend}
              </p>
              <div className="mt-4 flex gap-2">
                {managementActions.map((action) => (
                  <button
                    key={action}
                    className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-black"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="reservations" className="rounded-lg bg-white p-5 shadow-sm">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
          Reservation Management
        </p>
        <h2 className="mt-2 text-2xl font-black">
          Melihat seluruh reservasi, filter, search, batal, edit.
        </h2>
        <div className="mt-5 grid gap-3">
          {staffReservations.map((reservation) => (
            <div
              key={reservation.code}
              className="grid gap-3 rounded-lg border border-zinc-200 p-4 text-sm md:grid-cols-[110px_1fr_120px_120px_160px] md:items-center"
            >
              <p className="font-black text-red-600">{reservation.code}</p>
              <div>
                <p className="font-bold">{reservation.customer}</p>
                <p className="text-xs text-zinc-500">{reservation.preorder.join(", ")}</p>
              </div>
              <p>{reservation.time}</p>
              <p>{reservation.status}</p>
              <div className="flex gap-2">
                <button className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-black">
                  Edit
                </button>
                <button className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
                  Batalkan
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="users" className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconUsers className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                User Management
              </p>
              <h2 className="text-2xl font-black">
                Customer, staff, reset password, suspend, edit role.
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {adminUsers.map((user) => (
              <div key={user.name} className="flex items-center justify-between rounded-lg border border-zinc-200 p-4">
                <div>
                  <p className="font-black">{user.name}</p>
                  <p className="text-sm text-zinc-500">
                    {user.role} · {user.status}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-black">
                    Reset
                  </button>
                  <button className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
                    Role
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
            Staff Management
          </p>
          <h2 className="mt-2 text-2xl font-black">
            Tambah, edit, hapus, dan atur role staff.
          </h2>
          <div className="mt-5 grid gap-3">
            {adminStaff.map((staff) => (
              <div key={staff.name} className="rounded-lg border border-zinc-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-black">{staff.name}</p>
                    <p className="text-sm text-zinc-500">
                      {staff.role} · {staff.shift}
                    </p>
                  </div>
                  <button className="rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white">
                    Atur role
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cms" className="rounded-lg bg-zinc-950 p-5 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <IconPhotoEdit className="text-red-300" size={30} aria-hidden />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
              Landing Page CMS
            </p>
            <h2 className="text-2xl font-black">
              Edit hero, gallery, review, promo banner, CTA.
            </h2>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {["Hero section", "Gallery", "Review", "Promo banner", "CTA"].map(
            (item) => (
              <button
                key={item}
                className="rounded-lg bg-white/10 p-4 text-left text-sm font-black"
              >
                Edit {item}
              </button>
            ),
          )}
        </div>
      </section>

      <section id="analytics" className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconFileExport className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                Analytics & Reporting
              </p>
              <h2 className="text-2xl font-black">
                Revenue harian/bulanan, peak hours, repeat customer.
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {["Revenue harian", "Revenue bulanan", "Peak hours", "Repeat customer"].map(
              (item) => (
                <div key={item} className="rounded-lg border border-zinc-200 p-4">
                  <p className="font-black">{item}</p>
                  <p className="mt-2 text-sm text-zinc-500">
                    Siap diekspor sebagai PDF atau Excel.
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
            Export
          </p>
          <div className="mt-5 grid gap-3">
            <button className="rounded-full bg-red-600 px-5 py-3 text-sm font-black text-white">
              Export PDF
            </button>
            <button className="rounded-full border border-zinc-200 px-5 py-3 text-sm font-black">
              Export Excel
            </button>
          </div>
        </div>
      </section>

      <section id="payments" className="rounded-lg bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <IconCreditCard className="text-red-600" size={30} aria-hidden />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
              Payment Management
            </p>
            <h2 className="text-2xl font-black">
              Monitoring transaksi, refund, verifikasi, transaction logs.
            </h2>
          </div>
        </div>
        <div className="mt-5 grid gap-3">
          {adminPaymentLogs.map((log) => (
            <div
              key={log.code}
              className="grid gap-3 rounded-lg border border-zinc-200 p-4 text-sm md:grid-cols-[110px_1fr_130px_130px_130px] md:items-center"
            >
              <p className="font-black text-red-600">{log.code}</p>
              <p>{log.method}</p>
              <p>{log.status}</p>
              <p className="font-black">{log.amount}</p>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-red-50 px-3 py-2 text-xs font-black text-red-700">
                <IconReceiptRefund size={15} aria-hidden />
                Refund
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="settings" className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconSettings className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                System Settings
              </p>
              <h2 className="text-2xl font-black">
                Operasional restoran dan payment gateway.
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {settingCards.map((setting) => (
              <div key={setting.title} className="rounded-lg border border-zinc-200 p-4">
                <p className="text-sm text-zinc-500">{setting.title}</p>
                <p className="mt-2 font-black">{setting.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-zinc-950 p-5 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <IconLockAccess className="text-red-300" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
                Security & Access Control
              </p>
              <h2 className="text-2xl font-black">RBAC dan audit.</h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {adminSecurityItems.map((item) => (
              <div key={item} className="rounded-lg bg-white/10 p-4 text-sm font-black">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg bg-red-600/20 p-4 text-sm leading-7 text-red-100">
            Future admin: multi branch, franchise dashboard, AI analytics,
            inventory, attendance, smart reservation prediction.
          </div>
        </div>
      </section>

      <section className="rounded-lg bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <IconAdjustments className="text-red-600" size={30} aria-hidden />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
              Future Admin Features
            </p>
            <h2 className="text-2xl font-black">
              Upgrade phase: inventory, employee attendance, AI prediction.
            </h2>
          </div>
        </div>
      </section>
    </RoleShell>
  );
}
