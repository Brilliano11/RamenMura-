"use client";

import { useMemo, useState } from "react";
import {
  IconBell,
  IconCash,
  IconChecklist,
  IconClockHour4,
  IconQrcode,
  IconReceipt,
  IconSearch,
  IconTable,
  IconToolsKitchen2,
  IconUserPlus,
} from "@tabler/icons-react";

import { RoleShell } from "@/components/RoleShell";
import { formatCurrency } from "@/lib/format";
import {
  kitchenStatuses,
  staffActivities,
  staffNavItems,
  staffNotifications,
  staffOrders,
  staffPayments,
  staffReservations,
} from "@/lib/role-content";

const metricCards = [
  { label: "Reservasi hari ini", value: "42", detail: "+8 dari kemarin" },
  { label: "Meja aktif", value: "17", detail: "7 available, 6 occupied" },
  { label: "Order aktif", value: "23", detail: "5 cooking, 3 ready" },
  { label: "Payment pending", value: "6", detail: "Cash dan digital verify" },
];

const paymentStatusClass: Record<string, string> = {
  PAID: "bg-emerald-50 text-emerald-700",
  PENDING: "bg-amber-50 text-amber-700",
  EXPIRED: "bg-zinc-100 text-zinc-600",
};

const statusClass: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  CONFIRMED: "bg-blue-50 text-blue-700",
  CHECKED_IN: "bg-indigo-50 text-indigo-700",
  COOKING: "bg-red-50 text-red-700",
  READY: "bg-emerald-50 text-emerald-700",
  SERVED: "bg-teal-50 text-teal-700",
  COMPLETED: "bg-zinc-100 text-zinc-700",
  CANCELLED: "bg-zinc-200 text-zinc-500",
};

