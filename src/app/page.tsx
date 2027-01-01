import type { Metadata } from "next";
import Nav from "@/components/shared/Nav/Nav";
import styles from "./page.module.css";
import Heroii from "@/components/HomePage/Heroii/Heroii";
import JournalPreview from "@/components/HomePage/JournalPreview/JournalPreview";
import Faq, { type FaqItem } from "@/components/HomePage/Faq/Faq";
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

// The Booking Tool's questions. (The Faq component's own list is the old
// home page's; other pages pass theirs in the same way.)
const homeFaqs: FaqItem[] = [
  {
    id: 1,
    question: "Do I need a website?",
    answer: "No. Your booking page lives at its own link.",
  },
  {
    id: 2,
    question: "Can I use it on the website I already have?",
    answer:
      "Yes. Make your link the “Book now” button, or paste one line of code to show the booking form on your own page.",
  },
  {
    id: 3,
    question: "How do I get paid?",
    answer:
      "Card payments go to your own Stripe account, and Stripe sends the money to your bank. If your Stripe account is new, Stripe usually holds the first payout for 7 to 14 days. After that, payouts follow your Stripe schedule.",
  },
  {
    id: 4,
    question: "What does it cost?",
    answer:
      "$79 a month after your 30 free days. We take nothing per ride. Stripe charges its own card processing fee on each payment.",
  },
  {
    id: 5,
    question: "Do I have to accept every booking?",
    answer:
      "No. Each request waits for your OK, and the rider’s card is charged only when you approve it.",
  },
  {
    id: 6,
    question: "Can I take a deposit?",
    answer:
      "Yes. You choose whether riders pay a deposit or the full fare when they book.",
  },
];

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
      <Faq faqs={homeFaqs} heading='Questions Operators Ask' />
      {/* <FinalCta /> */}
      <FinalCtaii />
      <Footer />
    </main>
  );
}
