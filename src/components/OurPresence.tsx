
"use client";

import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Building2,
  Users,
  Handshake,
  MapPinned,
} from "lucide-react";

const offices = [
  {
    city: "Noida HQ",
    type: "Head Office",
    address: "Noida, Uttar Pradesh, India",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800",
    phone: "+91 XXXXX XXXXX",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  },
  {
    city: "Gurgaon",
    type: "Experience Centre",
    address: "Gurgaon, Haryana, India",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800",
    phone: "+91 XXXXX XXXXX",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  },
  {
    city: "Dubai",
    type: "Experience Centre",
    address: "Dubai, United Arab Emirates",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    phone: "+971 XX XXX XXXX",
    hours: "Mon - Sat: 9:30 AM - 6:30 PM",
  },
  {
    city: "Mumbai (Thane West)",
    type: "Experience Centre",
    address: "Thane West, Mumbai, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800",
    phone: "+91 XXXXX XXXXX",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  },
  {
    city: "Pune",
    type: "Head Office",
    address: "Pune, Maharashtra, India",
    image:
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800",
    phone: "+91 XXXXX XXXXX",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  },
  {
    city: "Bangalore",
    type: "Head Office",
    address: "Bangalore, Karnataka, India",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800",
    phone: "+91 XXXXX XXXXX",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  },
 {
  city: "Hyderabad",
  type: "Head Office",
  address: "Hyderabad, Telangana, India",
  image:
    "https://images.unsplash.com/photo-1696941515998-d83f24967aca?w=800",
  phone: "+91 XXXXX XXXXX",
  hours: "Mon - Fri: 9:30 AM - 6:30 PM",
},
  {
    city: "Kolkata",
    type: "Head Office",
    address: "Kolkata, West Bengal, India",
    image:
      "https://images.unsplash.com/photo-1558431382-27e303142255?w=800",
    phone: "+91 XXXXX XXXXX",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
  },
];

const stats = [
  {
    number: "8",
    label: "Experience Centres",
    description: "Across India & key markets",
    Icon: Building2,
  },
  {
    number: "200+",
    label: "Investment Advisors",
    description: "Certified real estate experts",
    Icon: Users,
  },
  {
    number: "5,000+",
    label: "Client Meetings",
    description: "Successful consultations",
    Icon: Handshake,
  },
];

