"use client";

import { useEffect, useState } from "react";

export default function SearchPage() {
  const [allFlights, setAllFlights] = useState<any[]>([]);
  const [flights, setFlights] = useState<any[]>([]);
  const [passengerName, setPassengerName] = useState("");
  const [from, setFrom] = useState("NZNE");
  const [to, setTo] = useState("YSSY");

  useEffect(() => {
    fetch("/api/test/schedules")
      .then((res) => res.json())
      .then((data) => {
        setAllFlights(data);
        setFlights(data);
      });
  }, []);

  function searchFlights() {
    const results = allFlights.filter((flight) => {
      return flight.origin === from && flight.destination === to;
    });

    setFlights(results);
  }

  async function bookFlight(flight: any) {
    if (!passengerName) {
      alert("Please enter passenger name first");
      return;
    }

    if (flight.seats <= 0) {
      alert("This flight is full");
      return;
    }

    const booking = {
      passengerName,
      flightNumber: flight.flightNumber,
      aircraft: flight.aircraft,
      origin: flight.origin,
      destination: flight.destination,
      departureDate: flight.departureDate,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      timezone: flight.timezone,
      price: flight.price,
      bookingReference: "DF-" + Math.floor(Math.random() * 1000000),
      createdAt: new Date(),
    };

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("invoice", JSON.stringify(booking));
      window.location.href = "/invoice";
    } else {
      alert(data.message || "Booking failed");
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
        Flight Search Terminal
      </h1>

      <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-8 max-w-2xl">
        <label className="block mb-2 font-bold text-cyan-300">
          Passenger Name
        </label>

        <input
          type="text"
          value={passengerName}
          onChange={(e) => setPassengerName(e.target.value)}
          className="w-full rounded-lg border border-cyan-400/30 bg-slate-900 p-3 text-white mb-4"
          placeholder="Enter your name"
        />

        <label className="block mb-2 font-bold text-cyan-300">From</label>

        <select
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="w-full rounded-lg border border-cyan-400/30 bg-slate-900 p-3 text-white mb-4"
        >
          <option value="NZNE">Dairy Flat - NZNE</option>
          <option value="YSSY">Sydney - YSSY</option>
          <option value="NZRO">Rotorua - NZRO</option>
          <option value="NZGB">Claris - NZGB</option>
          <option value="NZCI">Tuuta - NZCI</option>
          <option value="NZTL">Lake Tekapo - NZTL</option>
        </select>

        <label className="block mb-2 font-bold text-cyan-300">To</label>

        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="w-full rounded-lg border border-cyan-400/30 bg-slate-900 p-3 text-white mb-6"
        >
          <option value="YSSY">Sydney - YSSY</option>
          <option value="NZNE">Dairy Flat - NZNE</option>
          <option value="NZRO">Rotorua - NZRO</option>
          <option value="NZGB">Claris - NZGB</option>
          <option value="NZCI">Tuuta - NZCI</option>
          <option value="NZTL">Lake Tekapo - NZTL</option>
        </select>

        <button
          onClick={searchFlights}
          className="rounded-xl bg-cyan-400 px-8 py-3 font-bold text-black shadow-[0_0_30px_#22d3ee] hover:scale-105 transition"
        >
          Search Flights
        </button>
      </div>

      <div className="mt-10">
        <h2 className="text-3xl font-bold text-cyan-300 mb-6">
          Available Flights
        </h2>

        {flights.length === 0 ? (
          <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-6">
            No matching flights found.
          </div>
        ) : (
          <div className="space-y-5">
            {flights.map((flight) => (
              <div
                key={flight._id}
                className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-6 shadow-[0_0_25px_rgba(34,211,238,0.25)]"
              >
                <h3 className="text-2xl font-bold text-cyan-300 mb-2">
                  {flight.flightNumber}
                </h3>

                <p className="mb-2">Aircraft: {flight.aircraft}</p>

                <p className="mb-2">
                  Route: {flight.origin} → {flight.destination}
                </p>

                <p className="mb-2">
                  Departure: {flight.departureDate} at {flight.departureTime}
                </p>

                <p className="mb-2">Arrival: {flight.arrivalTime}</p>

                <p className="mb-2">Timezone: {flight.timezone}</p>

                <p className="mb-2">Price: ${flight.price}</p>

                <p className="mb-4">Seats Available: {flight.seats}</p>

                <button
                  onClick={() => bookFlight(flight)}
                  disabled={flight.seats <= 0}
                  className={`rounded-lg px-5 py-2 font-bold ${
                    flight.seats <= 0
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-500"
                  }`}
                >
                  {flight.seats <= 0 ? "Flight Full" : "Book This Flight"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}