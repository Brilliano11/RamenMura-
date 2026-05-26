import { api } from "./api";

import type { ReservationInput } from "@/lib/validations/reservation.validation";

export type ReservationResponse = {
  reservationCode: string;
  qrPayload: string;
  status: string;
  estimatedReadyAt: string;
};

export async function createReservation(payload: ReservationInput) {
  const response = await api.post<{ data: ReservationResponse }>(
    "/reservations",
    payload,
  );

  return response.data.data;
}
