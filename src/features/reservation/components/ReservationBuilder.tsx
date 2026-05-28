"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Badge,
  Button,
  Checkbox,
  NumberInput,
  Select,
  TextInput,
  Textarea,
} from "@mantine/core";
import { Controller, useForm } from "react-hook-form";
import {
  IconCalendar,
  IconCircleCheck,
  IconCreditCard,
  IconQrcode,
} from "@tabler/icons-react";

import { menuItems, toppings } from "@/lib/content";
import { formatCurrency } from "@/lib/format";
import {
  reservationSchema,
  type ReservationInput,
} from "@/lib/validations/reservation.validation";
import {
  createReservation,
  type ReservationResponse,
} from "@/services/reservation.service";
import { useReservationStore } from "@/store/reservation.store";

const paymentOptions = [
  { value: "QRIS", label: "QRIS" },
  { value: "EWALLET", label: "E-wallet" },
  { value: "BANK_TRANSFER", label: "M-banking" },
  { value: "CASH", label: "Cash di tempat" },
];

const tableOptions = [
  { value: "auto", label: "Pilih otomatis" },
  { value: "A1", label: "A1 - 2 orang" },
  { value: "B2", label: "B2 - 4 orang" },
  { value: "C2", label: "C2 - 8 orang" },
];

type SpicyLevel = ReservationInput["preorderItems"][number]["spicyLevel"];

const selectComboboxProps = {
  withinPortal: true,
  zIndex: 5000,
  position: "bottom-start" as const,
};

const selectStyles = {
  dropdown: {
    backgroundColor: "#ffffff",
    borderColor: "#e4e4e7",
    color: "#18181b",
    zIndex: 5000,
  },
  option: {
    color: "#18181b",
  },
};

function toPositiveInt(value: string | number, fallback = 1) {
  const parsed = Number(value);

  return Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : fallback;
}

