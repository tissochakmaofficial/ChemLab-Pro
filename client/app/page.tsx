export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-cyan-400">
          ChemLab Pro
        </h1>

        <div className="space-x-6">
          <button className="hover:text-cyan-400">Home</button>
          <button className="hover:text-cyan-400">Experiments</button>
          <button className="hover:text-cyan-400">Periodic Table</button>
          <button className="hover:text-cyan-400">Login</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center h-[80vh] px-6">

        <h2 className="text-6xl font-extrabold mb-6">
          Welcome to
          <span className="text-cyan-400"> ChemLab Pro</span>
        </h2>

        <p className="text-xl text-gray-300 max-w-2xl">
          A Professional Virtual Chemistry Laboratory for students,
          teachers and researchers.
        </p>

        <div className="mt-10 flex gap-6">
          <button className="bg-cyan-500 px-6 py-3 rounded-xl text-lg font-semibold hover:bg-cyan-600 transition">
            Launch Lab
          </button>

          <button className="border border-cyan-500 px-6 py-3 rounded-xl text-lg hover:bg-cyan-500 transition">
            Periodic Table
          </button>
        </div>
      </section>
    </main>
  );
}