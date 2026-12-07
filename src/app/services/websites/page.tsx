import type { Metadata } from "next";
import styles from "../../page.module.css";
import Nav from "@/components/shared/Nav/Nav";
import WebsitesHero from "@/components/WebsitesPage/WebsitesHero/WebsitesHero";
import FeatureMarquee from "@/components/HomePage/FeatureMarquee/FeatureMarquee";
import PlanIncludes from "@/components/WebsitesPage/PlanIncludes/PlanIncludes";
import PageMap from "@/components/WebsitesPage/PageMap/PageMap";
import TemplateVsCustom from "@/components/WebsitesPage/TemplateVsCustom/TemplateVsCustom";
import LimoSeo from "@/components/WebsitesPage/LimoSeo/LimoSeo";
import BuildProcess from "@/components/WebsitesPage/BuildProcess/BuildProcess";
import WebsitesCaseStudy from "@/components/WebsitesPage/WebsitesCaseStudy/WebsitesCaseStudy";
import WebsitesPricing from "@/components/WebsitesPage/WebsitesPricing/WebsitesPricing";
import Faq, { type FaqItem } from "@/components/HomePage/Faq/Faq";
import ProofBand from "@/components/shared/ProofBand/ProofBand";
import LiveDemos from "@/components/shared/LiveDemos/LiveDemos";
import WhatWeDont from "@/components/WebsitesPage/WhatWeDont/WhatWeDont";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import Footer from "@/components/shared/Footer/Footer";
import JsonLd from "@/components/shared/JsonLd/JsonLd";
import { breadcrumbs, websiteService } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute:
      "Limo Website Design for Black Car & Chauffeur Companies | Fonts & Footers",
  },
  description:
    "A custom website built for the searches your riders make, with a page for every airport, route and city you serve. From $199/mo plus a one-time $500 setup.",
  alternates: { canonical: "/services/websites" },
};

const websiteFaqs: FaqItem[] = [
  {
    id: 9,
    question: "How much does a limo website cost?",
    answer:
      "A website is $199 a month plus a one-time $500 setup, with hosting, security and edits included. Website + Booking is $249 a month and adds online booking and card payments for an owner who drives. The Full Platform is $499 a month and adds dispatch, driver portals and the leads tool. There's no long-term contract on any of them.",
  },
  {
    id: 10,
    question: "Can my website take bookings?",
    answer:
      "Yes, on every plan. On the $199 Website plan, the book buttons go to the booking software you already use, like Limo Anywhere or Moovs. On Website + Booking and the Full Platform, riders book and pay right on your site, with no per-booking fees, and the trip lands in your own dashboard.",
  },
  {
    id: 11,
    question: "I drive myself and have no booking software. Which plan?",
    answer:
      "Website + Booking, at $249 a month. Riders see the price, book and pay by card on your site at any hour. You get an alert the moment they do, booked times block themselves so a car is never booked twice, and you can add the rides you take by phone. It's built for one or two vehicles. When you hire a driver, you move to the Full Platform with no rebuild.",
  },
  {
    id: 1,
    question: "How long does a site take?",
    answer:
      "Most sites launch within 3 weeks. It starts with a 20-minute call, then the page map, then the build. You review the site on a private link before anything goes live.",
  },
  {
    id: 2,
    question: "Do I need the Full Platform to get a website?",
    answer:
      "No. The Website plan is $199/mo plus a one-time $500 setup, and it's the same custom site: the page map, the SEO foundation, hosting and edits. It links to the booking software you already use. If you have no booking software, Website + Booking at $249/mo puts booking on the site itself.",
  },
  {
    id: 3,
    question: "Can I keep Limo Anywhere or Moovs?",
    answer:
      "Yes. On the Website plan your site links to your current booking software, so nothing changes about how you take bookings. If you move to the Full Platform later, your own booking system replaces it, with no rebuild.",
  },
  {
    id: 4,
    question: "Who writes the pages?",
    answer:
      "We do. The page map comes from the searches riders make in your market: your airports, routes, cities, services and fleet. Each page is written about that place or service, and you review every one before launch.",
  },
  {
    id: 5,
    question: "What does the $500 setup cover?",
    answer:
      "Building your site: the design, the page map for your airports, routes and cities, your fleet and services pages, and, on the plans with booking, setting it up with your vehicles and rates.",
  },
  {
    id: 6,
    question: "What's included after launch?",
    answer:
      "Hosting, security and edits, and new pages as you add cities, routes or vehicles. Send the change and it gets made. There's no ticket queue.",
  },
  {
    id: 7,
    question: "Who owns the domain and the content?",
    answer:
      "You do. Your domain stays registered to you, and the pages are written for your company. If you ever leave, your domain, your phone number and your customer data stay yours.",
  },
  {
    id: 8,
    question: "How soon will the new site rank?",
    answer:
      "New pages usually start showing up within a few months, and rankings keep building from there. Your Google Business Profile and reviews move the needle too.",
  },
];

export default function WebsitesPage() {
  return (
    <main className={styles.container}>
      <JsonLd
        data={[
          websiteService,
          breadcrumbs([
            { name: "Services", path: "/services" },
            { name: "Websites", path: "/services/websites" },
          ]),
        ]}
      />
      <Nav />
      <WebsitesHero />
      <FeatureMarquee />
      <ProofBand />
      <PlanIncludes />
      <PageMap />
      <TemplateVsCustom />
      <LimoSeo />
      <BuildProcess />
      <WebsitesCaseStudy />
      <LiveDemos />
      <WhatWeDont />
      <WebsitesPricing />
      <Faq faqs={websiteFaqs} heading='Website Questions' />
      <FinalCta />
      <Footer />
    </main>
  );
}
