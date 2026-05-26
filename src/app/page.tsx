import Image from "next/image";
import {
  IconBowlChopsticks,
  IconCalendar,
  IconClock,
  IconMapPin,
  IconPhone,
  IconQrcode,
  IconStarFilled,
} from "@tabler/icons-react";

import { MenuShowcase } from "@/features/menu/components/MenuShowcase";
import { ReservationBuilder } from "@/features/reservation/components/ReservationBuilder";
import { bestSellers, reservationSteps, reviews } from "@/lib/content";
import { formatCurrency } from "@/lib/format";

export default function Home() {
  return (
    <main className="overflow-hidden bg-zinc-950">
      <section className="relative min-h-screen text-white">
        <Image
          src="/images/restaurant-interior.jpg"
          alt="Interior restoran RamenMura"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="noise-layer absolute inset-0 bg-zinc-950/70" />

        <header className="section-shell relative z-10 flex items-center justify-between py-5">
          <a href="#" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-red-600 text-white shadow-lg shadow-red-950/50">
              <IconBowlChopsticks size={24} aria-hidden />
            </span>
            <span>
              <span className="block text-lg font-black">RamenMura</span>
              <span className="block text-xs font-bold uppercase tracking-[0.22em] text-red-200">
                Reservation
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-bold text-white/80 md:flex">
            <a href="#menu" className="hover:text-white">
              Menu
            </a>
            <a href="#reservation" className="hover:text-white">
              Reservasi
            </a>
            <a href="/login?role=staff" className="hover:text-white">
              Staff
            </a>
            <a href="/login?role=admin" className="hover:text-white">
              Admin
            </a>
          </nav>
          <a
            href="#reservation"
            className="rounded-full bg-red-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-red-950/50 transition hover:bg-red-500"
          >
            Reservasi Sekarang
          </a>
        </header>

        <div className="section-shell relative z-10 grid min-h-[calc(100vh-92px)] items-center gap-10 py-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-red-100 backdrop-blur">
              <IconStarFilled size={16} className="text-red-300" aria-hidden />
              4.9 rating dari customer reservasi
            </div>
            <h1 className="mt-6 text-5xl font-black leading-[1.02] md:text-7xl">
              Ramen hangat, meja siap, antrean lebih singkat.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-200 md:text-lg">
              RamenMura adalah website reservasi dan pre-order untuk restoran
              ramen. Customer memilih meja, pesan menu sebelum datang, checkout,
              lalu staff memproses check-in dengan QR.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reservation"
                className="inline-flex h-13 items-center justify-center rounded-full bg-red-600 px-7 text-sm font-black text-white shadow-xl shadow-red-950/40 transition hover:bg-red-500"
              >
                Mulai reservasi
              </a>
              <a
                href="#menu"
                className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 text-sm font-black text-white backdrop-blur transition hover:bg-white/15"
              >
                Lihat menu
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["24", "Meja aktif"],
                ["15m", "Estimasi ready"],
                ["3", "Role utama"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg bg-white/10 p-4 backdrop-blur">
                  <p className="text-3xl font-black">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-zinc-300">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-[620px] rounded-full bg-red-600 p-5 shadow-2xl shadow-black/60">
              <div className="relative size-full overflow-hidden rounded-full border-[12px] border-white bg-zinc-900">
                <Image
                  src="/images/hero-ramen.jpg"
                  alt="Semangkuk ramen signature RamenMura"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute bottom-3 left-0 max-w-[260px] rounded-lg bg-white p-4 text-zinc-950 shadow-2xl">
              <p className="text-sm font-black">Status reservasi</p>
              <div className="mt-3 space-y-2 text-xs">
                {["Confirmed", "Checked-in", "Cooking", "Served"].map(
                  (status, index) => (
                    <div key={status} className="flex items-center gap-2">
                      <span
                        className={`size-2.5 rounded-full ${
                          index < 3 ? "bg-red-600" : "bg-zinc-300"
                        }`}
                      />
                      <span>{status}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <MenuShowcase />

      <section id="about" className="bg-zinc-950 py-16 text-white lg:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-red-300">
              About RamenMura
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
              Restoran ramen dengan sistem reservasi yang siap production.
            </h2>
            <p className="mt-5 text-base leading-8 text-zinc-400">
              Konsep visual mengikuti referensi yang kamu berikan: hero gelap,
              aksen merah kuat, makanan sebagai fokus utama, dan section menu
              yang langsung terasa seperti restoran. Bedanya, konten dan flow
              disesuaikan untuk ramen, QR reservation, pre-order, dan dashboard
              operasional.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {reservationSteps.map((step, index) => (
                <div key={step} className="rounded-lg bg-white/5 p-4">
                  <span className="text-sm font-black text-red-300">
                    0{index + 1}
                  </span>
                  <p className="mt-2 font-bold">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {bestSellers.slice(0, 4).map((item) => (
              <article key={item.id} className="rounded-lg bg-white p-3 text-zinc-950">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-2">
                  <p className="font-black">{item.name}</p>
                  <p className="mt-1 text-sm text-zinc-600">
                    {formatCurrency(item.price)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ReservationBuilder />

      <section id="reviews" className="bg-white py-16 text-zinc-950 lg:py-20">
        <div className="section-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-red-600">
                Customer review
              </p>
              <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
                Pengalaman reservasi yang terasa simpel.
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-red-50 px-5 py-3 text-sm font-black text-red-700">
              <IconStarFilled size={18} aria-hidden />
              4.9 dari customer
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-lg border border-zinc-200 p-6">
                <div className="flex gap-1 text-red-600">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <IconStarFilled key={index} size={18} aria-hidden />
                  ))}
                </div>
                <p className="mt-5 text-base leading-8 text-zinc-700">
                  &quot;{review.quote}&quot;
                </p>
                <p className="mt-5 font-black">{review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-12 text-white">
        <div className="section-shell grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-2xl font-black">RamenMura</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Next.js fullstack prototype untuk reservasi meja dan pre-order
              restoran ramen.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <IconMapPin className="mt-1 text-red-300" size={22} aria-hidden />
            <p className="text-sm leading-6 text-zinc-300">
              Jl. Sakura No. 18, Bandung
              <br />
              Buka setiap hari 11:00 - 21:30
            </p>
          </div>
          <div className="flex items-start gap-3">
            <IconPhone className="mt-1 text-red-300" size={22} aria-hidden />
            <p className="text-sm leading-6 text-zinc-300">
              0812-0000-2401
              <br />
              support@ramenmura.test
            </p>
          </div>
        </div>
        <div className="section-shell mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6 text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
          <span className="inline-flex items-center gap-2">
            <IconClock size={15} aria-hidden />
            Realtime reservation
          </span>
          <span className="inline-flex items-center gap-2">
            <IconCalendar size={15} aria-hidden />
            Anti double booking
          </span>
          <span className="inline-flex items-center gap-2">
            <IconQrcode size={15} aria-hidden />
            QR check-in ready
          </span>
        </div>
      </section>
    </main>
  );
}
