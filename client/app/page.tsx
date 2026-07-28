export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-cyan-400">
          🧪 ChemLab Pro
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Professional Virtual Chemistry Laboratory
        </p>

        <button className="mt-8 rounded-xl bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-600">
          Launch Laboratory
        </button>
      </div>
    </main>
  );
}