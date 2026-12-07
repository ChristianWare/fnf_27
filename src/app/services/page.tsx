import type { Metadata } from "next";
import styles from "../page.module.css";
import Nav from "@/components/shared/Nav/Nav";
import ServicesHero from "@/components/ServicesPage/ServicesHero/ServicesHero";
import FeatureMarquee from "@/components/HomePage/FeatureMarquee/FeatureMarquee";
import WhichOne from "@/components/ServicesPage/WhichOne/WhichOne";
import WhatWeDo from "@/components/ServicesPage/WhatWeDo/WhatWeDo";
import Faq, { type FaqItem } from "@/components/HomePage/Faq/Faq";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import Footer from "@/components/shared/Footer/Footer";
import JsonLd from "@/components/shared/JsonLd/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import ComparePlans from "@/components/PricingPage/ComparePlans/ComparePlans";
import PlanDetails from "@/components/PricingPage/PlanDetails/PlanDetails";
import HowItWorks from "@/components/HomePage/HowItWorks/HowItWorks";

export const metadata: Metadata = {
  title: {
    absolute: "Services for Black Car & Limo Operators | Fonts & Footers",
  },
  description:
    "Websites, booking software and leads for limo and black car companies. Find the one that fixes your problem, with the price on every plan.",
  alternates: { canonical: "/services" },
};

const servicesFaqs: FaqItem[] = [
  {
    id: 1,
    question: "Which service should I start with?",
    answer:
      "Start with the problem you have. If you're nowhere on Google, that's the website. If clients can't book online, that's Website + Booking if you drive yourself, or the Full Platform if you run drivers. If business is slow, that's the leads tool. Not sure? Book a 20-minute call and we'll look at your site and your Google listing together.",
  },
  {
    id: 2,
    question: "Do I have to buy everything?",
    answer:
      "No. Each service works on its own. The leads tool is $125/mo by itself, a website is $199/mo with the booking software you already use, and Website + Booking is $249/mo with booking built in. The Full Platform at $499/mo is the only plan that bundles everything: your website, booking and dispatch, and the leads tool.",
  },
  {
    id: 3,
    question:
      "What's the difference between the three website plans?",
    answer:
      "All three get you the same custom website with an SEO foundation, hosting and edits. Website links to the booking software you already use. Website + Booking puts booking and card payments on the site itself, for an owner who drives one or two vehicles. The Full Platform adds dispatch, driver and admin portals and flight tracking for a fleet with drivers, and it includes the leads tool.",
  },
  {
    id: 4,
    question: "Can I keep Limo Anywhere or Moovs?",
    answer:
      "Yes. With the Website plan, your site links to the software you already use, so nothing changes about how you take bookings. If you ever want to move to your own booking system, you can upgrade with no rebuild.",
  },
  {
    id: 5,
    question: "How does the free leads tool work?",
    answer:
      "You get 30 days free, no card. It finds hotels, wedding and event venues, corporate travel managers and funeral homes in your market, plus upcoming events from Eventbrite, convention centers and city calendars. Every lead comes with the decision-maker's contact and an outreach script written for that business.",
  },
  {
    id: 6,
    question: "I drive myself. Do I need the Full Platform to take bookings?",
    answer:
      "No. Website + Booking at $249/mo lets riders see the price, book and pay on your site at any hour. You get an alert the moment they do, and a booked time can't be booked twice. The Full Platform is for when you have drivers to dispatch.",
  },
  {
    id: 7,
    question: "How long does it take to launch?",
    answer:
      "Most sites launch within 3 weeks. The leads tool works right away.",
  },
  {
    id: 8,
    question: "Are there per-booking fees?",
    answer:
      "No, on any plan. Card payments run through your own Stripe account at Stripe's standard rates.",
  },
];

export default function ServicesPage() {
  return (
    <main className={styles.container}>
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <Nav />
      <ServicesHero />
      <FeatureMarquee />
      <WhichOne />
      {/* <WhatWeDo /> */}
      <HowItWorks />
      <ComparePlans />
      <PlanDetails />
      <Faq faqs={servicesFaqs} heading='Service Questions' />
      <FinalCta />
      <Footer />
    </main>
  );
}
