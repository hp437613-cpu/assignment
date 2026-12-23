
export default function Consultation() {
  return (
    <section className="relative flex min-h-[350px] items-center overflow-hidden bg-gray-900 px-6 py-20">

      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800"
        alt="Modern luxury home"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl text-white">
        <p className="text-sm font-medium">
          YOUR JOURNEY START HERE
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Schedule a Free Consultation
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-6 text-gray-200">
          A home is more than just a place, it&apos;s where your story begins.
          We&apos;re here to listen, guide, and make your dream home a reality,
          step by step.
        </p>

        <button className="mt-7 rounded bg-pink-600 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-700">
          Contact Us
        </button>
      </div>
    </section>
  );
}
