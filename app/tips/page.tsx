import type { Metadata } from "next";

export const metadata: Metadata = { title: "Kitchen Tips" };

const tips = [
  {
    title: "Soak the rice first",
    text: "Soak basmati rice for about 30 minutes before boiling. The grains cook evenly and break less.",
  },
  {
    title: "Give the onions time",
    text: "Fry onions on medium heat until they are evenly golden. Dark brown onions make the whole dish bitter.",
  },
  {
    title: "Watch the oil",
    text: "In a karahi or salan, the masala is ready when the oil separates and shows at the edges of the pan.",
  },
  {
    title: "Add the tarka last",
    text: "Pour hot tarka over the daal just before serving, so the garlic and cumin keep their smell.",
  },
  {
    title: "Rest the dough",
    text: "Leave paratha dough covered for 15 minutes after kneading. It becomes softer and easier to roll.",
  },
  {
    title: "Store leftovers quickly",
    text: "Put cooked food in the fridge within two hours, and heat it until it is steaming before eating.",
  },
];

const measurements = [
  ["1 teaspoon (tsp)", "5 ml"],
  ["1 tablespoon (tbsp)", "15 ml, or 3 teaspoons"],
  ["1/4 cup", "60 ml, or 4 tablespoons"],
  ["1/2 cup", "120 ml, or 8 tablespoons"],
  ["1 cup", "240 ml, or 16 tablespoons"],
];

export default function TipsPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Kitchen tips</h1>
      <p className="mt-2 text-stone-600">
        Small things that make a big difference in everyday Pakistani cooking.
      </p>

      <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {tips.map((tip) => (
          <section key={tip.title} className="border-t border-stone-300 pt-4">
            <h2 className="text-lg font-semibold">{tip.title}</h2>
            <p className="mt-1 text-stone-700">{tip.text}</p>
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-lg border border-stone-200 bg-white p-6">
        <h2 className="text-xl font-semibold">Measurements</h2>
        <p className="mt-1 text-stone-600">
          Approximate amounts for the spoons and cups used in our recipes.
        </p>
        <table className="mt-4 w-full text-left">
          <thead>
            <tr className="border-b border-stone-300">
              <th className="py-2 pr-4 font-semibold">Measure</th>
              <th className="py-2 font-semibold">Equal to</th>
            </tr>
          </thead>
          <tbody>
            {measurements.map(([measure, amount]) => (
              <tr key={measure} className="border-b border-stone-100">
                <td className="py-2 pr-4">{measure}</td>
                <td className="py-2 text-stone-700">{amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
