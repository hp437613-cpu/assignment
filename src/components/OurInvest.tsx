
import Image from "next/image";
import {
  Search,
  UserRound,
  Building2,
  HandCoins,
  Handshake,
  Headset,
} from "lucide-react";

const journeySteps = [
  {
    number: "01",
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    description:
      "Browse verified properties and choose the one that fits your needs and budget.",
    icon: Search,
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=85",
    side: "right",
  },
  {
    number: "02",
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step Of The Way",
    description:
      "Get expert advice to help you make the right decision with confidence.",
    icon: UserRound,
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=85",
    side: "left",
  },
  {
    number: "03",
    title: "Visit Property",
    subtitle: "See It For Yourself",
    description:
      "Schedule a visit and experience the property firsthand before making your choice.",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85",
    side: "right",
  },
  {
    number: "04",
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    description:
      "We help you find the right home loan with guidance throughout the process.",
    icon: HandCoins,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=85",
    side: "left",
  },
  {
    number: "05",
    title: "Book Your Home",
    subtitle: "Make It Yours",
    description:
      "Complete the paperwork with our support and book your new home.",
    icon: Handshake,
    image:
      "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=900&q=85",
    side: "right",
  },
  {
    number: "06",
    title: "Customer Support",
    subtitle: "We&apos;re Here For You",
    description:
      "Even after your purchase, we're here to help with any questions or assistance you need.",
    icon: Headset,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=85",
    side: "left",
  },
];

export default function HomePage() {
  return (
    <section className="invest-page">

      {/* HERO SECTION */}

      <div className="invest-hero">

        <div className="invest-hero-copy">

          <p className="invest-eyebrow">
            OUR INVESTMENT JOURNEY
          </p>

          <h1>
            Buy Your Dream Home
            <br />
            with Confidence
          </h1>

          <p className="invest-hero-description">
            Finding the right home doesn&apos;t have to be
            complicated. Our team guides you from
            property search to home ownership.
          </p>

        </div>

        <div className="invest-hero-image">

          <Image
            src="/images/hero-meeting.jpg"
            alt="Real estate experts helping customers"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 50vw"
            className="invest-image"
          />

        </div>

      </div>

      {/* INTRODUCTION */}

      <div className="invest-intro">

        <h2>
          OUR COMMITMENT. YOUR GROWTH.
        </h2>

        <p>
          Our experts guide you through every stage
          with clear advice, honest support, and
          complete transparency.
        </p>

      </div>

      {/* INVESTMENT JOURNEY TIMELINE */}

      <div className="invest-timeline">

        <div className="invest-center-line" />

        {journeySteps.map((step) => {

          const Icon = step.icon;

          return (

            <div
              className={`invest-row ${step.side}`}
              key={step.number}
            >

              {/* IMAGE */}

              <div className="invest-photo">

                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                  className="invest-image"
                />

              </div>

              {/* TIMELINE DOT */}

              <span className="invest-dot" />

              {/* STEP CONTENT */}

              <div className="invest-info">

                <div className="invest-step-content">

                  <span className="invest-number">
                    {step.number}
                  </span>

                  <div className="invest-text">

                    <h3>
                      {step.title}
                    </h3>

                    <span className="invest-small-line" />

                    <h4>
                      {step.subtitle}
                    </h4>

                    <p>
                      {step.description}
                    </p>

                  </div>

                </div>

                {/* PINK ICON */}

                <div className="invest-icon">

                  <Icon
                    size={29}
                    strokeWidth={2.5}
                  />

                </div>

              </div>

            </div>

          );

        })}

      </div>

    </section>
  );
}