export function ReservationBuilder() {
  const [confirmation, setConfirmation] = useState<ReservationResponse | null>(
    null,
  );
  const [selectedMenuId, setSelectedMenuId] = useState(menuItems[0]?.id ?? "");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    "Ajitama",
  ]);
  const [quantity, setQuantity] = useState(1);
  const [spicyLevel, setSpicyLevel] = useState<SpicyLevel>("medium");
  const cart = useReservationStore((state) => state.cart);
  const addItem = useReservationStore((state) => state.addItem);
  const increment = useReservationStore((state) => state.increment);
  const decrement = useReservationStore((state) => state.decrement);
  const clear = useReservationStore((state) => state.clear);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      customerName: "",
      phone: "",
      date: new Date().toISOString().slice(0, 10),
      time: "18:30",
      guests: 2,
      tablePreference: "auto",
      paymentMethod: "QRIS",
      notes: "",
      preorderItems: [],
    },
  });

  const cartSummary = useMemo(() => {
    return cart.map((item) => {
      const menu = menuItems.find((menuItem) => menuItem.id === item.menuId);

      return {
        ...item,
        menu,
        subtotal: (menu?.price ?? 0) * item.quantity,
      };
    });
  }, [cart]);

  const subtotal = cartSummary.reduce((total, item) => total + item.subtotal, 0);
  const tax = Math.round(subtotal * 0.1);
  const service = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + tax + service;

  const handleAddPreorder = () => {
    if (!selectedMenuId) {
      return;
    }

    addItem({
      menuId: selectedMenuId,
      quantity: toPositiveInt(quantity),
      spicyLevel,
      toppings: selectedToppings,
    });
  };

  const onSubmit = async (values: ReservationInput) => {
    const payload: ReservationInput = {
      ...values,
      preorderItems: cart,
    };

    const response = await createReservation(payload);
    setConfirmation(response);
    clear();
    reset({
      ...values,
      preorderItems: [],
      notes: "",
    });
  };

  return (
    <section id="reservation" className="bg-white py-16 text-zinc-950 lg:py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-6">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-red-600">
            Reservation system
          </p>
          <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
            Booking meja dan pre-order dalam satu alur.
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-600">
            Sesuai dokumen fitur, customer bisa pilih waktu datang, jumlah
            orang, preferensi meja, menu, topping, metode pembayaran, lalu
            menerima kode reservasi dan payload QR.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["Anti double booking", "Validasi meja dan jam operasional"],
              ["QR check-in", "Staff scan atau input kode manual"],
              ["Realtime status", "Confirmed, cooking, served, completed"],
            ].map(([title, body]) => (
              <div key={title} className="rounded-lg border border-zinc-200 p-4">
                <p className="font-black">{title}</p>
                <p className="mt-1 text-sm leading-6 text-zinc-600">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-20 rounded-lg border border-zinc-200 bg-zinc-50 p-4 shadow-2xl shadow-zinc-200/70 md:p-6">
          <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-4 md:grid-cols-2">
                <Controller
                  control={control}
                  name="customerName"
                  render={({ field, fieldState }) => (
                    <TextInput
                      label="Nama"
                      placeholder="Nama customer"
                      error={fieldState.error?.message}
                      {...field}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="phone"
                  render={({ field, fieldState }) => (
                    <TextInput
                      label="Nomor HP"
                      placeholder="08123456789"
                      error={fieldState.error?.message}
                      {...field}
                    />
                  )}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Controller
                  control={control}
                  name="date"
                  render={({ field, fieldState }) => (
                    <TextInput
                      label="Tanggal"
                      type="date"
                      leftSection={<IconCalendar size={16} />}
                      error={fieldState.error?.message}
                      {...field}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="time"
                  render={({ field, fieldState }) => (
                    <TextInput
                      label="Jam"
                      type="time"
                      error={fieldState.error?.message}
                      {...field}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="guests"
                  render={({ field, fieldState }) => (
                    <NumberInput
                      label="Jumlah orang"
                      min={1}
                      max={12}
                      value={field.value}
                      onChange={(value) => field.onChange(toPositiveInt(value))}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Controller
                  control={control}
                  name="tablePreference"
                  render={({ field, fieldState }) => (
                    <Select
                      label="Preferensi meja"
                      data={tableOptions}
                      allowDeselect={false}
                      comboboxProps={selectComboboxProps}
                      styles={selectStyles}
                      value={field.value}
                      onChange={(value) => field.onChange(value ?? "auto")}
                      error={fieldState.error?.message}
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="paymentMethod"
                  render={({ field, fieldState }) => (
                    <Select
                      label="Metode pembayaran"
                      data={paymentOptions}
                      allowDeselect={false}
                      comboboxProps={selectComboboxProps}
                      styles={selectStyles}
                      leftSection={<IconCreditCard size={16} />}
                      value={field.value}
                      onChange={(value) => field.onChange(value ?? "QRIS")}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              </div>

              <div className="rounded-lg bg-white p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-black">Tambah pre-order</p>
                    <p className="text-sm text-zinc-500">
                      Menu akan tampil di ringkasan checkout.
                    </p>
                  </div>
                  <Badge color="red" variant="light">
                    {cart.length} item
                  </Badge>
                </div>
                <div className="grid gap-4 md:grid-cols-[1fr_96px]">
                  <Select
                    label="Menu"
                    data={menuItems
                      .filter((item) => item.available)
                      .map((item) => ({ value: item.id, label: item.name }))}
                    allowDeselect={false}
                    comboboxProps={selectComboboxProps}
                    styles={selectStyles}
                    value={selectedMenuId}
                    onChange={(value) => setSelectedMenuId(value ?? "")}
                  />
                  <NumberInput
                    label="Qty"
                    min={1}
                    max={8}
                    value={quantity}
                    onChange={(value) => setQuantity(toPositiveInt(value))}
                  />
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-[160px_1fr]">
                  <Select
                    label="Level pedas"
                    data={[
                      { value: "none", label: "No spicy" },
                      { value: "mild", label: "Mild" },
                      { value: "medium", label: "Medium" },
                      { value: "hot", label: "Hot" },
                      { value: "extra", label: "Extra" },
                    ]}
                    allowDeselect={false}
                    comboboxProps={selectComboboxProps}
                    styles={selectStyles}
                    value={spicyLevel}
                    onChange={(value) =>
                      setSpicyLevel((value as SpicyLevel | null) ?? "medium")
                    }
                  />
                  <div>
                    <p className="text-sm font-medium">Topping</p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                      {toppings.map((topping) => {
                        const checked = selectedToppings.includes(topping);

                        return (
                          <Checkbox
                            key={topping}
                            className="min-w-[120px]"
                            checked={checked}
                            label={topping}
                            onChange={(event) => {
                              const isChecked = event.currentTarget.checked;

                              setSelectedToppings((current) =>
                                isChecked
                                  ? [...current, topping]
                                  : current.filter((item) => item !== topping),
                              );
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
                <Button
                  className="mt-4"
                  color="red"
                  variant="filled"
                  onClick={handleAddPreorder}
                  type="button"
                  disabled={!selectedMenuId}
                  fullWidth
                >
                  Masukkan ke pre-order
                </Button>
              </div>

              <Controller
                control={control}
                name="notes"
                render={({ field, fieldState }) => (
                  <Textarea
                    label="Catatan reservasi"
                    placeholder="Contoh: kursi bayi, alergi, atau dekat jendela"
                    minRows={3}
                    error={fieldState.error?.message}
                    {...field}
                  />
                )}
              />

              <Button
                color="red"
                size="md"
                type="submit"
                loading={isSubmitting}
                leftSection={<IconQrcode size={18} />}
                fullWidth
              >
                Checkout dan generate QR
              </Button>
            </form>

            <aside className="rounded-lg bg-zinc-950 p-5 text-white">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-red-300">
                Checkout summary
              </p>
              <div className="mt-5 space-y-3">
                {cartSummary.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-white/20 p-4 text-sm leading-6 text-zinc-400">
                    Belum ada pre-order. Customer tetap bisa reservasi meja
                    tanpa memesan makanan lebih dulu.
                  </div>
                ) : (
                  cartSummary.map((item) => (
                    <div
                      key={`${item.menuId}-${item.spicyLevel}-${item.toppings.join("-")}`}
                      className="rounded-lg bg-white/8 p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-black">
                            {item.menu?.name ?? "Menu"}
                          </p>
                          <p className="mt-1 text-xs text-zinc-400">
                            {item.spicyLevel} |{" "}
                            {item.toppings.join(", ") || "No topping"}
                          </p>
                        </div>
                        <p className="font-black">
                          {formatCurrency(item.subtotal)}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => decrement(item.menuId)}
                          className="grid size-8 place-items-center rounded-full bg-white/10 text-lg"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-black">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increment(item.menuId)}
                          className="grid size-8 place-items-center rounded-full bg-white/10 text-lg"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Pajak 10%</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Service 5%</span>
                  <span>{formatCurrency(service)}</span>
                </div>
                <div className="flex justify-between pt-3 text-lg font-black">
                  <span>Total</span>
                  <span>{formatCurrency(grandTotal)}</span>
                </div>
              </div>

              {confirmation && (
                <div className="mt-6 rounded-lg border border-red-400/40 bg-red-500/15 p-4">
                  <p className="flex items-center gap-2 font-black text-red-100">
                    <IconCircleCheck size={18} />
                    Reservasi dibuat
                  </p>
                  <p className="mt-2 text-sm leading-6 text-red-50">
                    Kode {confirmation.reservationCode} dengan status{" "}
                    {confirmation.status}. QR payload: {confirmation.qrPayload}.
                  </p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
