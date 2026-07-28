export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-cyan-400">
          🧪 ChemLab Pro
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a className="hover:text-cyan-400">Home</a>
          <a className="hover:text-cyan-400">Lab</a>
          <a className="hover:text-cyan-400">Elements</a>
          <a className="hover:text-cyan-400">Molecules</a>
        </div>

        <button className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600">
          Login
        </button>
      </nav>


      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <h2 className="text-5xl md:text-7xl font-extrabold">
          Explore Chemistry
          <br />
          <span className="text-cyan-400">
            Without Limits
          </span>
        </h2>

        <p className="mt-8 max-w-2xl text-xl text-gray-300">
          A next-generation virtual chemistry laboratory where students,
          teachers and researchers can perform experiments digitally.
        </p>


        <div className="mt-10 flex gap-5 flex-wrap justify-center">

          <button className="bg-cyan-500 px-8 py-4 rounded-xl text-lg font-bold hover:bg-cyan-600">
            🔬 Launch Virtual Lab
          </button>

          <button className="border border-cyan-400 px-8 py-4 rounded-xl text-lg hover:bg-cyan-400 hover:text-black">
            ⚛️ Explore Elements
          </button>

        </div>

      </section>


      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 px-8 pb-20">

        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <h3 className="text-2xl font-bold text-cyan-400">
            ⚛️ Periodic Table
          </h3>
          <p className="mt-4 text-gray-300">
            Explore all 118 elements with properties and information.
          </p>
        </div>


        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <h3 className="text-2xl font-bold text-cyan-400">
            🧪 Virtual Experiments
          </h3>
          <p className="mt-4 text-gray-300">
            Perform chemistry experiments in a safe digital laboratory.
          </p>
        </div>


        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <h3 className="text-2xl font-bold text-cyan-400">
            🧬 Molecule Viewer
          </h3>
          <p className="mt-4 text-gray-300">
            Visualize molecular structures in interactive 3D.
          </p>
        </div>

      </section>

    </main>
  );
}