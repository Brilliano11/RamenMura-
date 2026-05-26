"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  IconBowlChopsticks,
  IconHome,
  IconLogin,
  IconLogout,
  IconShieldLock,
} from "@tabler/icons-react";

import { useAuthStore } from "@/store/auth.store";
import type { AuthRole } from "@/types/auth.types";

export type DashboardNavItem = {
  href: string;
  label: string;
};

type RoleShellProps = {
  role: AuthRole;
  title: string;
  description: string;
  navItems: DashboardNavItem[];
  children: React.ReactNode;
};

const roleLabel: Record<AuthRole, string> = {
  STAFF: "Karyawan / Kasir",
  ADMIN: "Admin",
};

export function RoleShell({
  role,
  title,
  description,
  navItems,
  children,
}: RoleShellProps) {
  const router = useRouter();
  const hydrated = useAuthStore((state) => state.hydrated);
  const session = useAuthStore((state) => state.session);
  const hydrate = useAuthStore((state) => state.hydrate);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <main className="grid min-h-screen place-items-center bg-zinc-950 text-white">
        <div className="rounded-lg border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
            RamenMura
          </p>
          <p className="mt-3 text-2xl font-black">Memuat sesi...</p>
        </div>
      </main>
    );
  }

  if (!session || session.role !== role) {
    return (
      <main className="grid min-h-screen place-items-center bg-zinc-950 px-4 text-white">
        <div className="w-full max-w-md rounded-lg border border-white/10 bg-white p-6 text-zinc-950 shadow-2xl">
          <div className="grid size-12 place-items-center rounded-full bg-red-600 text-white">
            <IconShieldLock size={24} aria-hidden />
          </div>
          <h1 className="mt-5 text-3xl font-black">Akses butuh login</h1>
          <p className="mt-3 leading-7 text-zinc-600">
            Area ini khusus untuk {roleLabel[role]}. Customer tetap bisa
            reservasi tanpa login lewat halaman utama.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/login?role=${role.toLowerCase()}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-sm font-black text-white"
            >
              <IconLogin size={18} aria-hidden />
              Login {roleLabel[role]}
            </Link>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-zinc-200 px-5 text-sm font-black"
            >
              <IconHome size={18} aria-hidden />
              Halaman customer
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-100 text-zinc-950">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-zinc-200 bg-zinc-950 p-5 text-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-red-600">
              <IconBowlChopsticks size={23} aria-hidden />
            </span>
            <span>
              <span className="block text-lg font-black">RamenMura</span>
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-red-200">
                {roleLabel[role]}
              </span>
            </span>
          </Link>

          <nav className="mt-8 grid gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-bold text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-8 rounded-lg bg-white/10 p-4 text-sm">
            <p className="font-black">{session.name}</p>
            <p className="mt-1 text-zinc-400">{session.email}</p>
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-zinc-950"
            >
              <IconLogout size={17} aria-hidden />
              Logout
            </button>
          </div>
        </aside>

        <div>
          <header className="border-b border-zinc-200 bg-white px-5 py-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-red-600">
                  {roleLabel[role]}
                </p>
                <h1 className="mt-2 text-4xl font-black leading-tight md:text-5xl">
                  {title}
                </h1>
                <p className="mt-3 max-w-3xl leading-7 text-zinc-600">
                  {description}
                </p>
              </div>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-200 px-5 text-sm font-black"
              >
                Customer page
              </Link>
            </div>
          </header>

          <div className="space-y-6 p-5 lg:p-8">{children}</div>
        </div>
      </div>
    </main>
  );
}
