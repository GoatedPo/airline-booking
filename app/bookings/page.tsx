"use client";

import { useEffect, useState } from "react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
  const [searched, setSearched] = useState(false);

  async function loadBookings() {
    const res = await fetch("/api/bookings");
    const data = await res.json();
    setBookings(data);
  }

  useEffect(() => {
    loadBookings();
  }, []);

  const filteredBookings = bookings.filter((booking) => {
    const search = searchText.toLowerCase();

    return (
      booking.passengerName?.toLowerCase().includes(search) ||
      booking.bookingReference?.toLowerCase().includes(search)
    );
  });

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

      <div className="mb-8 max-w-2xl rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-6">
        <label className="block mb-2 font-bold text-cyan-300">
          Find your booking
        </label>

        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full rounded-lg border border-cyan-400/30 bg-slate-900 p-3 text-white mb-4"
          placeholder="Enter passenger name or booking reference"
        />

        <button
          onClick={() => setSearched(true)}
          className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-black shadow-[0_0_20px_#22d3ee] hover:scale-105 transition"
        >
          Search Booking
        </button>
      </div>

      {!searched ? (
        <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-6">
          <p>Please enter your passenger name or booking reference to view your booking.</p>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-6">
          <p>No matching bookings found.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBookings.map((booking) => (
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