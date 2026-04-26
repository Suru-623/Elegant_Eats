import { NextResponse } from "next/server";

const reservations: Array<Record<string, string | number | null>> = [];

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data || typeof data !== "object") {
      return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
    }

    const newReservation = {
      id: Date.now(),
      name: data.name || null,
      email: data.email || null,
      phone: data.phone || null,
      date: data.date || null,
      time: data.time || null,
      guests: data.guests || null,
      message: data.message || null,
      status: "received",
    };

    reservations.push(newReservation);

    return NextResponse.json({ success: true, reservation: newReservation }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown server error.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ reservations });
}
