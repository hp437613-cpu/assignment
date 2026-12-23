
"use client";

import Image from "next/image";
import {
  ShieldCheck,
  ClipboardList,
  Handshake,
  Trophy,
} from "lucide-react";

const values = [
  {
    title: "INTEGRITY",
    description:
      "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
    Icon: ShieldCheck,
  },
  {
    title: "ACCOUNTABILITY",
    description:
      "We take responsibility for our decisions, approaching every challenge with initiative and a solutions-first mindset.",
    Icon: ClipboardList,
  },
  {
    title: "CLIENT COMMITMENT",
    description:
      "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    Icon: Handshake,
  },
  {
    title: "EXCELLENCE",
    description:
      "We continuously raise our standards and strive for exceptional execution in everything we do.",
    Icon: Trophy,
  },
];

export default function Values() {
  return (
    <>
      <section className="valuesSection">
        <div className="valuesContainer">

          {/* HEADING */}
          <div className="valuesHeading">
            <h2>What We Stand For</h2>
            <span className="headingLine" />

            <p>
              Guiding every interaction, every relationship,
              every outcome.
            </p>
          </div>

          {/* TEAM IMAGE */}
          <div className="teamImage">
            <Image
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400"
              alt="A team of people gathered together"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* VALUE CARDS */}
          <div className="valuesCards">
            {values.map(({ title, description, Icon }) => (
              <div className="valueCard" key={title}>
                <div className="valueIcon">
                  <Icon size={31} strokeWidth={2.5} />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <span className="cardLine" />
              </div>
            ))}
          </div>

        </div>
      </section>

      <style jsx>{`
        .valuesSection {
          width: 100%;
          background: #ffffff;
          padding: 75px 6% 90px;
          overflow: hidden;
          color: #111111;
        }

        .valuesContainer {
          max-width: 1250px;
          margin: 0 auto;
          position: relative;
          min-height: 440px;
        }

        /* HEADING */

        .valuesHeading {
          position: absolute;
          top: 0;
          left: 0;
          width: 43%;
          z-index: 2;
        }

        .valuesHeading h2 {
          font-size: 32px;
          font-weight: 600;
          letter-spacing: -0.8px;
          margin: 0 0 13px;
          line-height: 1.2;
        }

        .headingLine {
          display: block;
          width: 42px;
          height: 2px;
          background: #222222;
          margin-bottom: 13px;
        }

        .valuesHeading p {
          font-size: 13px;
          color: #777777;
          line-height: 1.7;
          max-width: 340px;
          margin: 0;
        }

        /* TEAM IMAGE */

        .teamImage {
          position: relative;
          width: 49%;
          height: 300px;
          margin-left: auto;
          margin-right: 0;
          overflow: hidden;
          background: #eeeeee;
        }

        .teamImage :global(img) {
          object-fit: cover;
          object-position: center;
        }

        /* VALUE CARDS */

        .valuesCards {
          position: absolute;
          z-index: 3;
          top: 220px;
          left: 0;
          width: 98%;
          min-height: 205px;
          background: #ffffff;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding: 25px 0;
        }

        .valueCard {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 22px;
          border-right: 1px solid #dddddd;
        }

        .valueCard:last-child {
          border-right: none;
        }

        .valueIcon {
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 13px;
          color: #050505;
        }

        .valueCard h3 {
          font-size: 11px;
          font-weight: 700;
          margin: 0 0 13px;
          letter-spacing: 0.3px;
          color: #111111;
        }

        .valueCard p {
          max-width: 190px;
          font-size: 10px;
          line-height: 1.65;
          color: #777777;
          margin: 0;
        }

        .cardLine {
          width: 35px;
          height: 1px;
          background: #aaaaaa;
          margin-top: 14px;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .valuesContainer {
            min-height: 490px;
          }

          .valuesHeading {
            width: 45%;
          }

          .valuesHeading h2 {
            font-size: 27px;
          }

          .teamImage {
            width: 55%;
            height: 280px;
          }

          .valuesCards {
            top: 220px;
            width: 100%;
            min-height: 230px;
          }

          .valueCard {
            padding: 0 12px;
          }

          .valueCard h3 {
            font-size: 10px;
          }

          .valueCard p {
            font-size: 9px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .valuesSection {
            padding: 55px 20px 65px;
          }

          .valuesContainer {
            min-height: auto;
            display: flex;
            flex-direction: column;
            gap: 25px;
          }

          .valuesHeading {
            position: relative;
            width: 100%;
          }

          .valuesHeading h2 {
            font-size: 28px;
          }

          .teamImage {
            width: 100%;
            height: 240px;
            margin: 0;
          }

          .valuesCards {
            position: relative;
            top: auto;
            left: auto;
            width: 100%;
            grid-template-columns: repeat(2, 1fr);
            padding: 20px 0;
            margin-top: -55px;
          }

          .valueCard {
            padding: 18px 13px;
            border-right: 1px solid #dddddd;
            border-bottom: 1px solid #dddddd;
          }

          .valueCard:nth-child(2) {
            border-right: none;
          }

          .valueCard:nth-child(3),
          .valueCard:nth-child(4) {
            border-bottom: none;
          }

          .valueCard h3 {
            font-size: 10px;
          }

          .valueCard p {
            font-size: 10px;
          }
        }
      `}</style>
    </>
  );
}
