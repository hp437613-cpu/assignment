
const cities = [
  {
    name: "Gurgaon",
    price: "₹16,500",
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600",
  },
  {
    name: "Noida",
    price: "₹6,250",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600",
  },
  {
    name: "Pune",
    price: "₹9,200",
    image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=600",
  },
  {
    name: "Mumbai",
    price: "₹27,000",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600",
  },
  {
    name: "Bangalore",
    price: "₹11,000",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600",
  },
];

export default function ExploreMarket() {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row">
          <div>
            <p className="text-sm font-semibold text-pink-600">
              Explore Market
            </p>

            <h2 className="mt-2 text-xl font-bold text-gray-900">
              Fastest Growing Real Estate Markets in India
            </h2>
          </div>

          <p className="max-w-sm text-sm text-gray-400">
            Explore high potential cities driving India&apos;s real estate
            growth and investment returns.
          </p>
        </div>

        {/* City Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cities.map((city) => (
            <div
              key={city.name}
              className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-md"
            >
              <img
                src={city.image}
                alt={city.name}
                className="h-28 w-full object-cover"
              />

              <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-900">
                  {city.name}
                </h3>

                <p className="mt-2 text-xs text-gray-400">
                  Avg Price:{" "}
                  <span className="text-gray-600">
                    {city.price}/ sq. ft.
                  </span>
                </p>

                <button className="mt-3 flex w-full items-center justify-between border border-gray-200 px-2 py-2 text-xs text-gray-500 hover:border-pink-600 hover:text-pink-600">
                  Explore {city.name}
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
