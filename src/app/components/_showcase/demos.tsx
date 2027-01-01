// How each component is drawn on /components, by its file inside
// src/components.
//
//   draw    what to put on the page. Most need nothing; a few are handed
//           the same things their own page hands them.
//   pad     a small piece (a button, a form): give it some room around it.
//   dark    a small piece made for a dark background.
//   sample  it's showing saved sample or made-up data, and says so.
//   note    why it isn't drawn, in words.
//
// A component with no line here still gets its label. If it sits inside
// another component, the label says which one; the two app folders (Admin
// and Dashboard) say they need a signed-in account.
//
// A new section with no props: import it and add one line.

import type { ReactNode } from "react";
import AboutPage_AboutHero from "@/components/AboutPage/AboutHero/AboutHero";
import AboutPage_AboutStory from "@/components/AboutPage/AboutStory/AboutStory";
import AboutPage_AuthorBio from "@/components/AboutPage/AuthorBio/AuthorBio";
import AboutPage_HowIWork from "@/components/AboutPage/HowIWork/HowIWork";
import AboutPage_Principles from "@/components/AboutPage/Principles/Principles";
import AboutPage_Process from "@/components/AboutPage/Process/Process";
import AboutPage_WhyOneIndustry from "@/components/AboutPage/WhyOneIndustry/WhyOneIndustry";
import AuditPage_WhatItChecks from "@/components/AuditPage/WhatItChecks/WhatItChecks";
import BookingPage_BookingHero from "@/components/BookingPage/BookingHero/BookingHero";
import BookingPage_HowItCompares from "@/components/BookingPage/HowItCompares/HowItCompares";
import BookingPage_Included from "@/components/BookingPage/Included/Included";
import BookingPage_PlatformFeatures from "@/components/BookingPage/PlatformFeatures/PlatformFeatures";
import BookingPage_PlatformPricing from "@/components/BookingPage/PlatformPricing/PlatformPricing";
import BookingPage_PlatformWhy from "@/components/BookingPage/PlatformWhy/PlatformWhy";
import BookingPage_UserTour from "@/components/BookingPage/UserTour/UserTour";
import BookingPage_WhatItDoes from "@/components/BookingPage/WhatItDoes/WhatItDoes";
import ContactPage_ContactDetails from "@/components/ContactPage/ContactDetails/ContactDetails";
import HomePage_AboutUsIntro from "@/components/HomePage/AboutUsIntro/AboutUsIntro";
import HomePage_BookingDemo from "@/components/HomePage/BookingDemo/BookingDemo";
import HomePage_BookingFeatures from "@/components/HomePage/BookingFeatures/BookingFeatures";
import HomePage_FeatureMarquee from "@/components/HomePage/FeatureMarquee/FeatureMarquee";
import HomePage_FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import HomePage_FinalCtaii from "@/components/HomePage/FinalCtaii/FinalCtaii";
import HomePage_BookingPricing from "@/components/HomePage/BookingPricing/BookingPricing";
import HomePage_CostingRides from "@/components/HomePage/CostingRides/CostingRides";
import HomePage_WebsitesStrip from "@/components/HomePage/WebsitesStrip/WebsitesStrip";
import HomePage_WhoItsFor from "@/components/HomePage/WhoItsFor/WhoItsFor";
import HomePage_Hero from "@/components/HomePage/Hero/Hero";
import HomePage_Heroii from "@/components/HomePage/Heroii/Heroii";
import HomePage_HowItWorks from "@/components/HomePage/HowItWorks/HowItWorks";
import HomePage_JournalPreview from "@/components/HomePage/JournalPreview/JournalPreview";
import HomePage_LeadsTool from "@/components/HomePage/LeadsTool/LeadsTool";
import HomePage_NierCaseStudy from "@/components/HomePage/NierCaseStudy/NierCaseStudy";
import HomePage_OneLink from "@/components/HomePage/OneLink/OneLink";
import HomePage_OnePrice from "@/components/HomePage/OnePrice/OnePrice";
import HomePage_Pricing from "@/components/HomePage/Pricing/Pricing";
import HomePage_Problems from "@/components/HomePage/Problems/Problems";
import HomePage_ProofStrip from "@/components/HomePage/ProofStrip/ProofStrip";
import HomePage_ServicesHeroPreview from "@/components/HomePage/ServicesHeroPreview/ServicesHeroPreview";
import HomePage_ThreeSteps from "@/components/HomePage/ThreeSteps/ThreeSteps";
import HomePage_TrafficTimeline from "@/components/HomePage/TrafficTimeline/TrafficTimeline";
import HomePage_WhoDoesWhat from "@/components/HomePage/WhoDoesWhat/WhoDoesWhat";
import LeadsPage_EachLead from "@/components/LeadsPage/EachLead/EachLead";
import LeadsPage_HowYouWorkIt from "@/components/LeadsPage/HowYouWorkIt/HowYouWorkIt";
import LeadsPage_LeadsHero from "@/components/LeadsPage/LeadsHero/LeadsHero";
import LeadsPage_LeadsInYourCity from "@/components/LeadsPage/LeadsInYourCity/LeadsInYourCity";
import LeadsPage_LeadsPricing from "@/components/LeadsPage/LeadsPricing/LeadsPricing";
import PricingPage_ComparePlans from "@/components/PricingPage/ComparePlans/ComparePlans";
import PricingPage_PlanDetails from "@/components/PricingPage/PlanDetails/PlanDetails";
import PricingPage_PricingHero from "@/components/PricingPage/PricingHero/PricingHero";
import ProjectsPage_ProjectGrid from "@/components/ProjectsPage/ProjectGrid/ProjectGrid";
import ProjectsPage_ProjectsHero from "@/components/ProjectsPage/ProjectsHero/ProjectsHero";
import ServicesPage_ServicesHero from "@/components/ServicesPage/ServicesHero/ServicesHero";
import ServicesPage_WhatWeDo from "@/components/ServicesPage/WhatWeDo/WhatWeDo";
import ServicesPage_WhichOne from "@/components/ServicesPage/WhichOne/WhichOne";
import WebsitesPage_BuildProcess from "@/components/WebsitesPage/BuildProcess/BuildProcess";
import WebsitesPage_LimoSeo from "@/components/WebsitesPage/LimoSeo/LimoSeo";
import WebsitesPage_PageMap from "@/components/WebsitesPage/PageMap/PageMap";
import WebsitesPage_PlanIncludes from "@/components/WebsitesPage/PlanIncludes/PlanIncludes";
import WebsitesPage_TemplateVsCustom from "@/components/WebsitesPage/TemplateVsCustom/TemplateVsCustom";
import WebsitesPage_WebsitesCaseStudy from "@/components/WebsitesPage/WebsitesCaseStudy/WebsitesCaseStudy";
import WebsitesPage_WebsitesHero from "@/components/WebsitesPage/WebsitesHero/WebsitesHero";
import WebsitesPage_WebsitesPricing from "@/components/WebsitesPage/WebsitesPricing/WebsitesPricing";
import WebsitesPage_WhatWeDont from "@/components/WebsitesPage/WhatWeDont/WhatWeDont";
import Shared_Footer from "@/components/shared/Footer/Footer";
import Shared_LiveDemos from "@/components/shared/LiveDemos/LiveDemos";
import Shared_ProofBand from "@/components/shared/ProofBand/ProofBand";
import AuditPage_AuditReport from "@/components/AuditPage/AuditReport/AuditReport";
import AuditPage_AuditTool from "@/components/AuditPage/AuditTool/AuditTool";
import AuditPage_SampleReport from "@/components/AuditPage/SampleReport/SampleReport";
import BookingPage_FeeCalculator from "@/components/BookingPage/FeeCalculator/FeeCalculator";
import * as BookingArt from "@/components/BookingPage/WhatItDoes/Vignettes";
import ContactPage_ContactHero from "@/components/ContactPage/ContactHero/ContactHero";
import HomePage_Faq from "@/components/HomePage/Faq/Faq";
import HomePage_HeroCalendar from "@/components/HomePage/HeroCalendar/HeroCalendar";
import JournalPage_FeaturedPost from "@/components/JournalPage/FeaturedPost/FeaturedPost";
import JournalPage_JournalHero from "@/components/JournalPage/JournalHero/JournalHero";
import JournalPage_MorePosts from "@/components/JournalPage/MorePosts/MorePosts";
import JournalPage_PostArticle from "@/components/JournalPage/PostArticle/PostArticle";
import JournalPage_ShareArticle from "@/components/JournalPage/PostArticle/ShareArticle";
import * as LeadArt from "@/components/LeadsPage/EachLead/LeadVignettes";
import LeadsPage_WhatItFinds from "@/components/LeadsPage/WhatItFinds/WhatItFinds";
import LegalPage_LegalDoc from "@/components/LegalPage/LegalDoc/LegalDoc";
import { ForgotForm } from "@/components/LoginPage/Login/AccountForms";
import AuthFrame, { DASHBOARD_NOTE } from "@/components/LoginPage/Login/Login";
import LoginPage_LoginForm from "@/components/LoginPage/Login/LoginForm";
import LoginPage_RegisterForm, {
  type PlanCard,
} from "@/components/LoginPage/Login/RegisterForm";
import ProjectPage_ProjectDetails from "@/components/ProjectPage/ProjectDetails/ProjectDetails";
import ProjectPage_ProjectHero from "@/components/ProjectPage/ProjectHero/ProjectHero";
import Button from "@/components/shared/Button/Button";
import CityPicker from "@/components/shared/CityPicker/CityPicker";
import EyeBrow from "@/components/shared/EyeBrow/EyeBrow";
import Logo from "@/components/shared/Logo/Logo";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";
import { sampleView } from "@/lib/audit/sample";
import { money } from "@/lib/dashboard/format";
import { LEADS, PLANS } from "@/lib/dashboard/plans";
import { getPosts } from "@/lib/journal";
import { privacy } from "@/lib/legal/privacy";
import { projects } from "@/lib/projects";
import { formStamp } from "@/lib/server/spam";
import styles from "./showcase.module.css";

