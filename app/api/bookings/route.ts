import client from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export async function GET() {
  try {
    await client.connect();

    const db = client.db("airline-booking");

    const bookings = await db
      .collection("bookings")
      .find({})
      .toArray();

    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({
      success: false,
      error,
    });
  }
}

export async function POST(req: Request) {
  try {
    const booking = await req.json();

    await client.connect();

    const db = client.db("airline-booking");

    const flight = await db.collection("flights").findOne({
      flightNumber: booking.flightNumber,
    });

    if (!flight) {
      return NextResponse.json({
        success: false,
        message: "Flight not found",
      });
    }

    if (flight.seats <= 0) {
      return NextResponse.json({
        success: false,
        message: "Flight Full",
      });
    }

    await db.collection("bookings").insertOne(booking);

    await db.collection("flights").updateOne(
      {
        flightNumber: booking.flightNumber,
      },
      {
        $inc: {
          seats: -1,
        },
      }
    );

    return NextResponse.json({
      success: true,
      message: "Booking Saved",
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error,
    });
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    await client.connect();

    const db = client.db("airline-booking");

    await db.collection("bookings").deleteOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({
      success: true,
      message: "Booking Cancelled",
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error,
    });
  }
}