"use client";
import Image from "next/image";
import Button from "../ui/Button";
import styles from "./Insights.module.css";
import { useInView } from "@/hooks/useInView";

const ARTICLES = [
  {
    label: "GETTING STARTED",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    large: true,
  },
  {
    label: "GETTING STARTED",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    large: false,
  },
  {
    label: "GETTING STARTED",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    large: false,
  },
];

function N7Pattern() {
  return (
    <div className={styles.articleImg}>
      <Image
        src="/curve_img.png"
        alt="N7 pattern"
        width={400}
        height={300}
        className={styles.articleImgEl}
      />
    </div>
  );
}

export default function Insights() {
  const { ref, visible } = useInView();

  return (
    <section ref={ref} className={styles.section}>

      <div className={styles.inner}>
        <div className={styles.layout} data-visible={String(visible)}>
          {/* Left: heading + button */}
          <div className={styles.leftCol}>
            <h2 className={styles.heading}>
              Get yourself up-to-speed on all the things happening in fintech
            </h2>
            <Button variant="outlined" size="lg">INSIGHTS</Button>
          </div>

          {/* Right: articles */}
          <div className={styles.articlesCol}>
            {/* Large card: image left, content right */}
            <div className={styles.largeCard}>
              <N7Pattern />
              <div className={styles.largeCardBody}>
                <span className={styles.cardLabel}>{ARTICLES[0].label}</span>
                <h3 className={styles.largeCardTitle}>{ARTICLES[0].title}</h3>
                <div className={styles.cardMeta}>
                  <span className={styles.cardAuthor}>{ARTICLES[0].author}</span>
                  <span className={styles.cardDate}>{ARTICLES[0].date}</span>
                </div>
                <button className={styles.readMoreBtn}>READ MORE</button>
              </div>
            </div>

            {/* Two smaller cards */}
            <div className={styles.smallCards}>
              {ARTICLES.slice(1).map((a, i) => (
                <div key={i} className={styles.smallCard}>
                  <span className={styles.cardLabel}>{a.label}</span>
                  <h3 className={styles.smallCardTitle}>{a.title}</h3>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardAuthor}>{a.author}</span>
                    <span className={styles.cardDate}>{a.date}</span>
                  </div>
                  <button className={styles.readMoreBtnSm}>READ MORE</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottomLink} data-visible={String(visible)}>
          <a href="#" className={styles.readAll}><span>READ ALL INSIGHTS</span><span>→</span></a>
        </div>
      </div>
    </section>
  );
}
