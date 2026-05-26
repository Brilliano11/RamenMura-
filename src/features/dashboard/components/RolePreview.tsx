import Link from "next/link";
import {
  IconChartBar,
  IconCircleCheck,
  IconQrcode,
  IconScan,
  IconShieldLock,
  IconToolsKitchen2,
  IconUsers,
} from "@tabler/icons-react";

import { adminMetrics, roleCards, staffQueue, tableMap } from "@/lib/content";

const iconMap = {
  Customer: IconUsers,
  Staff: IconScan,
  Admin: IconShieldLock,
};

const statusClass: Record<string, string> = {
  Available: "bg-emerald-500",
  Reserved: "bg-red-500",
  Occupied: "bg-zinc-500",
};

export function RolePreview() {
  return (
    <section id="roles" className="bg-zinc-950 py-16 text-white lg:py-20">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-red-300">
            Role based access
          </p>
          <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
            Satu website, tiga pengalaman operasional.
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-400">
            Struktur role dari dokumen diterjemahkan menjadi customer journey,
            staff check-in flow, dan admin dashboard. Ini siap dikembangkan
            menjadi protected route dengan JWT dan RBAC.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {roleCards.map((card) => {
            const Icon = iconMap[card.role];
            const href =
              card.role === "Customer"
                ? "/#reservation"
                : `/login?role=${card.role === "Staff" ? "staff" : "admin"}`;
            const cta =
              card.role === "Customer"
                ? "Akses tanpa login"
                : `Login ${card.role === "Staff" ? "karyawan" : "admin"}`;

            return (
              <article
                key={card.role}
                className="rounded-lg bg-white p-6 text-zinc-950"
              >
                <div className="grid size-12 place-items-center rounded-full bg-red-600 text-white">
                  <Icon size={22} aria-hidden />
                </div>
                <p className="mt-5 text-sm font-black uppercase tracking-[0.18em] text-red-600">
                  {card.role}
                </p>
                <h3 className="mt-2 text-2xl font-black">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {card.summary}
                </p>
                <ul className="mt-5 space-y-3 text-sm">
                  {card.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <IconCircleCheck
                        className="mt-0.5 shrink-0 text-red-600"
                        size={17}
                        aria-hidden
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={href}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-red-600 px-4 text-sm font-black text-white"
                >
                  {cta}
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-lg border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
                  Staff dashboard
                </p>
                <h3 className="mt-2 text-2xl font-black">
                  QR check-in dan kitchen flow
                </h3>
              </div>
              <IconQrcode className="text-red-300" size={34} aria-hidden />
            </div>
            <div className="mt-6 space-y-3">
              {staffQueue.map((item) => (
                <div
                  key={item.code}
                  className="grid gap-3 rounded-lg bg-zinc-900 p-4 text-sm sm:grid-cols-[110px_1fr_110px_110px] sm:items-center"
                >
                  <span className="font-black text-red-200">{item.code}</span>
                  <span>{item.guest}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-center text-xs font-black">
                    {item.status}
                  </span>
                  <span className="font-black">{item.total}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-3">
              <IconToolsKitchen2 className="text-red-300" size={30} aria-hidden />
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
                  Table management
                </p>
                <h3 className="text-2xl font-black">Layout meja realtime</h3>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {tableMap.map((table) => (
                <div key={table.code} className="rounded-lg bg-zinc-900 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-black">{table.code}</span>
                    <span
                      className={`size-3 rounded-full ${statusClass[table.status]}`}
                    />
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">
                    {table.seats} kursi
                  </p>
                  <p className="mt-3 text-xs font-black uppercase tracking-[0.14em] text-zinc-300">
                    {table.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {adminMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg bg-white p-5 text-zinc-950"
            >
              <IconChartBar className="text-red-600" size={24} aria-hidden />
              <p className="mt-4 text-sm text-zinc-500">{metric.label}</p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <p className="text-3xl font-black">{metric.value}</p>
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-700">
                  {metric.trend}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
