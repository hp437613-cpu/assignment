
"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

const stories = [
  {
    name: "Rahul & Nisha Malhotra",
    location: "Homebuyers, Noida",
    person: "Vikram Mehta",
    city: "Mumbai",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200",
    quote:
      "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.",
  },
  {
    name: "Rahul Sharma",
    location: "Investor, Gurgaon",
    person: "Rahul Sharma",
    city: "Gurgaon",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    quote:
      "The team understood exactly what I was looking for. Their market knowledge and transparent guidance helped me find the right investment opportunity.",
  },
  {
    name: "Rajeev Mehta",
    location: "Investor, Pune",
    person: "Rajeev Mehta",
    city: "Pune",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200",
    quote:
      "From the first consultation to the final decision, the entire experience was smooth. I appreciate the professionalism and personal attention.",
  },
];

export default function Testimonials() {
  const [activeStory, setActiveStory] = useState(0);
  const current = stories[activeStory];

  return (
    <>
      <section className="testimonials">
        <div className="container">

          <div className="intro">
            <span className="eyebrow">VIDEO TESTIMONIALS</span>

            <h2>
              Their Stories
              <br />
              Say It Best
            </h2>

            <p>
              Hear from the families and investors who trusted us
              with one of life&apos;s most important decisions.
            </p>

            <button
              className="watchAll"
              onClick={() => setActiveStory(0)}
            >
              <span className="smallPlay">
                <Play size={15} fill="currentColor" />
              </span>
              Watch All Stories
            </button>
          </div>

          <div className="featured">
            <div className="featuredImage">
              <Image
                src={current.image}
                alt={current.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <button
                className="mainPlay"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveStory((activeStory + 1) % stories.length)
                }
              >
                <Play size={27} fill="white" />
              </button>
            </div>

            <div className="quoteBox">
              <p className="quote">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="author">
                <strong>{current.name}</strong>
                <span>{current.location}</span>
              </div>
            </div>

            <div className="dots">
              {stories.map((story, index) => (
                <button
                  key={story.name}
                  onClick={() => setActiveStory(index)}
                  className={activeStory === index ? "activeDot" : "dot"}
                  aria-label={`Show testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="storyList">
            {stories.map((story, index) => (
              <button
                key={story.name}
                className={`storyCard ${
                  activeStory === index ? "selected" : ""
                }`}
                onClick={() => setActiveStory(index)}
              >
                <div className="thumbnail">
                  <Image
                    src={story.image}
                    alt={story.person}
                    fill
                    sizes="100px"
                  />
                  <span className="thumbnailPlay">
                    <Play size={12} fill="white" />
                  </span>
                </div>

                <div className="storyDetails">
                  <strong>{story.person}</strong>
                  <span>
                    InvestoXpert in <em>{story.city}</em>
                  </span>
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>

      <style jsx>{`
        .testimonials {
          width: 100%;
          background: #07100d;
          color: white;
          padding: 105px 6%;
          overflow: hidden;
        }

        .container {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.85fr 1.8fr 1fr;
          align-items: center;
          gap: 30px;
        }

        .intro {
          padding-right: 10px;
        }

        .eyebrow {
          display: block;
          font-size: 11px;
          letter-spacing: 1.5px;
          color: #dedede;
          margin-bottom: 14px;
        }

        .intro h2 {
          font-size: clamp(27px, 3vw, 36px);
          font-weight: 500;
          line-height: 1.3;
          margin: 0 0 22px;
        }

        .intro p {
          max-width: 255px;
          color: #c0c5c2;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .watchAll {
          display: flex;
          align-items: center;
          gap: 13px;
          background: transparent;
          border: none;
          color: white;
          font-size: 13px;
          cursor: pointer;
        }

        .smallPlay {
          width: 39px;
          height: 39px;
          border-radius: 50%;
          background: #343d39;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .featured {
          width: 100%;
          min-width: 0;
        }

        .featuredImage {
          height: 260px;
          position: relative;
          overflow: hidden;
          border-radius: 5px 5px 0 0;
        }

        .featuredImage :global(img),
        .thumbnail :global(img) {
          object-fit: cover;
        }

        .mainPlay {
          position: absolute;
          z-index: 2;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 58px;
          height: 58px;
          border-radius: 50%;
          border: 1px solid #ffffff99;
          background: #ffffff44;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .quoteBox {
          border: 1px solid #5b625e;
          border-top: none;
          padding: 17px 25px;
          border-radius: 0 0 5px 5px;
          min-height: 112px;
        }

        .quote {
          color: #e2e5e3;
          font-size: 12px;
          line-height: 1.6;
          margin: 0 0 13px;
        }

        .author {
          display: flex;
          flex-direction: column;
          gap: 3px;
          font-size: 10px;
        }

        .author span {
          color: #aeb5b0;
        }

        .dots {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 14px;
        }

        .dot,
        .activeDot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          padding: 0;
          border: none;
          cursor: pointer;
          background: #707a74;
        }

        .activeDot {
          background: white;
          transform: scale(1.2);
        }

        .storyList {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .storyCard {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 83px;
          padding: 7px;
          text-align: left;
          background: #0a1410;
          border: 1px solid #29332e;
          border-radius: 3px;
          color: white;
          cursor: pointer;
          transition: 0.25s;
        }

        .storyCard:hover,
        .selected {
          border-color: #66756c;
          background: #111d17;
        }

        .thumbnail {
          position: relative;
          width: 88px;
          height: 65px;
          flex-shrink: 0;
          overflow: hidden;
        }

        .thumbnailPlay {
          position: absolute;
          bottom: 4px;
          right: 4px;
          background: #0009;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .storyDetails {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
        }

        .storyDetails strong {
          font-size: 12px;
        }

        .storyDetails span {
          color: #aeb5b0;
          font-size: 10px;
        }

        .storyDetails em {
          color: #e75b79;
          font-style: normal;
        }

        @media (max-width: 1000px) {
          .container {
            grid-template-columns: 1fr 1.7fr;
            gap: 35px;
          }

          .storyList {
            grid-column: 1 / -1;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 650px) {
          .testimonials {
            padding: 65px 20px;
          }

          .container {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .featuredImage {
            height: 230px;
          }

          .storyList {
            grid-column: auto;
            display: flex;
            flex-direction: column;
          }

          .storyCard {
            min-height: 78px;
          }
        }
      `}</style>
    </>
  );
}
