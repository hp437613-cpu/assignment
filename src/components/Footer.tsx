
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white px-6 md:px-12 py-16">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

        {/* Company Information */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="grid grid-cols-2 gap-[2px] rotate-45 w-8 h-8">
              <span className="bg-cyan-400 rounded-sm" />
              <span className="bg-yellow-400 rounded-sm" />
              <span className="bg-red-500 rounded-sm" />
              <span className="bg-blue-500 rounded-sm" />
            </div>

            <div className="leading-tight">
              <h2 className="font-extrabold text-xl">
                INVESTO
                <br />
                XPERT
              </h2>
              <p className="text-[8px] italic">
                Marketing Realty
              </p>
            </div>
          </div>

          <p className="text-sm leading-[21px] text-gray-300 max-w-[270px]">
            InvestoXpert is one of the fastest growing
            companies in real estate arena offering
            comprehensive real estate solutions to
            fulfill myriad requirements of customers.
          </p>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="font-semibold text-base mb-3">
            Contact Us
          </h3>

          <div className="space-y-2 text-sm text-gray-300">
            <p>
              C-67,2nd Floor, Sector 63, Noida, Uttar
              Pradesh 201301(U.P.)
            </p>

            <p>
              CALL US:{" "}
              <a href="tel:9880083870">
                9880083870
              </a>
            </p>

            <p>
              MAIL US:{" "}
              <a href="mailto:info@investoxpert.com">
                info@investoxpert.com
              </a>
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-semibold text-base mb-3">
            Contact Us
          </h3>

          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/about-us">About Us</Link></li>
            <li><Link href="/contact-us">Contact Us</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-base mb-3">
            Resources
          </h3>

          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/privacy-policy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
}
