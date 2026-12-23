
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Sparkles,
} from "lucide-react";

export default function OurInvest() {
  const [activeTab, setActiveTab] = useState("Buy");
  const [propertyType, setPropertyType] = useState("Residential");
  const [location, setLocation] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!location.trim()) {
      alert("Please enter a location, project or builder name.");
      return;
    }

    alert(
      `${activeTab} ${propertyType} properties in ${location}`
    );
  };

  return (
    <>
      <section className="heroSection">

        {/* BACKGROUND IMAGE */}
        <div className="heroBackground">
          <Image
            src="/images/hero-meeting.jpg"
            alt="InvestoXpert real estate consultation"
            fill
            priority
            sizes="100vw"
          />
        </div>

        <div className="heroOverlay" />

        <div className="heroContent">

          {/* HEADER */}
          <header className="heroHeader">

            <Link href="/" className="brandLogo">
              <div className="brandMark">
                <span className="markOne" />
                <span className="markTwo" />
                <span className="markThree" />
                <span className="markFour" />
              </div>

              <div className="brandText">
                <strong>
                  INVESTO
                  <br />
                  XPERT
                </strong>
                <small>Redefining Realty</small>
              </div>
            </Link>

            <a href="#contact" className="contactButton">
              Contact Us
            </a>

          </header>

          {/* HERO TEXT */}
          <div className="heroText">

            <span className="heroSubtitle">
              TRUSTED BY 10,000+ PROPERTY BUYERS
            </span>

            <h1>India&apos;s</h1>

            <h2>
              <span>#1</span> Real Estate Partner
            </h2>

            <p>
              We don&apos;t just help you find a property. From
              identifying high-potential opportunities to
              supporting you beyond the purchase, InvestoXpert
              brings the expertise needed to help you invest
              with confidence all across India.
            </p>

          </div>

          {/* PROPERTY SEARCH */}
          <div className="searchWrapper">

            <div className="searchTabs">
              {["Buy", "Rent", "AI"].map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "activeTab" : ""}
                  onClick={() => setActiveTab(tab)}
                  type="button"
                >
                  {tab}
                  {tab === "AI" && (
                    <Sparkles size={15} />
                  )}
                </button>
              ))}
            </div>

            <form className="searchForm" onSubmit={handleSearch}>

              {/* PROPERTY TYPE */}
              <div className="propertyType">
                <label>Type</label>

                <div className="selectWrapper">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                  >
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Plots</option>
                    <option>Luxury Properties</option>
                  </select>

                  <ChevronDown size={18} />
                </div>
              </div>

              {/* LOCATION SEARCH */}
              <div className="locationSearch">
                <label>Where</label>

                <div className="locationInput">
                  <Search size={18} />

                  <input
                    type="text"
                    placeholder={
                      activeTab === "AI"
                        ? "Describe your dream property..."
                        : "Search by location, project, builder, PIN code..."
                    }
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />

                  {activeTab === "AI" && (
                    <Sparkles size={18} className="aiIcon" />
                  )}
                </div>
              </div>

              {/* SEARCH BUTTON */}
              <button type="submit" className="browseButton">
                Browse Properties
              </button>

            </form>
          </div>

        </div>
      </section>

      {/* TRUSTED DEVELOPERS */}
      <section className="developerSection">
        <div className="developerContainer">

          <div className="developerHeading">
            OUR TRUSTED
            <br />
            DEVELOPERS
          </div>

          <div className="developerDivider" />

          <div className="developerLogo palm">
            <span>◉</span>
            PALM
            <small>OLYMPIA</small>
          </div>

          <div className="developerLogo m3m">
            M3M
            <small>GROUP</small>
          </div>

          <div className="developerLogo lodha">
            LODHA
          </div>

          <div className="developerLogo dlf">
            DLF
          </div>

          <div className="developerLogo sobha">
            SOBHA
            <small>REALTY</small>
          </div>

          <div className="developerLogo omaxe">
            OMAXE
            <small>Building Dreams</small>
          </div>

          <div className="developerLogo emaar">
            EMAAR
            <small>INDIA</small>
          </div>

          <div className="moreDevelopers">
            & 50+ More
          </div>

        </div>
      </section>

      <style jsx>{`
        /* HERO SECTION */

        .heroSection {
          position: relative;
          width: 100%;
          min-height: 730px;
          overflow: hidden;
          background: #090909;
          border: 3px solid #e5c52e;
          border-bottom: none;
          color: #ffffff;
        }

        .heroBackground {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .heroBackground :global(img) {
          object-fit: cover;
          object-position: center;
        }

        .heroOverlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            90deg,
            rgba(0, 0, 0, 1) 0%,
            rgba(0, 0, 0, 0.96) 19%,
            rgba(0, 0, 0, 0.75) 39%,
            rgba(0, 0, 0, 0.12) 72%,
            rgba(0, 0, 0, 0.05) 100%
          );
        }

        .heroContent {
          position: relative;
          z-index: 2;
          max-width: 1250px;
          margin: 0 auto;
          min-height: 730px;
          padding: 25px 7%;
        }

        /* HEADER */

        .heroHeader {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brandLogo {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #ffffff;
          text-decoration: none;
        }

        .brandMark {
          position: relative;
          width: 29px;
          height: 34px;
        }

        .brandMark span {
          position: absolute;
          width: 15px;
          height: 15px;
          transform: rotate(45deg);
          border-radius: 2px;
        }

        .markOne {
          background: #00a9c7;
          left: 0;
          top: 1px;
        }

        .markTwo {
          background: #f1cf22;
          right: 0;
          top: 1px;
        }

        .markThree {
          background: #e62a57;
          left: 0;
          bottom: 1px;
        }

        .markFour {
          background: #21a77c;
          right: 0;
          bottom: 1px;
        }

        .brandText {
          display: flex;
          flex-direction: column;
        }

        .brandText strong {
          font-size: 17px;
          font-weight: 900;
          line-height: 0.9;
          letter-spacing: -0.5px;
        }

        .brandText small {
          font-size: 7px;
          font-style: italic;
          margin-top: 5px;
          color: #dddddd;
        }

        .contactButton {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          color: #222222;
          text-decoration: none;
          padding: 17px 27px;
          border-radius: 40px;
          font-size: 13px;
          transition: 0.25s;
        }

        .contactButton:hover {
          background: #e7e7e7;
        }

        /* HERO TEXT */

        .heroText {
          margin-top: 85px;
          max-width: 460px;
        }

        .heroSubtitle {
          display: block;
          font-size: 19px;
          font-weight: 500;
          letter-spacing: 0.3px;
          margin-bottom: 10px;
        }

        .heroText h1 {
          font-size: clamp(65px, 7vw, 88px);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -4px;
          margin: 0;
        }

        .heroText h2 {
          font-size: 25px;
          font-weight: 700;
          margin: 0 0 17px;
        }

        .heroText h2 span {
          color: #ec2454;
        }

        .heroText p {
          font-size: 15px;
          line-height: 1.65;
          color: #eeeeee;
          max-width: 390px;
          margin: 0;
        }

        /* SEARCH WRAPPER */

        .searchWrapper {
          position: absolute;
          left: 7%;
          bottom: 75px;
          width: min(800px, 86%);
        }

        .searchTabs {
          display: flex;
          width: 355px;
          height: 49px;
          overflow: hidden;
          border-radius: 7px 7px 0 0;
          background: rgba(40, 40, 40, 0.8);
        }

        .searchTabs button {
          flex: 1;
          border: none;
          color: #eeeeee;
          background: rgba(255, 255, 255, 0.1);
          font-size: 15px;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          transition: 0.2s;
        }

        .searchTabs button.activeTab {
          background: #888888;
          color: #ffffff;
        }

        .searchTabs button:hover {
          background: #777777;
        }

        /* SEARCH FORM */

        .searchForm {
          display: flex;
          align-items: center;
          background: #ffffff;
          color: #222222;
          border-radius: 0 7px 7px 7px;
          min-height: 114px;
          padding: 20px 21px;
          gap: 24px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        }

        .propertyType {
          width: 180px;
          flex-shrink: 0;
          padding-right: 22px;
          border-right: 1px solid #eeeeee;
        }

        .searchForm label {
          display: block;
          font-size: 15px;
          color: #777777;
          margin-bottom: 9px;
        }

        .selectWrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .selectWrapper select {
          width: 100%;
          border: none;
          outline: none;
          appearance: none;
          background: transparent;
          color: #333333;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
        }

        .selectWrapper svg {
          flex-shrink: 0;
        }

        .locationSearch {
          flex: 1;
          min-width: 0;
        }

        .locationInput {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .locationInput svg {
          color: #777777;
          flex-shrink: 0;
        }

        .locationInput input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          font-size: 11px;
          color: #333333;
          background: transparent;
        }

        .locationInput input::placeholder {
          color: #999999;
        }

        .locationInput .aiIcon {
          color: #777777;
        }

        .browseButton {
          flex-shrink: 0;
          padding: 19px 23px;
          min-width: 185px;
          border: none;
          border-radius: 5px;
          background: #e91e50;
          color: #ffffff;
          font-size: 14px;
          cursor: pointer;
          transition: 0.25s;
        }

        .browseButton:hover {
          background: #c91642;
        }

        /* TRUSTED DEVELOPERS */

        .developerSection {
          width: 100%;
          background: #ffffff;
          padding: 25px 6%;
          border-left: 3px solid #e5c52e;
          border-right: 3px solid #e5c52e;
        }

        .developerContainer {
          max-width: 1250px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 23px;
        }

        .developerHeading {
          font-size: 9px;
          line-height: 1.5;
          color: #333333;
          min-width: 95px;
        }

        .developerDivider {
          height: 38px;
          width: 1px;
          background: #bbbbbb;
        }

        .developerLogo {
          color: #222222;
          font-size: 21px;
          font-weight: 800;
          text-align: center;
          white-space: nowrap;
          line-height: 1;
        }

        .developerLogo small {
          display: block;
          font-size: 7px;
          font-weight: 500;
          letter-spacing: 0.4px;
          margin-top: 4px;
        }

        .palm {
          font-family: Georgia, serif;
          font-size: 13px;
        }

        .palm span {
          color: #a98a42;
          font-size: 23px;
        }

        .m3m {
          color: #258b55;
          font-size: 25px;
        }

        .lodha {
          font-family: Georgia, serif;
          letter-spacing: 2px;
          font-size: 20px;
        }

        .dlf {
          font-style: italic;
          font-size: 23px;
        }

        .sobha {
          font-family: Georgia, serif;
          font-weight: 400;
          letter-spacing: 2px;
          font-size: 18px;
        }

        .omaxe {
          background: #e01c46;
          color: #ffffff;
          padding: 5px 8px;
          font-size: 16px;
        }

        .emaar {
          font-family: Georgia, serif;
          font-size: 18px;
          font-weight: 400;
        }

        .moreDevelopers {
          border: 1px solid #aaaaaa;
          border-radius: 6px;
          padding: 10px 13px;
          font-size: 10px;
          white-space: nowrap;
          color: #333333;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .heroSection,
          .heroContent {
            min-height: 720px;
          }

          .heroText {
            margin-top: 95px;
          }

          .heroText p {
            max-width: 350px;
          }

          .searchWrapper {
            width: 90%;
          }

          .searchForm {
            gap: 15px;
          }

          .propertyType {
            width: 145px;
          }

          .browseButton {
            min-width: 150px;
            padding: 17px 12px;
          }

          .developerContainer {
            flex-wrap: wrap;
            justify-content: center;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .heroSection {
            min-height: 850px;
          }

          .heroContent {
            min-height: 850px;
            padding: 20px;
          }

          .heroBackground :global(img) {
            object-position: 62% center;
          }

          .heroOverlay {
            background: linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.92),
              rgba(0, 0, 0, 0.65)
            );
          }

          .contactButton {
            padding: 12px 17px;
            font-size: 11px;
          }

          .heroText {
            margin-top: 85px;
            max-width: 100%;
          }

          .heroSubtitle {
            font-size: 13px;
          }

          .heroText h1 {
            font-size: 67px;
          }

          .heroText h2 {
            font-size: 20px;
          }

          .heroText p {
            font-size: 13px;
            max-width: 340px;
          }

          .searchWrapper {
            left: 20px;
            bottom: 35px;
            width: calc(100% - 40px);
          }

          .searchTabs {
            width: 100%;
            height: 45px;
          }

          .searchForm {
            flex-direction: column;
            align-items: stretch;
            padding: 20px;
            gap: 17px;
          }

          .propertyType {
            width: 100%;
            padding: 0 0 13px;
            border-right: none;
            border-bottom: 1px solid #eeeeee;
          }

          .locationSearch {
            width: 100%;
          }

          .locationInput input {
            font-size: 11px;
          }

          .browseButton {
            width: 100%;
            padding: 16px;
          }

          .developerSection {
            padding: 25px 15px;
          }

          .developerContainer {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 23px 12px;
            text-align: center;
          }

          .developerHeading {
            grid-column: span 3;
          }

          .developerDivider {
            display: none;
          }

          .developerLogo {
            font-size: 18px;
          }

          .moreDevelopers {
            grid-column: span 3;
            justify-self: center;
          }
        }
      `}</style>
    </>
  );
}
