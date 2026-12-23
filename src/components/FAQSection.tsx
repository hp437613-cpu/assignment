
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How does InvestoXpert help me choose the right property?",
    answer:
      "Our expert advisors understand your requirements, budget and investment goals to help you find the right property."
  },
  {
    question: "Do you charge any fees for consultation?",
    answer:
      "Contact our investment advisors to learn about consultation options and applicable charges."
  },
  {
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Our advisors provide guidance to NRI investors about property investment opportunities."
  },
  {
    question: "How do I schedule a site visit or consultation?",
    answer:
      "You can schedule a consultation by contacting our investment advisory team."
  },
  {
    question: "What documents are required to book a property?",
    answer:
      "Our advisors will help you understand the documents required for your property booking."
  }
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-white py-10 md:py-16">

      {/* Consultation Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2">

        {/* Left Content */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:pl-16 xl:pl-24 py-10">

          <div className="flex items-center gap-3 mb-7">
            <span className="w-4 h-px bg-[#D92D50]" />
            <span className="text-[#D92D50] text-xs font-semibold uppercase">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold leading-tight text-black">
            Every Great Investment
            <br />
            Starts With{" "}
            <span className="text-[#D92D50]">
              A Conversation
            </span>
          </h2>

          <p className="text-sm leading-6 text-gray-600 mt-5 max-w-xl">
            Whether you&apos;re buying your first home or expanding your
            portfolio, connect with our advisors to discover
            opportunities aligned with your goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-7">

            <a
              href="#consultation"
              className="bg-[#E7194F] text-white text-xs font-medium px-5 py-4 rounded flex items-center justify-center gap-3 hover:bg-[#c91542] transition"
            >
              <span>▣</span>
              SCHEDULE A FREE CONSULTATION
              <span>→</span>
            </a>

            <a
              href="tel:9880083870"
              className="bg-[#858585] text-white text-xs font-medium px-5 py-4 rounded flex items-center justify-center gap-3 hover:bg-gray-700 transition"
            >
              <span>☎</span>
              TALK TO AN INVESTMENT ADVISOR
            </a>

          </div>
        </div>

        {/* Right Image */}
        <div className="w-full h-[280px] md:h-[380px] lg:h-[345px] overflow-hidden">
          <img
            src="/images/advisors-meeting.jpg"
            alt="Investment advisors meeting"
            className="w-full h-full object-cover"
          />
        </div>

      </div>

      {/* FAQ Section */}
      <div className="max-w-[1250px] mx-auto px-5 md:px-8">

        <div className="bg-[#F8F8F8] grid grid-cols-1 lg:grid-cols-[0.85fr_1.5fr] gap-6 lg:gap-8 p-6 md:p-8">

          {/* FAQ Introduction */}
          <div className="flex items-center gap-5 lg:border-r lg:border-gray-200 lg:pr-7">

            <div className="shrink-0 w-[74px] h-[74px] rounded-full border-[3px] border-[#E7194F] flex items-center justify-center text-[#E7194F] text-5xl font-light">
              ?
            </div>

            <div>
              <h3 className="text-base md:text-lg font-semibold text-black">
                Still have questions?
              </h3>

              <p className="text-xs leading-5 text-gray-600 mt-2">
                Explore Answers To Some Of The Most
                Common Queries From Investors Like You.
              </p>

              <a
                href="#all-faqs"
                className="inline-flex items-center gap-3 text-[#D82C42] text-[11px] font-semibold mt-3"
              >
                VIEW ALL FAQs →
              </a>
            </div>

          </div>

          {/* FAQ Accordion */}
          <div id="all-faqs">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-gray-200 last:border-0"
              >

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === index ? null : index
                    )
                  }
                  aria-expanded={activeIndex === index}
                  className="w-full flex justify-between items-center gap-4 text-left py-2.5 text-sm text-gray-700 hover:text-[#D82C42] transition"
                >

                  <span>{faq.question}</span>

                  <span className="text-[#D82C42] font-semibold text-lg">
                    {activeIndex === index ? "−" : "+"}
                  </span>

                </button>

                {activeIndex === index && (
                  <p className="text-xs text-gray-500 leading-6 pb-3">
                    {faq.answer}
                  </p>
                )}

              </div>
            ))}

          </div>

        </div>
      </div>

    </section>
  );
}