export type Demo = {
  draw?: () => ReactNode | Promise<ReactNode>;
  pad?: boolean;
  dark?: boolean;
  sample?: boolean;
  note?: string;
};

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// The same key the home page's hero makes, so the calendar opens on today.
function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

// The plan cards on /register, built the way that page builds them.
const registerPlans: PlanCard[] = [
  {
    id: "LEADS",
    name: LEADS.name,
    price: `${LEADS.trialDays} days free`,
    note: `Then ${money(LEADS.monthly)}/mo`,
    blurb: "Companies near you that book rides, every morning.",
  },
  {
    id: "WEBSITE_ONLY",
    name: PLANS.WEBSITE_ONLY.name,
    price: `${money(PLANS.WEBSITE_ONLY.monthly)}/mo`,
    note: `${money(PLANS.WEBSITE_ONLY.setup)} setup`,
    blurb:
      "A custom website built to rank. Works with the booking software you already use.",
  },
  {
    id: "WEBSITE_BOOKING",
    name: PLANS.WEBSITE_BOOKING.name,
    price: `${money(PLANS.WEBSITE_BOOKING.monthly)}/mo`,
    note: `${money(PLANS.WEBSITE_BOOKING.setup)} setup`,
    blurb:
      "Your website with online booking and card payments, for an owner who drives.",
  },
  {
    id: "FULL_PLATFORM",
    name: PLANS.FULL_PLATFORM.name,
    price: `${money(PLANS.FULL_PLATFORM.monthly)}/mo`,
    note: `${money(PLANS.FULL_PLATFORM.setup)} setup`,
    blurb: "Your website, booking and dispatch, and the Leads Tool.",
  },
];

