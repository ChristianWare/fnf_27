import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./OneLink.module.css";
import OneLinkPin from "./OneLinkPin";
import FeatureMarquee, {
  type MarqueeItem,
} from "@/components/HomePage/FeatureMarquee/FeatureMarquee";
import Reveal from "@/components/shared/Reveal/Reveal";
import Clock from "@/components/shared/icons/Clock/Clock";
import Cursor from "@/components/shared/icons/Cursor/Cursor";
import Facebook from "@/components/shared/icons/Facebook/Facebook";
import Instagram from "@/components/shared/icons/Instagram/Instagram";
import LinkIcon from "@/components/shared/icons/LinkIcon/LinkIcon";
import Location from "@/components/shared/icons/Location/Location";
import Mail from "@/components/shared/icons/Mail/Mail";
import Money from "@/components/shared/icons/Money/Money";
import Payment from "@/components/shared/icons/Payment/Payment";

// Where the link can go.
const places: MarqueeItem[] = [
  { id: 1, text: "Instagram bio", Icon: Instagram },
  { id: 2, text: "Facebook page", Icon: Facebook },
  { id: 3, text: "Google profile", Icon: Location },
  { id: 4, text: "Text message", Icon: LinkIcon },
  { id: 5, text: "Email signature", Icon: Mail },
  { id: 6, text: "Your website", Icon: Cursor },
];

const answers = [
  {
    id: 1,
    title: "It answers while you drive.",
    text: "Riders book the moment they find you, at any hour. Nobody has to reach you first.",
    Icon: Clock,
  },
  {
    id: 2,
    title: "The price is already there.",
    text: "Riders enter the trip and see your rate. One ride no longer takes ten messages.",
    Icon: Money,
  },
  {
    id: 3,
    title: "The ride is paid for before you roll.",
    text: "Take a deposit or the full fare. You choose whether rides book instantly or wait for your OK.",
    Icon: Payment,
  },
];

export default function OneLink() {
  return (
    <>
      <FeatureMarquee
        label='One link, everywhere riders find you.'
        ariaLabel='Where your booking link can go'
        items={places}
      />

      <section className={styles.container}>
        <Reveal />
        <LayoutWrapper>
          <OneLinkPin>
            <div className={styles.left}>
              <div className={styles.leftTop}>
                <h2
                  className={styles.heading}
                  data-reveal
                  data-reveal-style='fade'
                >
                  One Link Does the Answering for You
                </h2>
                <p className={styles.copy} data-reveal>
                  The Booking Tool is a booking page with your vehicles and your
                  rates on it. Riders open it from your Instagram, Facebook or
                  Google profile, or right on the website you already have. They
                  see the price and pay by card. You keep driving.
                </p>
                <p className={styles.next} data-reveal>
                  Setting it up takes three steps.
                </p>
              </div>

              <ul className={styles.facts} data-reveal>
                {answers.map(({ id, title, text, Icon }) => (
                  <li className={styles.fact} key={id}>
                    <Icon className={styles.factIcon} aria-hidden='true' />
                    <div className={styles.factWords}>
                      <span className={`${styles.factTitle} h6`}>{title}</span>
                      <span className={styles.factText}>{text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </OneLinkPin>
        </LayoutWrapper>
      </section>
    </>
  );
}
