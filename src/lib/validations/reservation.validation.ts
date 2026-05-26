import { z } from "zod";

const phonePattern = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;

function isTodayOrFuture(value: string) {
  const selected = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return selected >= today;
}

function isWithinOpeningHours(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  const totalMinutes = hour * 60 + minute;

  return totalMinutes >= 11 * 60 && totalMinutes <= 21 * 60 + 30;
}

export const preorderItemSchema = z.object({
  menuId: z.string().min(1, "Menu wajib dipilih"),
  quantity: z.number().int().min(1),
  spicyLevel: z.enum(["none", "mild", "medium", "hot", "extra"]),
  toppings: z.array(z.string()),
  note: z.string().max(80, "Catatan menu maksimal 80 karakter").optional(),
});

export const reservationSchema = z.object({
  customerName: z.string().min(3, "Nama minimal 3 karakter"),
  phone: z
    .string()
    .regex(phonePattern, "Nomor HP harus format Indonesia, contoh 08123456789"),
  date: z
    .string()
    .min(1, "Tanggal wajib dipilih")
    .refine(isTodayOrFuture, "Tanggal tidak boleh lewat"),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Jam tidak valid")
    .refine(isWithinOpeningHours, "Jam operasional 11:00 sampai 21:30"),
  guests: z
    .number()
    .int("Jumlah orang harus angka bulat")
    .min(1, "Minimal 1 orang")
    .max(12, "Reservasi online maksimal 12 orang"),
  tablePreference: z.string().optional(),
  paymentMethod: z.enum(["QRIS", "EWALLET", "BANK_TRANSFER", "CASH"]),
  notes: z.string().max(160, "Catatan maksimal 160 karakter").optional(),
  preorderItems: z.array(preorderItemSchema),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
