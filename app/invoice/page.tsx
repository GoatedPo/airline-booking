"use client";

import { useEffect, useState } from "react";

export default function InvoicePage() {
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("invoice");

    if (data) {
      setBooking(JSON.parse(data));
    }
  }, []);

  if (!booking) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-10">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <a
        href="/"
        className="inline-block mb-6 rounded-xl bg-cyan-400 px-5 py-3 font-bold text-black shadow-[0_0_20px_#22d3ee] hover:scale-105 transition"
      >
        ← Home
      </a>

      <h1 className="text-5xl font-bold text-cyan-300 mb-8">
        Booking Invoice
      </h1>

      <div className="max-w-2xl rounded-2xl border border-cyan-400 bg-cyan-500/10 p-8">
        <p className="mb-3">
          <strong>Passenger:</strong> {booking.passengerName}
        </p>

        <p className="mb-3">
          <strong>Booking Reference:</strong> {booking.bookingReference}
        </p>

        <p className="mb-3">
          <strong>Flight Number:</strong> {booking.flightNumber}
        </p>

        <p className="mb-3">
          <strong>Route:</strong> {booking.origin} → {booking.destination}
        </p>

        <p className="mb-3">
          <strong>Price:</strong> ${booking.price}
        </p>

        <p className="mb-6">
          <strong>Date Created:</strong>{" "}
          {new Date(booking.createdAt).toLocaleString()}
        </p>

        <div className="flex gap-4">
          <a
            href="/bookings"
            className="rounded-lg bg-cyan-400 px-6 py-3 font-bold text-black hover:scale-105 transition"
          >
            View My Bookings
          </a>

          <a
            href="/search"
            className="rounded-lg bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-500 transition"
          >
            Search Flights
          </a>
        </div>
      </div>
    </main>
  );
}