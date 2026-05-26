import { NextResponse } from "next/server";

import { reservationSchema } from "@/lib/validations/reservation.validation";

export async function GET() {
  return NextResponse.json({
    data: [
      {
        reservationCode: "RM-2401",
        customerName: "Nadia",
        status: "CONFIRMED",
        tableCode: "A2",
      },
      {
        reservationCode: "RM-2402",
        customerName: "Bimo",
        status: "COOKING",
        tableCode: "B1",
      },
    ],
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Validation error",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const reservationCode = `RM-${Math.floor(1000 + Math.random() * 9000)}`;
  const estimatedReadyAt = `${parsed.data.date} ${parsed.data.time}`;

  return NextResponse.json(
    {
      data: {
        reservationCode,
        qrPayload: `RAMENMURA:${reservationCode}`,
        status: "PENDING_CONFIRMATION",
        estimatedReadyAt,
      },
    },
    { status: 201 },
  );
}
