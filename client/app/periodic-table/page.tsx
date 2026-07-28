const elements = [
  {
    number: 1,
    symbol: "H",
    name: "Hydrogen",
    mass: "1.008",
    type: "Non-metal",
  },
  {
    number: 2,
    symbol: "He",
    name: "Helium",
    mass: "4.0026",
    type: "Noble Gas",
  },
  {
    number: 3,
    symbol: "Li",
    name: "Lithium",
    mass: "6.94",
    type: "Alkali Metal",
  },
  {
    number: 6,
    symbol: "C",
    name: "Carbon",
    mass: "12.011",
    type: "Non-metal",
  },
  {
    number: 7,
    symbol: "N",
    name: "Nitrogen",
    mass: "14.007",
    type: "Non-metal",
  },
  {
    number: 8,
    symbol: "O",
    name: "Oxygen",
    mass: "15.999",
    type: "Non-metal",
  },
  {
    number: 11,
    symbol: "Na",
    name: "Sodium",
    mass: "22.990",
    type: "Alkali Metal",
  },
  {
    number: 17,
    symbol: "Cl",
    name: "Chlorine",
    mass: "35.45",
    type: "Halogen",
  },
  {
    number: 26,
    symbol: "Fe",
    name: "Iron",
    mass: "55.845",
    type: "Transition Metal",
  },
  {
    number: 79,
    symbol: "Au",
    name: "Gold",
    mass: "196.967",
    type: "Transition Metal",
  },
];


export default function PeriodicTable() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-5xl font-bold text-center text-cyan-400">
        ⚛️ Periodic Table
      </h1>

      <p className="text-center text-gray-300 mt-4">
        Explore chemical elements and their properties
      </p>


      <div className="grid md:grid-cols-4 gap-6 mt-12">

        {elements.map((element) => (
          <div
            key={element.number}
            className="bg-slate-900 border border-slate-700 rounded-2xl p-6 hover:border-cyan-400 transition"
          >

            <div className="flex justify-between">
              <span className="text-gray-400">
                #{element.number}
              </span>

              <span className="text-3xl font-bold text-cyan-400">
                {element.symbol}
              </span>
            </div>


            <h2 className="text-2xl font-bold mt-4">
              {element.name}
            </h2>

            <p className="mt-2 text-gray-300">
              Atomic Mass: {element.mass}
            </p>

            <p className="text-cyan-300 mt-2">
              {element.type}
            </p>

          </div>
        ))}

      </div>

    </main>
  );
}