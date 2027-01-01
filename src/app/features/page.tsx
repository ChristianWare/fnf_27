// A placeholder for the Booking Tool's features page, so the "See all
// features" buttons have somewhere to go. It's kept out of search results
// until the real page is written.

import type { Metadata } from "next";
import styles from "../page.module.css";
import local from "./features.module.css";
import Nav from "@/components/shared/Nav/Nav";
import Footer from "@/components/shared/Footer/Footer";
import LayoutWrapper from "@/components/shared/LayoutWrapper";

export const metadata: Metadata = {
  title: "Features",
  alternates: { canonical: "/features" },
  robots: { index: false, follow: true },
};

export default function FeaturesPage() {
  return (
    <main className={styles.container}>
      <Nav />
      <section className={local.container}>
        <LayoutWrapper>
          <h1>Features page here</h1>
        </LayoutWrapper>
      </section>
      <Footer />
    </main>
  );
}
