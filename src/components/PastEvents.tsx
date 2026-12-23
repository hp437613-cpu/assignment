
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin, CalendarDays } from "lucide-react";

const events = [
  {
    title: "MATRIX 2026",
    date: "2026",
    location: "Delhi",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
  },
  {
    title: "INVESTOXPERT PROPERTY EXPO",
    date: "2026",
    location: "Noida",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
  },
  {
    title: "REAL ESTATE CONFERENCE",
    date: "2025",
    location: "Gurgaon",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900",
  },
  {
    title: "MEET & CONNECT",
    date: "2025",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
  },
  {
    title: "PROPERTY INVESTMENT SUMMIT",
    date: "2025",
    location: "Pune",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900",
  },
  {
    title: "INVESTOR MEETUP",
    date: "2025",
    location: "Bangalore",
    image:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=900",
  },
];

export default function PastEvents() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleEvents = Array.from({ length: 4 }, (_, index) => {
    return events[(activeIndex + index) % events.length];
  });

  const nextEvents = () => {
    setActiveIndex((previous) => (previous + 1) % events.length);
  };

  const previousEvents = () => {
    setActiveIndex(
      (previous) => (previous - 1 + events.length) % events.length
    );
  };

  return (
    <>
      <section className="pastEvents">
        <div className="eventsContainer">

          {/* LEFT CONTENT */}
          <div className="eventsIntro">
            <span className="eyebrow">PAST EVENTS</span>

            <h2>
              Meet, Learn & Grow
              <br />
              Together
            </h2>

            <p>
              We bring homebuyers, investors, and experts together
              through events that help you learn, connect, and make
              better property decisions.
            </p>

            <button
              className="viewButton"
              onClick={nextEvents}
            >
              View All Events
              <span>⌄</span>
            </button>
          </div>

          {/* EVENT CARDS */}
          <div className="eventsSlider">
            <div className="eventsTrack">
              {visibleEvents.map((event, index) => (
                <div className="eventCard" key={`${event.title}-${index}`}>
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 25vw"
                  />

                  <div className="imageOverlay" />

                  <div className="eventDetails">
                    <h3>{event.title}</h3>

                    <div className="eventMeta">
                      <span>
                        <CalendarDays size={11} />
                        {event.date}
                      </span>

                      <span>
                        <MapPin size={11} />
                        {event.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NAVIGATION */}
          <div className="eventNavigation">
            <button
              className="arrowButton"
              onClick={previousEvents}
              aria-label="Previous events"
            >
              <ArrowRight size={19} className="previousArrow" />
            </button>

            <button
              className="arrowButton"
              onClick={nextEvents}
              aria-label="Next events"
            >
              <ArrowRight size={19} />
            </button>
          </div>

        </div>
      </section>

      <style jsx>{`
        .pastEvents {
          width: 100%;
          background: #ffffff;
          padding: 75px 6%;
          color: #151515;
          overflow: hidden;
        }

        .eventsContainer {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.05fr 2.8fr auto;
          align-items: center;
          gap: 25px;
        }

        /* LEFT CONTENT */

        .eventsIntro {
          max-width: 280px;
        }

        .eyebrow {
          display: block;
          color: #d82d59;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.7px;
          margin-bottom: 13px;
        }

        .eventsIntro h2 {
          font-size: 23px;
          font-weight: 600;
          line-height: 1.35;
          margin: 0 0 12px;
          color: #171717;
        }

        .eventsIntro p {
          font-size: 11px;
          line-height: 1.65;
          color: #626262;
          margin: 0 0 19px;
          max-width: 250px;
        }

        .viewButton {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 15px;
          border: none;
          border-radius: 4px;
          background: #d82d59;
          color: #ffffff;
          font-size: 11px;
          cursor: pointer;
          transition: background 0.25s;
        }

        .viewButton:hover {
          background: #b91f47;
        }

        .viewButton span {
          font-size: 13px;
        }

        /* EVENT CARDS */

        .eventsSlider {
          width: 100%;
          min-width: 0;
          overflow: hidden;
        }

        .eventsTrack {
          display: grid;
          grid-template-columns: 1.45fr 1fr 1fr 1fr;
          gap: 8px;
        }

        .eventCard {
          position: relative;
          height: 190px;
          overflow: hidden;
          border-radius: 7px;
          background: #222;
          cursor: pointer;
          isolation: isolate;
        }

        .eventCard :global(img) {
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .eventCard:hover :global(img) {
          transform: scale(1.06);
        }

        .imageOverlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0, 0, 0, 0.85),
            rgba(0, 0, 0, 0.02) 75%
          );
          z-index: 1;
        }

        .eventDetails {
          position: absolute;
          z-index: 2;
          bottom: 12px;
          left: 11px;
          right: 8px;
          color: white;
        }

        .eventDetails h3 {
          font-size: 10px;
          font-weight: 700;
          line-height: 1.4;
          margin: 0 0 9px;
          letter-spacing: 0.2px;
        }

        .eventMeta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .eventMeta span {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 9px;
          color: #eeeeee;
        }

        /* ARROW BUTTON */

        .eventNavigation {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .arrowButton {
          width: 39px;
          height: 39px;
          border-radius: 50%;
          border: none;
          background: #d82d59;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.25s, transform 0.25s;
        }

        .arrowButton:hover {
          background: #b91f47;
          transform: scale(1.07);
        }

        .previousArrow {
          display: none;
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .eventsContainer {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .eventsIntro {
            max-width: 450px;
          }

          .eventsIntro p {
            max-width: 400px;
          }

          .eventNavigation {
            justify-content: flex-end;
          }

          .eventsTrack {
            grid-template-columns: repeat(4, minmax(150px, 1fr));
          }

          .eventCard {
            height: 180px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .pastEvents {
            padding: 55px 20px;
          }

          .eventsIntro h2 {
            font-size: 25px;
          }

          .eventsTrack {
            grid-template-columns: repeat(4, minmax(210px, 1fr));
          }

          .eventCard {
            height: 200px;
          }

          .eventsSlider {
            overflow-x: auto;
            padding-bottom: 8px;
          }

          .eventsSlider::-webkit-scrollbar {
            height: 3px;
          }

          .eventsSlider::-webkit-scrollbar-thumb {
            background: #d82d59;
          }

          .eventNavigation {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
