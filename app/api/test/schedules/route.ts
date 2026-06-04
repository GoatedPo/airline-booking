import client from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await client.connect();

    const db = client.db("airline-booking");

    const flights = await db
      .collection("flights")
      .find({})
      .toArray();

    return NextResponse.json(flights);
  } catch (error) {
    return NextResponse.json({
      success: false,
      error,
    });
  }
}