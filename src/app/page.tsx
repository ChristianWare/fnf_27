import type { Metadata } from "next";
import Nav from "@/components/shared/Nav/Nav";
import styles from "./page.module.css";
import Heroii from "@/components/HomePage/Heroii/Heroii";
import JournalPreview from "@/components/HomePage/JournalPreview/JournalPreview";
import Faq from "@/components/HomePage/Faq/Faq";
import Footer from "@/components/shared/Footer/Footer";
import OneLink from "@/components/HomePage/OneLink/OneLink";
import ThreeSteps from "@/components/HomePage/ThreeSteps/ThreeSteps";
import BookingDemo from "@/components/HomePage/BookingDemo/BookingDemo";
import CostingRides from "@/components/HomePage/CostingRides/CostingRides";
import BookingPricing from "@/components/HomePage/BookingPricing/BookingPricing";
import WhoItsFor from "@/components/HomePage/WhoItsFor/WhoItsFor";
import AuthorBio from "@/components/AboutPage/AuthorBio/AuthorBio";
import WebsitesStrip from "@/components/HomePage/WebsitesStrip/WebsitesStrip";
import FinalCtaii from "@/components/HomePage/FinalCtaii/FinalCtaii";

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
      <Heroii />
      <OneLink />
      <ThreeSteps />
      <BookingDemo />
      <WhoItsFor />
      <BookingPricing />
      <CostingRides />
      <AuthorBio home />
      <WebsitesStrip />
      <JournalPreview />
      <Faq />
      {/* <FinalCta /> */}
      <FinalCtaii />
      <Footer />
    </main>
  );
}
