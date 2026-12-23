
const features = [
  {
    icon: "✓",
    title: "Verified Network",
    description:
      "We partner with trusted developers and provide access to carefully verified real estate opportunities.",
    bg: "#FCE7EF",
    color: "#E91E63",
  },
  {
    icon: "₹",
    title: "Strategic Advisory",
    description:
      "Get personalized investment guidance designed around your financial goals and preferences.",
    bg: "#E7F5EB",
    color: "#279653",
  },
  {
    icon: "⌕",
    title: "Research-Led Insights",
    description:
      "Make informed decisions with detailed market research, property analysis and expert insights.",
    bg: "#E6F1FC",
    color: "#3985CE",
  },
  {
    icon: "↗",
    title: "End-to-End Assistance",
    description:
      "We support you at every stage, from property selection to the final investment process.",
    bg: "#FFF2DE",
    color: "#DB902D",
  },
];

export default function WhyInvestoXpert() {
  return (
    <section className="w-full bg-[#F8F7F5] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">

          {/* Introduction */}
          <div className="flex flex-col justify-center lg:col-span-1">
            <span className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#E91E63]">
              Why Choose Us
            </span>

            <h2 className="mb-4 text-3xl font-semibold leading-tight text-[#202020]">
              Why
              <br />
              InvestoXpert?
            </h2>

            <p className="mb-6 text-sm leading-7 text-[#777777]">
              Your trusted partner in real estate investments. We combine
              expertise, transparency and personalized guidance to help
              you make smarter property decisions.
            </p>

            <a
              href="#about"
              className="flex w-fit items-center gap-2 text-sm font-semibold text-[#202020] transition hover:text-[#E91E63]"
            >
              Know More About Us
              <span className="text-lg text-[#E91E63]">→</span>
            </a>
          </div>

          {/* Feature Cards */}
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col rounded-xl border border-[#EEEEEE] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className="mb-6 flex h-12 w-12 items-center justify-center rounded-full text-xl font-semibold"
                style={{
                  backgroundColor: feature.bg,
                  color: feature.color,
                }}
              >
                {feature.icon}
              </div>

              <h3 className="mb-3 text-base font-semibold text-[#222222]">
                {feature.title}
              </h3>

              <p className="text-sm leading-6 text-[#777777]">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
