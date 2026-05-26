"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { IconFlame, IconSearch, IconShoppingBag } from "@tabler/icons-react";

import { menuItems } from "@/lib/content";
import { formatCurrency } from "@/lib/format";
import { useReservationStore } from "@/store/reservation.store";
import type { MenuCategory } from "@/types/restaurant.types";

const categories: Array<MenuCategory | "All"> = [
  "All",
  "Ramen",
  "Rice Bowl",
  "Side Dish",
  "Drink",
];

export function MenuShowcase() {
  const [category, setCategory] = useState<MenuCategory | "All">("All");
  const [query, setQuery] = useState("");
  const addItem = useReservationStore((state) => state.addItem);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section id="menu" className="red-gradient py-16 text-white lg:py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">
              Popular dishes
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-black leading-tight md:text-5xl">
              Menu best seller yang bisa langsung masuk pre-order.
            </h2>
          </div>
          <label className="flex h-12 w-full items-center gap-3 rounded-full bg-white px-5 text-sm text-zinc-900 shadow-xl md:max-w-sm">
            <IconSearch size={18} aria-hidden />
            <span className="sr-only">Cari menu</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari ramen, topping, side dish"
              className="w-full bg-transparent outline-none placeholder:text-zinc-500"
            />
          </label>
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full border px-5 py-2 text-sm font-bold transition ${
                category === item
                  ? "border-white bg-white text-zinc-950"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-lg bg-zinc-950 text-white shadow-2xl shadow-red-950/30"
            >
              <div className="relative aspect-[4/3] bg-zinc-800">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-black text-zinc-950">
                  {item.category}
                </div>
                {!item.available && (
                  <div className="absolute inset-0 grid place-items-center bg-black/65 text-sm font-black uppercase tracking-[0.18em]">
                    Habis
                  </div>
                )}
              </div>
              <div className="space-y-4 p-4">
                <div>
                  <h3 className="text-lg font-black">{item.name}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-300">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-black text-white">
                      {formatCurrency(item.price)}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-200">
                      <IconFlame size={14} aria-hidden />
                      Level {item.spicyLevel}/5
                    </p>
                  </div>
                  <button
                    disabled={!item.available}
                    onClick={() =>
                      addItem({
                        menuId: item.id,
                        quantity: 1,
                        spicyLevel: item.spicyLevel >= 4 ? "hot" : "medium",
                        toppings: ["Ajitama"],
                      })
                    }
                    className="grid size-11 place-items-center rounded-full bg-red-600 text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
                    aria-label={`Tambah ${item.name} ke pre-order`}
                  >
                    <IconShoppingBag size={19} aria-hidden />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
