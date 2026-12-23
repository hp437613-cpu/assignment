
export default function AwardRecognition() {
  return (
    <section className="bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <p className="text-xs font-semibold uppercase text-pink-600">
          AWARD & RECOGNITION
        </p>

        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          A Decade of Trust. A Legacy of Excellence.
        </h2>

        <p className="mt-2 max-w-xl text-sm text-gray-500">
          Our achievements are a reflection of the trust of our clients,
          the strength of our partnerships, and our commitment to raising
          industry standards.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">

          {/* Award 1 */}
          <article className="flex flex-col gap-4 rounded-lg bg-white p-3 shadow-md sm:flex-row">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
              alt="Real estate award ceremony"
              className="h-40 w-full rounded object-cover sm:w-1/2"
            />
            <div className="flex flex-1 flex-col">
              <span className="w-fit rounded bg-pink-600 px-4 py-1 text-xs text-white">
                Award
              </span>
              <h3 className="mt-3 text-sm font-bold text-gray-900">
                Excellent Iconic Real Estate Consultancy
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Awarded at ET New Business Conclave & Awards.
              </p>
              <p className="mt-auto pt-4 text-xs text-gray-500">
                Read more... · Economic Times
              </p>
            </div>
          </article>

          {/* Award 2 */}
          <article className="flex flex-col gap-4 rounded-lg bg-white p-3 shadow-md sm:flex-row">
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600"
              alt="Award event"
              className="h-40 w-full rounded object-cover sm:w-1/2"
            />
            <div className="flex flex-1 flex-col">
              <span className="w-fit rounded bg-pink-600 px-4 py-1 text-xs text-white">
                Award
              </span>
              <h3 className="mt-3 text-sm font-bold text-gray-900">
                Excellence in Real Estate Consultancy (2025)
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Awarded in IT Leadership Excellence Awards.
              </p>
              <p className="mt-auto pt-4 text-xs text-gray-500">
                Read more... · Media Coverage
              </p>
            </div>
          </article>

          {/* Award 3 */}
          <article className="flex flex-col gap-4 rounded-lg bg-white p-3 shadow-md sm:flex-row">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600"
              alt="Industry recognition"
              className="h-40 w-full rounded object-cover sm:w-1/2"
            />
            <div className="flex flex-1 flex-col">
              <span className="w-fit rounded bg-pink-600 px-4 py-1 text-xs text-white">
                Award
              </span>
              <h3 className="mt-3 text-sm font-bold text-gray-900">
                Emerging Proptech Brand of the Year
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Awarded at Realty Industry Leadership Awards 2025.
              </p>
              <p className="mt-auto pt-4 text-xs text-gray-500">
                Read more... · Economic Times
              </p>
            </div>
          </article>

          {/* Award 4 */}
          <article className="flex flex-col gap-4 rounded-lg bg-white p-3 shadow-md sm:flex-row">
            <img
              src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=600"
              alt="Real estate media coverage"
              className="h-40 w-full rounded object-cover sm:w-1/2"
            />
            <div className="flex flex-1 flex-col">
              <span className="w-fit rounded bg-pink-600 px-4 py-1 text-xs text-white">
                Media Coverage
              </span>
              <h3 className="mt-3 text-sm font-bold text-gray-900">
                Excellence in Real Estate Advisory Services (2024)
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Featured in Times Realty & Infrastructure Conclave.
              </p>
              <p className="mt-auto pt-4 text-xs text-gray-500">
                Read more... · News
              </p>
            </div>
          </article>

        </div>

        <button className="mt-6 w-full rounded bg-pink-600 py-3 text-sm font-semibold text-white">
          Click Here To View All
        </button>

      </div>
    </section>
  );
}
