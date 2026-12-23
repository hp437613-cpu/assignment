
const properties = [
  {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    name: "Luxury Residence",
    location: "Gurgaon, Haryana",
    price: "₹1.5 Cr",
  },
  {
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
    name: "Premium Apartment",
    location: "Delhi NCR",
    price: "₹95 Lac",
  },
 {
  image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
  name: "Modern Villa",
  location: "Noida, UP",
  price: "₹2.2 Cr",
},
  {
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
    name: "Elegant Home",
    location: "Gurgaon, Haryana",
    price: "₹1.8 Cr",
  },
];

export default function FeaturedProperties() {
  return (
    <section className="bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase text-pink-600">
              Premium Projects
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
              Featured Projects in Gurgaon
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover properties that match your lifestyle.
            </p>
          </div>

          <button className="w-fit rounded bg-pink-600 px-5 py-3 text-sm font-semibold text-white">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {properties.map((property) => (
            <div
              key={property.name}
              className="overflow-hidden rounded-lg bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={property.image}
                alt={property.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900">
                  {property.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {property.location}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-pink-600">
                    {property.price}
                  </span>

                  <button className="rounded bg-pink-600 px-3 py-2 text-sm text-white">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
