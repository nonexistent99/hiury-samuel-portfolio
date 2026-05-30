import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    configured: Boolean(process.env.CAL_API_KEY),
    bookingUrlConfigured: Boolean(process.env.NEXT_PUBLIC_CAL_BOOKING_URL),
  });
}