export function StaffDashboard() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [manualCode, setManualCode] = useState("RM-2401");
  const [checkedInCode, setCheckedInCode] = useState<string | null>(null);
  const [orderStatuses, setOrderStatuses] = useState<Record<string, string>>(
    Object.fromEntries(staffOrders.map((order) => [order.id, order.status])),
  );
  const [tableStatuses, setTableStatuses] = useState<Record<string, string>>({
    A1: "Available",
    A2: "Reserved",
    B1: "Occupied",
    B2: "Available",
    C1: "Reserved",
    C2: "Available",
  });

  const reservations = useMemo(() => {
    return staffReservations.filter((reservation) => {
      const matchesQuery =
        reservation.code.toLowerCase().includes(query.toLowerCase()) ||
        reservation.customer.toLowerCase().includes(query.toLowerCase()) ||
        reservation.phone.includes(query);
      const matchesStatus =
        statusFilter === "ALL" || reservation.status === statusFilter;

      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  const checkInReservation = staffReservations.find(
    (reservation) => reservation.code === checkedInCode,
  );

  return (
    <RoleShell
      role="STAFF"
      title="Dashboard operasional karyawan"
      description="Karyawan dan kasir mengelola reservasi hari ini, QR check-in, status order, meja, payment, bantuan customer, notifikasi, dan aktivitas shift."
      navItems={staffNavItems}
    >
      <section id="dashboard" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((metric) => (
          <div key={metric.label} className="rounded-lg bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-zinc-500">{metric.label}</p>
            <p className="mt-3 text-4xl font-black">{metric.value}</p>
            <p className="mt-2 text-sm text-zinc-500">{metric.detail}</p>
          </div>
        ))}
      </section>

      <section id="reservations" className="rounded-lg bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
              Reservation Management
            </p>
            <h2 className="mt-2 text-2xl font-black">
              Reservasi hari ini, search, filter, detail, konfirmasi, batal.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
            <label className="flex h-11 items-center gap-2 rounded-md border border-zinc-200 px-3">
              <IconSearch size={18} className="text-zinc-400" aria-hidden />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari kode, nama, HP"
                className="w-full text-sm outline-none"
              />
            </label>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 rounded-md border border-zinc-200 px-3 text-sm font-bold"
            >
              <option value="ALL">Semua status</option>
              {["PENDING", "CONFIRMED", "CHECKED_IN", "CANCELLED"].map(
                (status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ),
              )}
            </select>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-zinc-200 text-xs uppercase tracking-[0.12em] text-zinc-500">
              <tr>
                <th className="py-3">Kode</th>
                <th>Customer</th>
                <th>Jam</th>
                <th>Meja</th>
                <th>Status</th>
                <th>Pre-order</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.code} className="border-b border-zinc-100">
                  <td className="py-4 font-black text-red-600">
                    {reservation.code}
                  </td>
                  <td>
                    <p className="font-bold">{reservation.customer}</p>
                    <p className="text-xs text-zinc-500">{reservation.phone}</p>
                  </td>
                  <td>
                    {reservation.time}
                    <br />
                    <span className="text-xs text-zinc-500">
                      {reservation.guests} orang
                    </span>
                  </td>
                  <td className="font-bold">{reservation.table}</td>
                  <td>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-black ${
                        statusClass[reservation.status]
                      }`}
                    >
                      {reservation.status}
                    </span>
                  </td>
                  <td className="max-w-[220px] text-xs leading-5 text-zinc-600">
                    {reservation.preorder.join(", ")}
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <button className="rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white">
                        Konfirmasi
                      </button>
                      <button className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-black">
                        Batalkan
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="checkin" className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-lg bg-zinc-950 p-5 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <IconQrcode className="text-red-300" size={34} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
                QR Check-In System
              </p>
              <h2 className="text-2xl font-black">Scan QR reservasi</h2>
            </div>
          </div>
          <div className="mt-6 grid aspect-video place-items-center rounded-lg border border-dashed border-white/25 bg-white/5">
            <div className="text-center">
              <IconQrcode size={76} className="mx-auto text-white/80" />
              <p className="mt-3 text-sm font-bold text-zinc-300">
                Area scanner kamera / barcode
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <input
              value={manualCode}
              onChange={(event) => setManualCode(event.target.value.toUpperCase())}
              className="h-11 min-w-0 flex-1 rounded-md border border-white/10 bg-white/10 px-4 text-sm outline-none"
            />
            <button
              onClick={() => setCheckedInCode(manualCode)}
              className="rounded-md bg-red-600 px-4 text-sm font-black"
            >
              Check-in
            </button>
          </div>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
            Detail customer & pre-order
          </p>
          {checkInReservation ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-zinc-200 p-4">
                <p className="text-sm text-zinc-500">Customer</p>
                <p className="mt-1 text-2xl font-black">
                  {checkInReservation.customer}
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  {checkInReservation.phone}
                </p>
              </div>
              <div className="rounded-lg border border-zinc-200 p-4">
                <p className="text-sm text-zinc-500">Reservasi</p>
                <p className="mt-1 text-2xl font-black">
                  {checkInReservation.table} · {checkInReservation.time}
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  Auto check-in berhasil untuk {checkInReservation.code}
                </p>
              </div>
              <div className="md:col-span-2 rounded-lg bg-red-50 p-4">
                <p className="font-black text-red-700">Pre-order makanan</p>
                <p className="mt-2 text-sm leading-6 text-red-800">
                  {checkInReservation.preorder.join(", ")}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-lg border border-dashed border-zinc-200 p-5 text-sm leading-7 text-zinc-500">
              Input kode seperti RM-2401 untuk menampilkan detail customer dan
              pre-order.
            </div>
          )}
        </div>
      </section>

      <section id="orders" className="rounded-lg bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <IconToolsKitchen2 className="text-red-600" size={30} aria-hidden />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
              Order Management & Kitchen Flow
            </p>
            <h2 className="text-2xl font-black">
              Lihat order masuk, update cooking, ready, served, completed.
            </h2>
          </div>
        </div>
        <div className="mt-5 grid gap-4">
          {staffOrders.map((order) => (
            <article key={order.id} className="rounded-lg border border-zinc-200 p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-black">
                    {order.id} · {order.reservationCode}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">
                    Meja {order.table} · {order.items.join(", ")}
                  </p>
                </div>
                <p className="font-black">{formatCurrency(order.total)}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {kitchenStatuses.map((status) => (
                  <button
                    key={status}
                    onClick={() =>
                      setOrderStatuses((current) => ({
                        ...current,
                        [order.id]: status,
                      }))
                    }
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      orderStatuses[order.id] === status
                        ? "bg-red-600 text-white"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {status}
                  </button>
                ))}
                <button className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-black">
                  Tambah order tambahan
                </button>
              </div>
            </article>
          ))}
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
              Realtime meja, occupied, available, dan pindah meja.
            </h2>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Object.entries(tableStatuses).map(([code, status]) => (
            <div key={code} className="rounded-lg border border-zinc-200 p-4">
              <div className="flex items-center justify-between">
                <p className="text-2xl font-black">{code}</p>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-black">
                  {status}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    setTableStatuses((current) => ({
                      ...current,
                      [code]: "Occupied",
                    }))
                  }
                  className="rounded-full bg-red-600 px-3 py-2 text-xs font-black text-white"
                >
                  Occupied
                </button>
                <button
                  onClick={() =>
                    setTableStatuses((current) => ({
                      ...current,
                      [code]: "Available",
                    }))
                  }
                  className="rounded-full border border-zinc-200 px-3 py-2 text-xs font-black"
                >
                  Available
                </button>
              </div>
              <button className="mt-2 w-full rounded-full bg-zinc-100 px-3 py-2 text-xs font-black">
                Pindah meja pelanggan
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="payments" className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconCash className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                Payment Management
              </p>
              <h2 className="text-2xl font-black">
                Cash, digital verification, struk, invoice.
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {staffPayments.map((payment) => (
              <div
                key={payment.invoice}
                className="grid gap-3 rounded-lg border border-zinc-200 p-4 text-sm md:grid-cols-[120px_1fr_110px_120px_120px] md:items-center"
              >
                <p className="font-black text-red-600">{payment.invoice}</p>
                <p>{payment.code}</p>
                <p>{payment.method}</p>
                <span
                  className={`rounded-full px-3 py-1 text-center text-xs font-black ${
                    paymentStatusClass[payment.status]
                  }`}
                >
                  {payment.status}
                </span>
                <p className="font-black">{formatCurrency(payment.amount)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-zinc-950 p-5 text-white shadow-sm">
          <IconReceipt className="text-red-300" size={30} aria-hidden />
          <h3 className="mt-3 text-2xl font-black">Aksi kasir</h3>
          <div className="mt-4 grid gap-2">
            {[
              "Input pembayaran cash",
              "Verifikasi pembayaran digital",
              "Cetak struk",
              "Generate invoice",
            ].map((action) => (
              <button
                key={action}
                className="rounded-md bg-white/10 px-4 py-3 text-left text-sm font-bold"
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="assistance" className="grid gap-4 lg:grid-cols-3">
        {[
          {
            icon: IconUserPlus,
            title: "Bantu customer reservation",
            body: "Staff bisa membuat reservasi manual untuk customer yang datang langsung atau telepon.",
          },
          {
            icon: IconChecklist,
            title: "Input order walk-in",
            body: "Tambah order tanpa reservasi dan hubungkan dengan meja aktif.",
          },
          {
            icon: IconBell,
            title: "Notification system",
            body: "Reservasi baru, order baru, dan payment success muncul di dashboard.",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-lg bg-white p-5 shadow-sm">
            <item.icon className="text-red-600" size={30} aria-hidden />
            <h3 className="mt-3 text-xl font-black">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{item.body}</p>
          </div>
        ))}
      </section>

      <section id="activity" className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
            Notification System
          </p>
          <div className="mt-4 grid gap-3">
            {staffNotifications.map((notification) => (
              <div key={notification} className="rounded-lg bg-red-50 p-4 text-sm font-bold text-red-800">
                {notification}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <IconClockHour4 className="text-red-600" size={30} aria-hidden />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-600">
                Shift & Activity
              </p>
              <h2 className="text-2xl font-black">
                Activity log, tracking status, riwayat transaksi.
              </h2>
            </div>
          </div>
          <div className="mt-4 grid gap-3">
            {staffActivities.map((activity) => (
              <div key={activity} className="rounded-lg border border-zinc-200 p-4 text-sm font-bold">
                {activity}
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg bg-zinc-950 p-4 text-sm leading-7 text-zinc-300">
            Future upgrade: kitchen display system, printer integration, tablet
            cashier mode, dan realtime queue display.
          </div>
        </div>
      </section>
    </RoleShell>
  );
}
