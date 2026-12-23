
const steps = [
  {
    number: "01",
    title: "Understand Your Goals",
    description:
      "Share your financial goals, investment expectations and time horizon with our experts.",
  },
  {
    number: "02",
    title: "Get Expert Guidance",
    description:
      "Explore suitable investment opportunities with guidance tailored to your financial needs.",
  },
  {
    number: "03",
    title: "Build Your Portfolio",
    description:
      "Choose investment options and create a portfolio aligned with your goals.",
  },
  {
    number: "04",
    title: "Track Your Progress",
    description:
      "Monitor your investments and review your financial journey with continued support.",
  },
];

export default function InvestmentJourney() {
  return (
    <section className="w-full bg-[#071B35] px-5 py-20 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D5A94D]">
            Your Path to Financial Growth
          </p>

          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Your Investment Journey
            <span className="text-[#D5A94D]"> Starts Here</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-300">
            A simple, guided approach to help you make informed investment
            decisions at every step.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/15 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#D5A94D]/70"
            >
              <span className="text-4xl font-bold text-[#D5A94D]">
                {step.number}
              </span>

              <h3 className="mt-6 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