export default function OurPresence() {
  return (
    <>
      <section className="presenceSection">
        <div className="presenceContainer">

          {/* SECTION HEADING */}
          <div className="presenceHeader">
            <div className="headingLeft">
              <span className="eyebrow">OUR PRESENCE</span>
              <h2>Across Cities, United by Expertise.</h2>
            </div>

            <p className="headingDescription">
              Our growing presence across India allows us to deliver
              local market insights and personalised support wherever
              your real estate journey takes you.
            </p>
          </div>

          {/* OFFICE CARDS */}
          <div className="officeGrid">
            {offices.map((office) => (
              <div className="officeCard" key={office.city}>

                <div className="officeImage">
                  <Image
                    src={office.image}
                    alt={`${office.city} office location`}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
                  />

                  <span className="officeBadge">
                    {office.type}
                  </span>
                </div>

                <div className="officeContent">
                  <h3>{office.city}</h3>

                  <div className="officeInfo">
                    <div className="infoRow">
                      <MapPin size={13} />
                      <span>{office.address}</span>
                    </div>

                    <div className="infoRow">
                      <Clock size={13} />
                      <span>{office.hours}</span>
                    </div>

                    <div className="infoRow">
                      <Phone size={13} />
                      <span>{office.phone}</span>
                    </div>

                    <div className="infoRow">
                      <Mail size={13} />
                      <span>Contact our office</span>
                    </div>
                  </div>

                  <div className="officeButtons">
                    <a
                      className="mapButton"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        office.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View On Maps <MapPin size={11} />
                    </a>

                    <a className="bookButton" href="#contact">
                      Book Appointment
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM STATISTICS */}
          <div className="statsBanner">

            {stats.map(({ number, label, description, Icon }) => (
              <div className="statItem" key={label}>
                <Icon className="statIcon" size={35} />

                <div className="statText">
                  <strong>{number}</strong>
                  <span>{label}</span>
                  <small>{description}</small>
                </div>
              </div>
            ))}

            <div className="statItem presenceItem">
              <MapPinned className="statIcon" size={35} />

              <div className="statText">
                <strong className="presenceTitle">
                  Pan India Presence
                </strong>
                <span>Strong footprint. Local expertise.</span>
                <small>National reach.</small>
              </div>
            </div>

          </div>
        </div>
      </section>

      <style jsx>{`
        .presenceSection {
          width: 100%;
          background: #ffffff;
          padding: 75px 6%;
          color: #171717;
        }

        .presenceContainer {
          max-width: 1250px;
          margin: 0 auto;
        }

        /* HEADER */

        .presenceHeader {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 40px;
          margin-bottom: 25px;
        }

        .headingLeft {
          flex: 1;
        }

        .eyebrow {
          display: block;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.7px;
          color: #d52d58;
          margin-bottom: 12px;
        }

        .headingLeft h2 {
          font-size: 25px;
          font-weight: 600;
          line-height: 1.35;
          margin: 0;
        }

        .headingDescription {
          flex: 1.1;
          max-width: 440px;
          font-size: 12px;
          line-height: 1.8;
          color: #888888;
          margin: 0;
        }

        /* OFFICE GRID */

        .officeGrid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
        }

        .officeCard {
          background: #ffffff;
          border: 1px solid #e8e8e8;
          border-radius: 9px;
          overflow: hidden;
          box-shadow: 0 3px 9px rgba(0, 0, 0, 0.09);
          transition: transform 0.25s, box-shadow 0.25s;
        }

        .officeCard:hover {
          transform: translateY(-4px);
          box-shadow: 0 7px 18px rgba(0, 0, 0, 0.12);
        }

        /* IMAGE */

        .officeImage {
          position: relative;
          height: 130px;
          overflow: hidden;
          background: #eeeeee;
        }

        .officeImage :global(img) {
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .officeCard:hover .officeImage :global(img) {
          transform: scale(1.05);
        }

        .officeBadge {
          position: absolute;
          top: 10px;
          left: 9px;
          z-index: 2;
          background: #d52d58;
          color: white;
          padding: 6px 10px;
          border-radius: 4px;
          font-size: 9px;
          font-weight: 600;
        }

        /* CARD CONTENT */

        .officeContent {
          padding: 12px 11px 10px;
        }

        .officeContent h3 {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 12px;
          color: #202020;
        }

        .officeInfo {
          display: flex;
          flex-direction: column;
          gap: 9px;
          min-height: 105px;
        }

        .infoRow {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          color: #696969;
          font-size: 9px;
          line-height: 1.5;
        }

        .infoRow :global(svg) {
          flex-shrink: 0;
          color: #111111;
          margin-top: 1px;
        }

        /* BUTTONS */

        .officeButtons {
          display: flex;
          gap: 5px;
          margin-top: 12px;
        }

        .mapButton,
        .bookButton {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          text-decoration: none;
          padding: 9px 5px;
          border-radius: 3px;
          font-size: 9px;
          font-weight: 500;
          white-space: nowrap;
          transition: 0.2s;
        }

        .mapButton {
          flex: 1;
          background: #ffffff;
          color: #222222;
          border: 1px solid #dddddd;
        }

        .mapButton:hover {
          background: #f4f4f4;
        }

        .bookButton {
          flex: 1.15;
          background: #d52d58;
          color: #ffffff;
          border: 1px solid #d52d58;
        }

        .bookButton:hover {
          background: #b91f47;
        }

        /* STATISTICS BANNER */

        .statsBanner {
          margin-top: 23px;
          padding: 23px 20px;
          border-radius: 9px;
          background: linear-gradient(
            110deg,
            #26000e 0%,
            #710d2d 55%,
            #25000e 100%
          );
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          color: white;
        }

        .statItem {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          padding: 0 13px;
          border-right: 1px solid rgba(255, 255, 255, 0.55);
          min-width: 0;
        }

        .statItem:last-child {
          border-right: none;
        }

        .statIcon {
          flex-shrink: 0;
          color: #ffffff;
        }

        .statText {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .statText strong {
          font-size: 25px;
          line-height: 1.1;
          font-weight: 600;
        }

        .statText span {
          font-size: 10px;
          font-weight: 500;
        }

        .statText small {
          font-size: 8px;
          line-height: 1.5;
          color: #e1cbd1;
        }

        .statText .presenceTitle {
          font-size: 13px;
          line-height: 1.4;
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .officeGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .officeImage {
            height: 170px;
          }

          .officeInfo {
            min-height: auto;
          }

          .statsBanner {
            grid-template-columns: repeat(2, 1fr);
            row-gap: 25px;
          }

          .statItem:nth-child(2) {
            border-right: none;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .presenceSection {
            padding: 55px 18px;
          }

          .presenceHeader {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .headingLeft h2 {
            font-size: 23px;
          }

          .headingDescription {
            font-size: 11px;
          }

          .officeGrid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .officeImage {
            height: 190px;
          }

          .officeContent {
            padding: 15px;
          }

          .officeContent h3 {
            font-size: 17px;
          }

          .infoRow {
            font-size: 11px;
          }

          .officeInfo {
            gap: 11px;
            min-height: auto;
          }

          .officeButtons {
            margin-top: 16px;
          }

          .mapButton,
          .bookButton {
            padding: 11px 7px;
            font-size: 10px;
          }

          .statsBanner {
            grid-template-columns: 1fr;
            gap: 0;
            padding: 10px 18px;
          }

          .statItem {
            justify-content: flex-start;
            padding: 17px 8px;
            border-right: none;
            border-bottom: 1px solid rgba(255, 255, 255, 0.35);
          }

          .statItem:last-child {
            border-bottom: none;
          }

          .statText strong {
            font-size: 23px;
          }
        }
      `}</style>
    </>
  );
}
