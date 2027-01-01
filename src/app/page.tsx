import type { Metadata } from "next";
import Nav from "@/components/shared/Nav/Nav";
import styles from "./page.module.css";
import Hero from "@/components/HomePage/Hero/Hero";
import Heroii from "@/components/HomePage/Heroii/Heroii";
import ProofStrip from "@/components/HomePage/ProofStrip/ProofStrip";
import OnePrice from "@/components/HomePage/OnePrice/OnePrice";
import LiveDemos from "@/components/shared/LiveDemos/LiveDemos";
// import AboutUsIntro from "@/components/HomePage/AboutUsIntro/AboutUsIntro";
import Problems from "@/components/HomePage/Problems/Problems";
import HowItWorks from "@/components/HomePage/HowItWorks/HowItWorks";
import FeatureMarquee from "@/components/HomePage/FeatureMarquee/FeatureMarquee";
import NierCaseStudy from "@/components/HomePage/NierCaseStudy/NierCaseStudy";
import LeadsTool from "@/components/HomePage/LeadsTool/LeadsTool";
import WhatItFinds from "@/components/LeadsPage/WhatItFinds/WhatItFinds";
import TrafficTimeline from "@/components/HomePage/TrafficTimeline/TrafficTimeline";
import WhoDoesWhat from "@/components/HomePage/WhoDoesWhat/WhoDoesWhat";
import BookingFeatures from "@/components/HomePage/BookingFeatures/BookingFeatures";
import Pricing from "@/components/HomePage/Pricing/Pricing";
import JournalPreview from "@/components/HomePage/JournalPreview/JournalPreview";
import Faq from "@/components/HomePage/Faq/Faq";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import Footer from "@/components/shared/Footer/Footer";
import Process from "@/components/AboutPage/Process/Process";
import OneLink from "@/components/HomePage/OneLink/OneLink";
import ThreeSteps from "@/components/HomePage/ThreeSteps/ThreeSteps";
import WhatWeDo from "@/components/ServicesPage/WhatWeDo/WhatWeDo";
import ComparePlans from "@/components/PricingPage/ComparePlans/ComparePlans";
import BuildProcess from "@/components/WebsitesPage/BuildProcess/BuildProcess";
import PageMap from "@/components/WebsitesPage/PageMap/PageMap";
import BookingDemo from "@/components/HomePage/BookingDemo/BookingDemo";
import CostingRides from "@/components/HomePage/CostingRides/CostingRides";
import BookingPricing from "@/components/HomePage/BookingPricing/BookingPricing";
import WhoItsFor from "@/components/HomePage/WhoItsFor/WhoItsFor";
import AuthorBio from "@/components/AboutPage/AuthorBio/AuthorBio";
import WebsitesStrip from "@/components/HomePage/WebsitesStrip/WebsitesStrip";

export const metadata: Metadata = {
  title: {
    absolute:
      "Limo Software, Websites & Leads for Black Car Operators | Fonts & Footers",
  },
  description:
    "Limo booking and dispatch software, websites and leads built only for black car and limo operators. Get found on Google, take bookings with no per-booking fees, and win accounts.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className={styles.container}>
      <Nav />
      {/* <Hero /> */}
      <Heroii />
      <OneLink />
      <ThreeSteps />
      <BookingDemo />
      <BookingPricing />
      <WhoItsFor />
      <AuthorBio home />
      <WebsitesStrip />
      <CostingRides />
      <ProofStrip />
      <WhatWeDo />
      {/* <OnePrice /> */}
      {/* <AboutUsIntro /> */}
      <Problems />
      {/* <HowItWorks /> */}
      <FeatureMarquee />
      <NierCaseStudy />
      <PageMap />
      {/* <LiveDemos /> */}
      {/* <LeadsTool /> */}
      <TrafficTimeline />
      <WhatItFinds home />
      {/* <BookingFeatures /> */}
      <WhoDoesWhat />
      <BuildProcess />
      {/* <Process /> */}
      <Pricing />
      {/* <ComparePlans /> */}
      <JournalPreview />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
