"use client";
import styles from "./DigitalBanking.module.css";

type TransactionRow = { from: string; date: string; amt: string; dir: "in" | "out" };

const TRANSACTIONS: TransactionRow[] = [
  { from: "To Jin · Work", date: "12 Jun 2022", amt: "-$59", dir: "out" },
  { from: "From Google · Salary", date: "10 Jun 2022", amt: "+$859", dir: "in" },
  { from: "To David · Work", date: "7 Jun 2022", amt: "-$479", dir: "out" },
  { from: "From Google · Bonus", date: "10 Jun 2022", amt: "+$859", dir: "in" },
];

function ArrowIcon({ dir }: { dir: "in" | "out" }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
      <path
        d={dir === "in" ? "M8 2L2 8M2 8H7M2 8V3" : "M2 8L8 2M8 2H3M8 2V7"}
        stroke={dir === "in" ? "#22C55E" : "#7C3AED"}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ActivityRow({ row }: { row: TransactionRow }) {
  return (
    <div className={styles.actRow}>
      <div
        className={styles.actIcon}
        style={{ background: row.dir === "in" ? "#E8F4EC" : "#F0E8F4" }}
      >
        <ArrowIcon dir={row.dir} />
      </div>
      <div className={styles.actInfo}>
        <p className={styles.actName}>{row.from}</p>
        <p className={styles.actDate}>{row.date}</p>
      </div>
      <p className={styles.actAmt} style={{ color: row.dir === "in" ? "#22C55E" : "#333" }}>
        {row.amt}
      </p>
    </div>
  );
}

function AppNav({ activeIndex }: { activeIndex: number }) {
  return (
    <div className={styles.appNav}>
      {["Home", "Card", "Transaction", "Profile"].map((n, i) => (
        <div key={n} className={`${styles.appNavItem} ${i === activeIndex ? styles.appNavActive : ""}`}>
          <div className={styles.appNavIcon} />
          <span>{n}</span>
        </div>
      ))}
    </div>
  );
}

function ActivityTabs() {
  return (
    <div className={styles.activityTabs}>
      <span className={styles.actTab}>This Day</span>
      <span className={`${styles.actTab} ${styles.actTabActive}`}>This Week</span>
      <span className={styles.actTab}>This Month</span>
      <span className={styles.actTab}>6 Month</span>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className={styles.appHome}>
      <div className={styles.appHeader}>
        <div className={styles.appAvatar} />
        <div className={styles.appHeaderText}>
          <p className={styles.appName}>Toni Kross</p>
          <p className={styles.appGreet}>Good Morning</p>
        </div>
        <div className={styles.appBell}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M8 2a4 4 0 00-4 4v2.5L2.5 10h11L12 8.5V6a4 4 0 00-4-4zM6.5 13.5a1.5 1.5 0 003 0" stroke="#888" strokeWidth="1.1" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
      <p className={styles.appBalance}>$42,295.00 USD</p>
      <div className={styles.appActions}>
        {["Fund Transfer", "Add Money", "More"].map((a) => (
          <div key={a} className={styles.appAction}>
            <div className={styles.appActionIcon} />
            <span>{a}</span>
          </div>
        ))}
      </div>
      <p className={styles.appSectionTitle}>Recent activity</p>
      <ActivityTabs />
      {TRANSACTIONS.map((row, i) => <ActivityRow key={i} row={row} />)}
      <AppNav activeIndex={0} />
    </div>
  );
}

function StatsScreen() {
  const bars = [30, 20, 80, 40, 25, 35];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className={styles.appStats}>
      <p className={styles.appStatsMonth}>March 2022</p>
      <p className={styles.appStatsBal}>$8,295.00 USD</p>
      <div className={styles.appBarChartWrap}>
        {bars.map((h, i) => (
          <div key={i} className={styles.appBar} style={{ height: `${h}%`, background: i === 2 ? "#1a3cce" : "#d0ddf2" }} />
        ))}
      </div>
      <div className={styles.appChartLabels}>
        {months.map((m) => <span key={m}>{m}</span>)}
      </div>
      <div className={styles.appIncExp}>
        <div><span>Income</span><strong>$453.00</strong></div>
        <div><span>Spend</span><strong>$453.00</strong></div>
      </div>
      <p className={styles.appSectionTitle}>Recent activity</p>
      <ActivityTabs />
      {TRANSACTIONS.slice(0, 2).map((row, i) => <ActivityRow key={i} row={row} />)}
      <AppNav activeIndex={2} />
    </div>
  );
}

function ProfileScreen() {
  const menuItems = ["Profile setting", "Setting", "Support", "Sign out"];

  return (
    <div className={styles.appProfile}>
      <div className={styles.profileAvatar} />
      <p className={styles.profileName}>Toni Kross</p>
      <p className={styles.profileEmail}>tonikross@gmai.com</p>
      <div className={styles.profileMenu}>
        {menuItems.map((label) => (
          <div key={label} className={styles.profileMenuItem}>
            <div className={styles.profileMenuIcon} />
            <span>{label}</span>
            <span className={styles.profileMenuArrow}>›</span>
          </div>
        ))}
      </div>
      <AppNav activeIndex={3} />
    </div>
  );
}

export default function PhoneMockup({ screen }: { screen: "home" | "stats" | "profile" }) {
  return (
    <div className={styles.phone}>
      <div className={styles.phoneNotch} />
      <div className={styles.phoneScreen}>
        {screen === "home" && <HomeScreen />}
        {screen === "stats" && <StatsScreen />}
        {screen === "profile" && <ProfileScreen />}
      </div>
    </div>
  );
}
