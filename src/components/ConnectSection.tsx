
export default function ConnectSection() {
  return (
    <section className="w-full bg-[#EEEEEE] overflow-hidden">
      <div className="max-w-[1440px] mx-auto min-h-[420px] md:min-h-[480px] lg:min-h-[418px] flex flex-col md:flex-row items-center justify-between px-6 md:px-12 lg:px-[9%] py-12 md:py-16">

        {/* Left Content */}
        <div className="w-full md:w-[60%] z-10">

          <h2 className="text-[32px] md:text-[38px] lg:text-[42px] leading-[1.35] font-semibold text-[#111111] max-w-[620px]">
            Your Dream Home Is Just
            <br className="hidden md:block" />
            One Connection Away
          </h2>

          <p className="mt-6 text-[14px] md:text-[15px] leading-7 text-[#222222] max-w-[570px]">
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>

          <a
            href="/contact-us"
            className="inline-flex items-center justify-center gap-5 mt-6 px-4 py-3 bg-[#E7194F] text-white text-sm rounded-md hover:bg-[#c91542] transition-colors"
          >
            Connect With Us Now
            <span>→</span>
          </a>

        </div>

        {/* Right Image */}
        <div className="w-full md:w-[40%] flex justify-center md:justify-end mt-8 md:mt-0">

          <img
            src="/images/dream-home-family.jpg"
            alt="Family enjoying their dream home"
            className="w-full max-w-[340px] md:max-w-[370px] lg:max-w-[390px] h-auto object-contain"
          />

        </div>

      </div>
    </section>
  );
}
