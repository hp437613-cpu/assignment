import Header from "../components/Header";
import FeaturedProperties from "../components/FeaturedProperties";
import ExploreMarket from "../components/ExploreMarket";
import MarketIntelligence from "../components/MarketIntelligence";
import AwardRecognition from "../components/AwardRecognition";
import Consultation from "../components/Consultation";
import WhyInvestoXpert from "@/components/WhyInvestoXpert";
import HomePage from "@/components/OurInvest";
import OurPresence from "@/components/OurPresence";
import Testimonials from "@/components/Testimonials";
import PastEvents from "@/components/PastEvents";
import Values from "@/components/Values";
import ConnectSection from "@/components/ConnectSection";
import FAQSection from "@/components/FAQSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="site-main">
      {/* Main hero and property search */}
      <Header />

      {/* Property discovery */}
      <FeaturedProperties />
      <ExploreMarket />
      <MarketIntelligence />
      <AwardRecognition />
      <Consultation />
      <WhyInvestoXpert />

      {/* How InvestoXpert supports buyers */}
      <HomePage />
      <OurPresence />
      <Testimonials />
      <PastEvents />
      <Values />
      <ConnectSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
