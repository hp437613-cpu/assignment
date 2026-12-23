
export default function Hero() {
  return (
    <section
      className="relative flex min-h-[600px] items-center bg-cover bg-center px-6 py-16"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800')",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">

        <div className="max-w-xl text-white">

          <p className="mb-3 text-sm font-semibold text-pink-400">
            TRUSTED BY 10,000+ PROPERTY BUYERS
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            India&apos;s #1
            <br />
            Real Estate Partner
          </h1>

          <p className="mt-5 text-sm leading-7 text-gray-200">
            We don&apos;t just help you find a property.
            We help you discover a place where your
            dreams begin.
          </p>

        </div>

        <div className="mt-12 max-w-4xl rounded-lg bg-white p-5 shadow-xl">

          <div className="mb-5 flex gap-6 border-b pb-3">
            <button className="border-b-2 border-pink-600 pb-2 text-pink-600">
              Buy
            </button>
            <button className="text-gray-500">Rent</button>
            <button className="text-gray-500">Sell</button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">

            <select className="rounded border p-3 text-gray-700">
              <option>Residential</option>
              <option>Commercial</option>
            </select>

            <input
              placeholder="Enter location"
              className="rounded border p-3 text-gray-700"
            />

            <button className="rounded bg-pink-600 p-3 text-white">
              Browse Properties
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
