
const articles = [
  {
    title: "Regional Plan 2041: A New Era for NCR",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
  },
  {
    title: "What Really Determines Real Estate Returns Today",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800",
  },
  {
    title: "Jewar Airport and Property Price Growth",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800",
  },
  {
    title: "North Chennai's New Momentum",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",
  },
];

export default function MarketIntelligence() {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold text-pink-600">
          MARKET INTELLIGENCE
        </p>

        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          Insights That Move Markets
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <article
              key={article.title}
              className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row"
            >
              <img
                src={article.image}
                alt={article.title}
                className="h-44 w-full rounded-md object-cover sm:w-1/2"
              />

              <div className="flex flex-1 flex-col">
                <p className="text-xs font-semibold text-pink-600">
                  MARKET INSIGHTS
                </p>

                <h3 className="mt-3 font-bold text-gray-900">
                  {article.title}
                </h3>

                <p className="mt-auto pt-4 text-sm text-pink-600">
                  Read more →
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
