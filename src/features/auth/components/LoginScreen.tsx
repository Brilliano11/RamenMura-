"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { IconBowlChopsticks, IconLock, IconUserShield } from "@tabler/icons-react";

import { useAuthStore } from "@/store/auth.store";
import type { AuthRole } from "@/types/auth.types";

export function LoginScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((state) => state.login);
  const initialRole = searchParams.get("role") === "admin" ? "ADMIN" : "STAFF";
  const [role, setRole] = useState<AuthRole>(initialRole);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const demoAccount = useMemo(
    () =>
      role === "ADMIN"
        ? { email: "admin@ramenmura.test", password: "admin123" }
        : { email: "staff@ramenmura.test", password: "staff123" },
    [role],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password && password !== demoAccount.password) {
      setError("Password demo tidak cocok.");
      return;
    }

    login(role);
    router.push(role === "ADMIN" ? "/admin" : "/staff");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 px-4 py-10 text-white">
      <div className="noise-layer absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-5xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section>
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-red-600">
              <IconBowlChopsticks size={26} aria-hidden />
            </span>
            <span>
              <span className="block text-xl font-black">RamenMura</span>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-red-200">
                Staff portal
              </span>
            </span>
          </Link>
          <h1 className="mt-10 text-5xl font-black leading-tight">
            Login hanya untuk karyawan dan admin.
          </h1>
          <p className="mt-5 max-w-xl leading-8 text-zinc-300">
            Customer tidak perlu login. Mereka tetap mengakses menu, reservasi,
            pre-order, checkout, dan QR dari halaman utama.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ["Customer", "Tanpa login, akses publik"],
              ["Staff/Admin", "Login untuk dashboard operasional"],
            ].map(([title, body]) => (
              <div key={title} className="rounded-lg bg-white/10 p-4">
                <p className="font-black">{title}</p>
                <p className="mt-1 text-sm text-zinc-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg bg-white p-6 text-zinc-950 shadow-2xl shadow-black/40"
        >
          <div className="grid size-12 place-items-center rounded-full bg-red-600 text-white">
            <IconUserShield size={24} aria-hidden />
          </div>
          <h2 className="mt-5 text-3xl font-black">Masuk dashboard</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Ini login mock untuk prototype. Backend JWT dan refresh token bisa
            dipasang setelah database dan auth service aktif.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["STAFF", "Karyawan / Kasir"],
              ["ADMIN", "Admin"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setRole(value as AuthRole);
                  setPassword("");
                  setError("");
                }}
                className={`rounded-lg border p-4 text-left transition ${
                  role === value
                    ? "border-red-600 bg-red-50 text-red-700"
                    : "border-zinc-200 bg-white hover:bg-zinc-50"
                }`}
              >
                <p className="font-black">{label}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Akses {value === "STAFF" ? "operasional kasir" : "manajemen sistem"}
                </p>
              </button>
            ))}
          </div>

          <label className="mt-6 block">
            <span className="text-sm font-black">Email demo</span>
            <input
              value={demoAccount.email}
              readOnly
              className="mt-2 h-12 w-full rounded-md border border-zinc-200 bg-zinc-100 px-4 text-sm"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm font-black">Password demo</span>
            <div className="mt-2 flex h-12 items-center gap-3 rounded-md border border-zinc-200 px-4">
              <IconLock size={18} className="text-zinc-400" aria-hidden />
              <input
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                placeholder={demoAccount.password}
                type="password"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </label>

          {error && (
            <p className="mt-3 rounded-md bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}

          <button className="mt-6 h-12 w-full rounded-full bg-red-600 text-sm font-black text-white transition hover:bg-red-500">
            Masuk sebagai {role === "ADMIN" ? "Admin" : "Karyawan / Kasir"}
          </button>
          <Link
            href="/"
            className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-zinc-200 text-sm font-black"
          >
            Kembali ke halaman customer
          </Link>
        </form>
      </div>
    </main>
  );
}
