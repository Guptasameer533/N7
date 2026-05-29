"use client";
import Button from "../ui/Button";
import CheckIcon from "../ui/CheckIcon";
import DecorativeText from "../ui/DecorativeText";
import PhoneMockup from "./PhoneMockup";
import styles from "./DigitalBanking.module.css";
import { useInView } from "@/hooks/useInView";

const FEATURES_1 = [
  "Pre-integrated Security System",
  "Fully Compliant With Regulatory Requirement",
  "Digitally Connected Core",
];

const FEATURES_2 = [
  "Adaptive & Intelligent API monetization",
  "Ambient User Experience",
  "Cloud-native With lower TCO",
];

const FEATURES_3 = [
  "Branchless & Paperless Banking",
  "Digital Transformation Capability",
  "Optimized, Adoptable and Scalable",
];

function CheckItem({ text }: { text: string }) {
  return (
    <div className={styles.checkItem}>
      <div className={styles.checkCircle}>
        <CheckIcon />
      </div>
      <span className={styles.checkText}>{text}</span>
    </div>
  );
}

export default function DigitalBanking() {
  const { ref: ref1, visible: v1 } = useInView();
  const { ref: ref2, visible: v2 } = useInView();
  const { ref: ref3, visible: v3 } = useInView();

  return (
    <div className={styles.wrapper}>

{/* ── Section 1: Digital banking out-of-the-box ── */}
      <section ref={ref1} className={styles.section} data-visible={String(v1)}>
        <svg className={styles.sec1BgN7} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="1141" height="687" viewBox="0 0 1141 687" overflow="visible">
          <defs>
            <linearGradient id="sec1N7Grad" x1="0%" y1="0%" x2="100%" y2="0%" gradientTransform="rotate(16.53, 0.5, 0.5)">
              <stop offset="-5.68%" stopColor="#00B4FD" stopOpacity="0.5" />
              <stop offset="86.98%" stopColor="#003ACE" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <text x="0" y="573" fontFamily="Archivo, sans-serif" fontWeight="500" fontSize="572.63" fill="none" stroke="url(#sec1N7Grad)" strokeWidth="1.59">N7</text>
        </svg>
        <div className={styles.container1}>
          <div className={styles.leftContent}>
            <h2 className={styles.headingDark}>
              Digital banking<br />out-of-the-box
            </h2>
            <p className={styles.bodyDark}>
              N7 helps your financial institution improve the client experience, automate and optimize procedures
            </p>
            <div className={styles.ctas}>
              <Button variant="gradient" size="lg">REQUEST DEMO</Button>
              <a href="#" className={styles.learnMoreDark}>LEARN MORE&nbsp;&nbsp;→</a>
            </div>
          </div>
          <div className={styles.phoneCenter}>
            <PhoneMockup screen="home" />
          </div>
          <div className={styles.rightContent}>
            <h4 className={styles.featureTitle}>Fully compliant with regulatory requirement</h4>
            <p className={styles.featureDesc}>
              The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank&rsquo;s operational-risk protocols and procedures.
            </p>
            <div className={styles.features}>
              {FEATURES_1.map((f) => <CheckItem key={f} text={f} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: No legacy IT systems ── */}
      <section ref={ref2} className={styles.section} data-visible={String(v2)}>
        <div className={styles.container2}>
          <div className={styles.textBlock}>
            <h3 className={styles.subHeading}>No legacy IT systems</h3>
            <p className={styles.subBody}>
              Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.
            </p>
            <div className={styles.features}>
              {FEATURES_2.map((f) => <CheckItem key={f} text={f} />)}
            </div>
          </div>
          <div className={styles.phoneSide}>
            <PhoneMockup screen="stats" />
          </div>
        </div>
      </section>

      {/* ── Section 3: No traditional branches ── */}
      <section ref={ref3} className={styles.section} data-visible={String(v3)}>
        <svg className={styles.sec3Bg7} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="600" height="687" viewBox="0 0 600 687" overflow="visible">
          <defs>
            <linearGradient id="sec3Grad" x1="0%" y1="0%" x2="100%" y2="0%" gradientTransform="rotate(16.53, 0.5, 0.5)">
              <stop offset="-5.68%" stopColor="#00B4FD" stopOpacity="0.25" />
              <stop offset="86.98%" stopColor="#003ACE" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <text x="0" y="573" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="572.63" fill="none" stroke="url(#sec3Grad)" strokeWidth="1.5">7</text>
        </svg>
        <div className={styles.container3}>
          <div className={styles.phoneSide}>
            <PhoneMockup screen="profile" />
          </div>
          <div className={styles.textBlock}>
            <h3 className={styles.subHeading}>No traditional branches</h3>
            <p className={styles.subBody}>
              Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.&rsquo;
            </p>
            <div className={styles.features}>
              {FEATURES_3.map((f) => <CheckItem key={f} text={f} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA card at bottom of light section ── */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <DecorativeText text="N7" gradientId="dbN7Grad" className={styles.ctaDecorCB7} />
          <h2 className={styles.ctaHeading}>
            Take the full advantage of<br />going paper-less now.
          </h2>
          <p className={styles.ctaBodyText}>
            N7 helps your financial institution improve the client experience,<br />automate and optimize procedures, simplify banking operations
          </p>
          <div className={styles.ctaBtns}>
            <Button variant="gradient" size="lg">REQUEST DEMO</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
