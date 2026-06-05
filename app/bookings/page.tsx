"use client";

import { useEffect, useState } from "react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  async function loadBookings() {
    const res = await fetch("/api/bookings");
    const data = await res.json();
    setBookings(data);
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function cancelBooking(id: string) {
    const confirmDelete = confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmDelete) return;

    const res = await fetch("/api/bookings", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Booking Cancelled");
      loadBookings();
    }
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
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-6">
          <p>No bookings found.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-6 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
            >
              <h2 className="text-2xl font-bold text-cyan-300 mb-3">
                {booking.flightNumber}
              </h2>

              <p className="mb-2">
                {booking.origin} → {booking.destination}
              </p>

              <p className="mb-2">
                Passenger: {booking.passengerName}
              </p>

              <p className="mb-2">
                Price: ${booking.price}
              </p>

              <p className="font-bold text-green-400 mb-4">
                Reference: {booking.bookingReference}
              </p>

              <button
                onClick={() => cancelBooking(booking._id)}
                className="bg-red-600 px-5 py-2 rounded-lg font-bold hover:bg-red-500"
              >
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}