// A file of small drawings: each one in a tile with its own name.
function Tiles({ parts }: { parts: Record<string, () => ReactNode> }) {
  return (
    <div className={styles.tiles}>
      {Object.entries(parts).map(([name, Part]) => (
        <figure key={name} className={styles.tile}>
          <figcaption className={styles.tileName}>{name}</figcaption>
          <Part />
        </figure>
      ))}
    </div>
  );
}

const NO_SAMPLE =
  "There's no finished sample audit in this database, so there's nothing to draw. It shows on the live site.";

export const demos: Record<string, Demo> = {
  "AboutPage/AboutHero/AboutHero.tsx": { draw: () => <AboutPage_AboutHero /> },
  "AboutPage/AboutStory/AboutStory.tsx": {
    draw: () => <AboutPage_AboutStory />,
  },
  "AboutPage/AuthorBio/AuthorBio.tsx": { draw: () => <AboutPage_AuthorBio /> },
  "AboutPage/HowIWork/HowIWork.tsx": { draw: () => <AboutPage_HowIWork /> },
  "AboutPage/Principles/Principles.tsx": {
    draw: () => <AboutPage_Principles />,
  },
  "AboutPage/Process/Process.tsx": { draw: () => <AboutPage_Process /> },
  "AboutPage/WhyOneIndustry/WhyOneIndustry.tsx": {
    draw: () => <AboutPage_WhyOneIndustry />,
  },
  "AuditPage/WhatItChecks/WhatItChecks.tsx": {
    draw: () => <AuditPage_WhatItChecks />,
  },
  "BookingPage/BookingHero/BookingHero.tsx": {
    draw: () => <BookingPage_BookingHero />,
  },
  "BookingPage/HowItCompares/HowItCompares.tsx": {
    draw: () => <BookingPage_HowItCompares />,
  },
  "BookingPage/Included/Included.tsx": { draw: () => <BookingPage_Included /> },
  "BookingPage/PlatformFeatures/PlatformFeatures.tsx": {
    draw: () => <BookingPage_PlatformFeatures />,
  },
  "BookingPage/PlatformPricing/PlatformPricing.tsx": {
    draw: () => <BookingPage_PlatformPricing />,
  },
  "BookingPage/PlatformWhy/PlatformWhy.tsx": {
    draw: () => <BookingPage_PlatformWhy />,
  },
  "BookingPage/UserTour/UserTour.tsx": { draw: () => <BookingPage_UserTour /> },
  "BookingPage/WhatItDoes/WhatItDoes.tsx": {
    draw: () => <BookingPage_WhatItDoes />,
  },
  "ContactPage/ContactDetails/ContactDetails.tsx": {
    draw: () => <ContactPage_ContactDetails />,
  },
  "HomePage/AboutUsIntro/AboutUsIntro.tsx": {
    draw: () => <HomePage_AboutUsIntro />,
  },
  "HomePage/BookingDemo/BookingDemo.tsx": {
    sample: true,
    draw: () => <HomePage_BookingDemo />,
  },
  "HomePage/BookingDemo/DemoTool.tsx": {
    note: "The booking demo inside BookingDemo. See it there.",
  },
  "HomePage/BookingDemo/DatePicker.tsx": {
    note: "The date field and calendar inside BookingDemo. See it there.",
  },
  "HomePage/BookingFeatures/BookingFeatures.tsx": {
    draw: () => <HomePage_BookingFeatures />,
  },
  "HomePage/FeatureMarquee/FeatureMarquee.tsx": {
    draw: () => <HomePage_FeatureMarquee />,
  },
  "HomePage/FinalCta/FinalCta.tsx": { draw: () => <HomePage_FinalCta /> },
  "HomePage/FinalCtaii/FinalCtaii.tsx": {
    draw: () => <HomePage_FinalCtaii />,
  },
  "HomePage/FinalCtaii/Opening.tsx": {
    note: "Opens the video's window as FinalCtaii scrolls in. See it there.",
  },
  "HomePage/BookingPricing/BookingPricing.tsx": {
    draw: () => <HomePage_BookingPricing />,
  },
  "HomePage/WebsitesStrip/WebsitesStrip.tsx": {
    draw: () => <HomePage_WebsitesStrip />,
  },
  "HomePage/WhoItsFor/WhoItsFor.tsx": { draw: () => <HomePage_WhoItsFor /> },
  "HomePage/CostingRides/CostingRides.tsx": {
    draw: () => <HomePage_CostingRides />,
  },
  "HomePage/Hero/Hero.tsx": { draw: () => <HomePage_Hero /> },
  "HomePage/Heroii/Heroii.tsx": { draw: () => <HomePage_Heroii /> },
  "HomePage/HowItWorks/HowItWorks.tsx": { draw: () => <HomePage_HowItWorks /> },
  "HomePage/JournalPreview/JournalPreview.tsx": {
    draw: () => <HomePage_JournalPreview />,
  },
  "HomePage/LeadsTool/LeadsTool.tsx": { draw: () => <HomePage_LeadsTool /> },
  "HomePage/NierCaseStudy/NierCaseStudy.tsx": {
    draw: () => <HomePage_NierCaseStudy />,
  },
  "HomePage/OneLink/OneLink.tsx": { draw: () => <HomePage_OneLink /> },
  "HomePage/OneLink/OneLinkPin.tsx": {
    note: "Pins OneLink while its sample profiles change. See it there.",
  },
  "HomePage/OneLink/ProfileCarousel.tsx": {
    note: "The sample profiles inside OneLink. See them there.",
  },
  "HomePage/OneLink/ProfileMock.tsx": {
    note: "The first sample profile inside OneLink. See it there.",
  },
  "HomePage/OneLink/PageMock.tsx": {
    note: "The sample business page inside OneLink. See it there.",
  },
  "HomePage/OneLink/ListingMock.tsx": {
    note: "The sample search listing inside OneLink. See it there.",
  },
  "HomePage/OneLink/SiteMock.tsx": {
    note: "The sample website with the booking form in it, inside OneLink. See it there.",
  },
  "HomePage/OneLink/MockBits.tsx": {
    note: "Small pieces the sample profiles share. See them inside OneLink.",
  },
  "HomePage/OnePrice/OnePrice.tsx": { draw: () => <HomePage_OnePrice /> },
  "HomePage/Pricing/Pricing.tsx": { draw: () => <HomePage_Pricing /> },
  "HomePage/Problems/Problems.tsx": { draw: () => <HomePage_Problems /> },
  "HomePage/ProofStrip/ProofStrip.tsx": { draw: () => <HomePage_ProofStrip /> },
  "HomePage/ServicesHeroPreview/ServicesHeroPreview.tsx": {
    draw: () => <HomePage_ServicesHeroPreview />,
  },
  "HomePage/ThreeSteps/ThreeSteps.tsx": {
    draw: () => <HomePage_ThreeSteps />,
  },
  "HomePage/TrafficTimeline/TrafficTimeline.tsx": {
    draw: () => <HomePage_TrafficTimeline />,
  },
  "HomePage/WhoDoesWhat/WhoDoesWhat.tsx": {
    draw: () => <HomePage_WhoDoesWhat />,
  },
  "LeadsPage/EachLead/EachLead.tsx": { draw: () => <LeadsPage_EachLead /> },
  "LeadsPage/HowYouWorkIt/HowYouWorkIt.tsx": {
    draw: () => <LeadsPage_HowYouWorkIt />,
  },
  "LeadsPage/LeadsHero/LeadsHero.tsx": { draw: () => <LeadsPage_LeadsHero /> },
  "LeadsPage/LeadsInYourCity/LeadsInYourCity.tsx": {
    draw: () => <LeadsPage_LeadsInYourCity />,
  },
  "LeadsPage/LeadsPricing/LeadsPricing.tsx": {
    draw: () => <LeadsPage_LeadsPricing />,
  },
  "PricingPage/ComparePlans/ComparePlans.tsx": {
    draw: () => <PricingPage_ComparePlans />,
  },
  "PricingPage/PlanDetails/PlanDetails.tsx": {
    draw: () => <PricingPage_PlanDetails />,
  },
  "PricingPage/PricingHero/PricingHero.tsx": {
    draw: () => <PricingPage_PricingHero />,
  },
  "ProjectsPage/ProjectGrid/ProjectGrid.tsx": {
    draw: () => <ProjectsPage_ProjectGrid />,
  },
  "ProjectsPage/ProjectsHero/ProjectsHero.tsx": {
    draw: () => <ProjectsPage_ProjectsHero />,
  },
  "ServicesPage/ServicesHero/ServicesHero.tsx": {
    draw: () => <ServicesPage_ServicesHero />,
  },
  "ServicesPage/WhatWeDo/WhatWeDo.tsx": {
    draw: () => <ServicesPage_WhatWeDo />,
  },
  "ServicesPage/WhichOne/WhichOne.tsx": {
    draw: () => <ServicesPage_WhichOne />,
  },
  "WebsitesPage/BuildProcess/BuildProcess.tsx": {
    draw: () => <WebsitesPage_BuildProcess />,
  },
  "WebsitesPage/LimoSeo/LimoSeo.tsx": { draw: () => <WebsitesPage_LimoSeo /> },
  "WebsitesPage/PageMap/PageMap.tsx": { draw: () => <WebsitesPage_PageMap /> },
  "WebsitesPage/PlanIncludes/PlanIncludes.tsx": {
    draw: () => <WebsitesPage_PlanIncludes />,
  },
  "WebsitesPage/TemplateVsCustom/TemplateVsCustom.tsx": {
    draw: () => <WebsitesPage_TemplateVsCustom />,
  },
  "WebsitesPage/WebsitesCaseStudy/WebsitesCaseStudy.tsx": {
    draw: () => <WebsitesPage_WebsitesCaseStudy />,
  },
  "WebsitesPage/WebsitesHero/WebsitesHero.tsx": {
    draw: () => <WebsitesPage_WebsitesHero />,
  },
  "WebsitesPage/WebsitesPricing/WebsitesPricing.tsx": {
    draw: () => <WebsitesPage_WebsitesPricing />,
  },
  "WebsitesPage/WhatWeDont/WhatWeDont.tsx": {
    draw: () => <WebsitesPage_WhatWeDont />,
  },
  "shared/Footer/Footer.tsx": { draw: () => <Shared_Footer /> },
  "shared/LiveDemos/LiveDemos.tsx": { draw: () => <Shared_LiveDemos /> },
  "shared/ProofBand/ProofBand.tsx": { draw: () => <Shared_ProofBand /> },
  // Audit
  "AuditPage/AuditTool/AuditTool.tsx": {
    draw: () => <AuditPage_AuditTool siteKey={siteKey} stamp={formStamp()} />,
  },
  "AuditPage/AuditReport/AuditReport.tsx": {
    sample: true,
    draw: async () => {
      const view = await sampleView();
      if (!view) return <p className={styles.missing}>{NO_SAMPLE}</p>;
      return <AuditPage_AuditReport view={view} stamp={formStamp()} />;
    },
  },
  "AuditPage/SampleReport/SampleReport.tsx": {
    sample: true,
    draw: async () => {
      const view = await sampleView();
      if (!view) return <p className={styles.missing}>{NO_SAMPLE}</p>;
      return <AuditPage_SampleReport view={view} />;
    },
  },

  // Booking software
  "BookingPage/FeeCalculator/FeeCalculator.tsx": {
    draw: () => <BookingPage_FeeCalculator />,
  },
  "BookingPage/WhatItDoes/Vignettes.tsx": {
    pad: true,
    draw: () => <Tiles parts={BookingArt} />,
  },

  // Contact
  "ContactPage/ContactHero/ContactHero.tsx": {
    draw: () => (
      <ContactPage_ContactHero siteKey={siteKey} stamp={formStamp()} />
    ),
  },

  // Home
  "HomePage/Faq/Faq.tsx": { draw: () => <HomePage_Faq /> },
  "HomePage/HeroCalendar/HeroCalendar.tsx": {
    pad: true,
    draw: () => <HomePage_HeroCalendar initialKey={todayKey()} />,
  },

  // Journal: the newest post, and the three after it.
  "JournalPage/JournalHero/JournalHero.tsx": {
    draw: () => <JournalPage_JournalHero featured={getPosts()[0]} />,
  },
  "JournalPage/FeaturedPost/FeaturedPost.tsx": {
    pad: true,
    draw: () => <JournalPage_FeaturedPost post={getPosts()[0]} />,
  },
  "JournalPage/MorePosts/MorePosts.tsx": {
    draw: () => <JournalPage_MorePosts posts={getPosts().slice(1, 4)} />,
  },
  "JournalPage/PostArticle/PostArticle.tsx": {
    draw: () => <JournalPage_PostArticle post={getPosts()[0]} />,
  },
  "JournalPage/PostArticle/ShareArticle.tsx": {
    pad: true,
    draw: () => {
      const post = getPosts()[0];
      return (
        <JournalPage_ShareArticle
          url={`/journal/${post.slug}`}
          title={post.title}
        />
      );
    },
  },

  // Leads
  "LeadsPage/WhatItFinds/WhatItFinds.tsx": {
    draw: () => <LeadsPage_WhatItFinds />,
  },
  "LeadsPage/EachLead/LeadVignettes.tsx": {
    pad: true,
    draw: () => <Tiles parts={LeadArt} />,
  },

  // Legal: the privacy policy.
  "LegalPage/LegalDoc/LegalDoc.tsx": {
    draw: () => <LegalPage_LegalDoc doc={privacy} />,
  },

  // Login. These are the real forms: signing in here signs you in.
  "LoginPage/Login/Login.tsx": {
    draw: () => (
      <AuthFrame
        eyebrow='Client login'
        title='Welcome back'
        intro='Sign in to follow your build, see how your site is growing and manage your plan.'
        note={DASHBOARD_NOTE}
      >
        <LoginPage_LoginForm />
      </AuthFrame>
    ),
  },
  "LoginPage/Login/LoginForm.tsx": {
    pad: true,
    draw: () => <LoginPage_LoginForm />,
  },
  "LoginPage/Login/RegisterForm.tsx": {
    pad: true,
    draw: () => (
      <LoginPage_RegisterForm
        plans={registerPlans}
        siteKey={siteKey}
        stamp={formStamp()}
      />
    ),
  },
  "LoginPage/Login/AccountForms.tsx": {
    pad: true,
    draw: () => (
      <div className={styles.tiles}>
        <figure className={styles.tile}>
          <figcaption className={styles.tileName}>ForgotForm</figcaption>
          <ForgotForm />
        </figure>
        <p className={styles.missing}>
          PasswordForm and ResendForm only work from the link in an email, so
          they aren&apos;t drawn here.
        </p>
      </div>
    ),
  },

  // Project: the first one in the list.
  "ProjectPage/ProjectHero/ProjectHero.tsx": {
    draw: () => <ProjectPage_ProjectHero project={projects[0]} />,
  },
  "ProjectPage/ProjectDetails/ProjectDetails.tsx": {
    draw: () => <ProjectPage_ProjectDetails project={projects[0]} />,
  },

  // Shared
  "shared/Button/Button.tsx": {
    pad: true,
    draw: () => (
      <div className={styles.row}>
        {["black", "blackUnderline", "gray", "grayNav", "green"].map((kind) => (
          <figure key={kind} className={styles.piece}>
            <figcaption className={styles.tileName}>{kind}</figcaption>
            <Button href='#shared' btnType={kind} text='Button text' arrow />
          </figure>
        ))}
        <figure className={`${styles.piece} ${styles.onDark}`}>
          <figcaption className={styles.tileName}>white</figcaption>
          <Button href='#shared' btnType='white' text='Button text' arrow />
        </figure>
      </div>
    ),
  },
  "shared/EyeBrow/EyeBrow.tsx": {
    pad: true,
    draw: () => (
      <div className={styles.row}>
        <EyeBrow text='Eyebrow text' />
      </div>
    ),
  },
  "shared/PulseEyeBrow/PulseEyeBrow.tsx": {
    pad: true,
    draw: () => (
      <div className={styles.row}>
        <figure className={styles.piece}>
          <figcaption className={styles.tileName}>black</figcaption>
          <PulseEyeBrow text='Eyebrow text' />
        </figure>
        <figure className={`${styles.piece} ${styles.onDark}`}>
          <figcaption className={styles.tileName}>white</figcaption>
          <PulseEyeBrow text='Eyebrow text' color='white' />
        </figure>
        <figure className={`${styles.piece} ${styles.onDark}`}>
          <figcaption className={styles.tileName}>green</figcaption>
          <PulseEyeBrow text='Eyebrow text' color='green' />
        </figure>
      </div>
    ),
  },
  "shared/Logo/Logo.tsx": {
    pad: true,
    draw: () => (
      <div className={styles.row}>
        <figure className={styles.piece}>
          <figcaption className={styles.tileName}>with the name</figcaption>
          <Logo />
        </figure>
        <figure className={styles.piece}>
          <figcaption className={styles.tileName}>noText</figcaption>
          <Logo noText />
        </figure>
      </div>
    ),
  },
  "shared/CityPicker/CityPicker.tsx": {
    pad: true,
    draw: () => (
      <div className={styles.narrow}>
        <CityPicker id='showcase-city' name='showcase-city' />
      </div>
    ),
  },

  // Nothing to look at on their own.
  "shared/Nav/Nav.tsx": { note: "It's the menu at the top of this page." },
  "shared/Analytics/Analytics.tsx": {
    note: "Counts visitors. It runs on every page and has nothing to show.",
  },
  "shared/JsonLd/JsonLd.tsx": {
    note: "Hands page details to Google. It has nothing to show.",
  },
  "shared/NavProgress/NavProgress.tsx": {
    note: "The thin loading bar at the top when you change pages.",
  },
  "shared/PageTransitions/PageTransitions.tsx": {
    note: "The fade between pages. It has nothing to show on its own.",
  },
  "shared/HashJump/HashJump.tsx": {
    note: "Makes links like /#demo land on the right section. It has nothing to show.",
  },
  "shared/SmoothScroll/SmoothScroll.tsx": {
    note: "Smooths scrolling on every page. It has nothing to show.",
  },
  "shared/LayoutWrapper/index.tsx": {
    note: "The side margins most sections sit in. It has nothing to show.",
  },
  "shared/ContentPadding/ContentPadding.tsx": {
    note: "The spacing inside LayoutWrapper. It has nothing to show.",
  },
  "shared/Floating/Floating.tsx": {
    note: "Makes whatever is inside it drift with the mouse. It has nothing to show on its own.",
  },
};
