import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0e7490,transparent_35%),linear-gradient(to_bottom,#020617,#020617,#000)]" />

      <div className="absolute inset-0 opacity-30 bg-[linear-gradient(#22d3ee_1px,transparent_1px),linear-gradient(90deg,#22d3ee_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="absolute left-20 top-24 h-72 w-72 rounded-full border border-cyan-400/40 animate-pulse" />
      <div className="absolute right-24 bottom-20 h-96 w-96 rounded-full border border-blue-400/30" />

      <div className="absolute right-20 top-20 text-cyan-300 text-sm tracking-widest">
        SYSTEM ONLINE // FLIGHT DATA ACTIVE
      </div>

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="mb-4 text-6xl animate-pulse">✈️</div>

        <p className="mb-4 text-cyan-300 tracking-[0.4em] uppercase">
          Aeronautics Research Network
        </p>

        <h1 className="mb-6 text-5xl md:text-7xl font-extrabold text-white drop-shadow-[0_0_35px_#22d3ee]">
          Dairy Flat Airlines
        </h1>

        <p className="mb-10 max-w-2xl text-xl text-slate-300">
          A data-driven flight booking platform powered by real-time scheduling,
          route analysis, and MongoDB cloud infrastructure.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <Link
            href="/search"
            className="rounded-xl bg-cyan-400 px-8 py-4 font-bold text-black shadow-[0_0_40px_#22d3ee] hover:scale-105 hover:bg-cyan-300 transition"
          >
            Search Flight Data
          </Link>

          <Link
            href="/bookings"
            className="rounded-xl border border-cyan-400 px-8 py-4 font-bold text-cyan-300 hover:bg-cyan-400 hover:text-black hover:scale-105 transition"
          >
            View Booking Records
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card title="Aircraft Capacity" value="4-6 Seats" />
          <Card title="Database Status" value="MongoDB Atlas" />
          <Card title="System Mode" value="Live Booking" />
        </div>
      </section>
    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-cyan-400/40 bg-cyan-500/10 p-6 backdrop-blur shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] transition">
      <p className="text-sm uppercase tracking-widest text-cyan-300">{title}</p>
      <h2 className="mt-2 text-2xl font-bold">{value}</h2>
    </div>
  );
}