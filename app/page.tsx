"use client";

import { useMemo, useState } from "react";

type BagItem = {
  id: string;
  title: string;
  subtitle: string;
  minutes: number;
  group: "Core Compliance" | "Investigation & Ops" | "Tools & Reporting";
  icon: "shield" | "search" | "chart" | "alert" | "case" | "doc" | "globe" | "sheet" | "flag";
};

type JourneyItem = {
  title: string;
  role: string;
  date: string;
  highlights: string[];
  tone?: "work" | "education" | "cert";
};

const journey: JourneyItem[] = [
  {
    title: "Blinkit Pvt Ltd",
    role: "Senior Executive - Fraud Prevention",
    date: "May 2025 - Mar 2026",
    highlights: [
      "Reviewed customer accounts, payment instruments, device/IP signals, and account behavior to identify fraud risks.",
      "Investigated suspicious activity and escalated complex cases with complete evidence and decision notes.",
      "Maintained audit-ready case records while supporting workflow and review-control improvements.",
    ],
  },
  {
    title: "TTEC : Airbnb",
    role: "Fraud Analyst",
    date: "Feb 2024 - May 2025",
    highlights: [
      "Handled KYC, AML, sanctions screening, transaction monitoring, and fraud investigation workflows.",
      "Reviewed alerts, trigger events, account activity, and transactional patterns using a risk-based approach.",
      "Performed due diligence and enhanced due diligence for high-risk customer accounts.",
    ],
  },
  {
    title: "Guwahati College",
    role: "Bachelor of Arts",
    date: "2021",
    highlights: ["Higher Secondary - Kendriya Vidyalaya Narangi, 2018."],
    tone: "education",
  },
  {
    title: "Certifications",
    role: "Forage & HackerRank",
    date: "2026",
    highlights: [
      "Wells Fargo Bank Teller Job Simulation.",
      "Goldman Sachs Risk and Operations Job Simulations.",
      "SQL Basic and SQL Intermediate - HackerRank.",
    ],
    tone: "cert",
  },
];

const bagItems: BagItem[] = [
  { id: "kyc", title: "KYC / AML", subtitle: "Verification", minutes: 8, group: "Core Compliance", icon: "shield" },
  { id: "sanctions", title: "Sanctions", subtitle: "Screening", minutes: 7, group: "Core Compliance", icon: "search" },
  { id: "monitoring", title: "Txn Monitoring", subtitle: "Alerts", minutes: 10, group: "Core Compliance", icon: "chart" },
  { id: "risk", title: "Risk Review", subtitle: "Critical", minutes: 12, group: "Core Compliance", icon: "alert" },
  { id: "fraud", title: "Fraud Detection", subtitle: "Prevention", minutes: 9, group: "Investigation & Ops", icon: "flag" },
  { id: "cases", title: "Case Handling", subtitle: "Evidence", minutes: 6, group: "Investigation & Ops", icon: "case" },
  { id: "audit", title: "Audit Docs", subtitle: "Decision logs", minutes: 5, group: "Investigation & Ops", icon: "doc" },
  { id: "research", title: "Research", subtitle: "Red flags", minutes: 6, group: "Investigation & Ops", icon: "globe" },
  { id: "excel", title: "SQL", subtitle: "Reporting", minutes: 5, group: "Tools & Reporting", icon: "sheet" },
  { id: "lexis", title: "LexisNexis", subtitle: "Tools", minutes: 6, group: "Tools & Reporting", icon: "search" },
  { id: "worldcheck", title: "World-Check", subtitle: "Screening", minutes: 6, group: "Tools & Reporting", icon: "globe" },
  { id: "process", title: "Process Improve", subtitle: "Controls", minutes: 7, group: "Tools & Reporting", icon: "chart" },
];

const groups: BagItem["group"][] = ["Core Compliance", "Investigation & Ops", "Tools & Reporting"];

function Icon({ type }: { type: BagItem["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="item-icon">
      {type === "shield" && <path {...common} d="M24 6 38 12v10c0 9-5.8 16.7-14 20C15.8 38.7 10 31 10 22V12L24 6Z" />}
      {type === "search" && (
        <>
          <circle {...common} cx="21" cy="21" r="11" />
          <path {...common} d="m30 30 10 10" />
        </>
      )}
      {type === "chart" && (
        <>
          <path {...common} d="M8 38h32" />
          <path {...common} d="M13 32V20" />
          <path {...common} d="M24 32V12" />
          <path {...common} d="M35 32V18" />
        </>
      )}
      {type === "alert" && (
        <>
          <circle {...common} cx="24" cy="24" r="16" />
          <path {...common} d="M24 14v13" />
          <path {...common} d="M24 34h.1" />
        </>
      )}
      {type === "case" && (
        <>
          <rect {...common} x="9" y="15" width="30" height="22" rx="3" />
          <path {...common} d="M18 15v-4h12v4" />
          <path {...common} d="M9 23h30" />
        </>
      )}
      {type === "doc" && (
        <>
          <path {...common} d="M15 6h13l8 8v28H15z" />
          <path {...common} d="M28 6v9h8" />
          <path {...common} d="M20 24h12" />
          <path {...common} d="M20 31h12" />
        </>
      )}
      {type === "globe" && (
        <>
          <circle {...common} cx="24" cy="24" r="17" />
          <path {...common} d="M7 24h34" />
          <path {...common} d="M24 7c5 5 7 11 7 17s-2 12-7 17" />
          <path {...common} d="M24 7c-5 5-7 11-7 17s2 12 7 17" />
        </>
      )}
      {type === "sheet" && (
        <>
          <rect {...common} x="10" y="8" width="28" height="32" rx="3" />
          <path {...common} d="M10 18h28" />
          <path {...common} d="M19 18v22" />
          <path {...common} d="M29 18v22" />
          <path {...common} d="M10 29h28" />
        </>
      )}
      {type === "flag" && (
        <>
          <path {...common} d="M14 40V8" />
          <path {...common} d="M14 10h20l-3 8 3 8H14" />
        </>
      )}
    </svg>
  );
}

function DeliveryBike() {
  return (
    <svg className="delivery-bike" viewBox="0 0 168 98" aria-hidden="true">
      <path d="M23 66h62" stroke="#efbf32" strokeWidth="4" strokeLinecap="round" opacity=".35" />
      <path d="M40 51h37" stroke="#efbf32" strokeWidth="4" strokeLinecap="round" opacity=".3" />
      <circle cx="52" cy="75" r="15" fill="#242424" />
      <circle cx="52" cy="75" r="6" fill="#8a8f97" />
      <circle cx="132" cy="75" r="15" fill="#242424" />
      <circle cx="132" cy="75" r="6" fill="#8a8f97" />
      <rect x="32" y="36" width="27" height="27" rx="4" fill="#0a8f31" stroke="#1c1c1c" strokeWidth="4" />
      <path d="M68 40 95 38 80 75H59Z" fill="#ffd64a" stroke="#1c1c1c" strokeWidth="5" strokeLinejoin="round" />
      <path d="M95 38h28" stroke="#1c1c1c" strokeWidth="5" strokeLinecap="round" />
      <path d="M111 39 132 75" stroke="#1c1c1c" strokeWidth="5" strokeLinecap="round" />
      <path d="M95 38 52 75" stroke="#1c1c1c" strokeWidth="5" strokeLinecap="round" />
      <path d="M101 28h33" stroke="#1c1c1c" strokeWidth="5" strokeLinecap="round" />
      <path d="M124 28v12" stroke="#1c1c1c" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Page() {
  const [cart, setCart] = useState<Record<string, boolean>>({});
  const selectedItems = useMemo(() => bagItems.filter((item) => cart[item.id]), [cart]);
  const totalMinutes = selectedItems.reduce((sum, item) => sum + item.minutes, 0);

  const toggleItem = (id: string) => {
    setCart((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <main className="app-shell">
      <section className="phone-frame">
        <header className="store-header">
          <div className="logo" aria-label="Blinkit inspired portfolio">
            <span>blink</span>
            <strong>it</strong>
          </div>

          <div className="cart-pill" aria-live="polite">
            <span className="bag-mark" aria-hidden="true" />
            <span>
              {selectedItems.length} ITEMS
              <small>Rs 0</small>
            </span>
          </div>

          <div className="avatar" title="Aneswar Boro">
            AB
          </div>
        </header>

        <section className="hero-card">
          <div className="live-badge">
            <span />
            LIVE ORDER
          </div>
          <div className="hero-copy">
            <p>Order</p>
            <h1>#ANESWAR2026</h1>
            <h2>Financial Crimes | Fraud Prevention | KYC & AML Ops</h2>
            <div className="eta-card">
              <strong>8</strong>
              <span>mins</span>
              <small>TO YOUR TEAM</small>
            </div>
          </div>
          <DeliveryBike />
        </section>

        <section className="profile-strip" aria-label="Contact summary">
          <div>
            <span>Location</span>
            <strong>Gurugram, Haryana</strong>
          </div>
          <div>
            <span>Experience</span>
            <strong>2+ Years</strong>
          </div>
          <div>
            <span>Status</span>
            <strong>Open to Work</strong>
          </div>
        </section>

        <section className="journey-section">
          <h2>Track Order Journey</h2>
          <div className="timeline">
            <span className="scroll-marker" aria-hidden="true">
              <span className="route-icon" />
            </span>
            {journey.map((item) => (
              <article className={`journey-card ${item.tone ?? ""}`} key={item.title}>
                <span className="timeline-dot" aria-hidden="true" />
                <div className="journey-head">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.role}</p>
                  </div>
                  <time>{item.date}</time>
                </div>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="bag-section">
          <h2>Your Bag Items</h2>
          {groups.map((group) => (
            <div className="skill-group" key={group}>
              <h3>{group}</h3>
              <div className="item-grid">
                {bagItems
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const added = Boolean(cart[item.id]);
                    return (
                      <article className={`bag-card ${added ? "added" : ""}`} key={item.id}>
                        <span className="minute-chip">{item.minutes} mins</span>
                        <Icon type={item.icon} />
                        <h4>{item.title}</h4>
                        <p>{item.subtitle}</p>
                        <button type="button" onClick={() => toggleItem(item.id)}>
                          {added ? "ADDED" : "ADD"}
                        </button>
                      </article>
                    );
                  })}
              </div>
            </div>
          ))}
        </section>

        <section className="bill-section">
          <div className="receipt">
            <h2>TOTAL BILL</h2>
            <dl>
              <div>
                <dt>Experience</dt>
                <dd>2+ Years</dd>
              </div>
              <div>
                <dt>Dedication</dt>
                <dd>100%</dd>
              </div>
              <div>
                <dt>Selected Skills</dt>
                <dd>{selectedItems.length || "Ready"}</dd>
              </div>
              <div>
                <dt>Delivery Time</dt>
                <dd>{totalMinutes || 8} mins</dd>
              </div>
            </dl>
            <div className="price-row">
              <span>Open to Work</span>
              <strong>Priceless</strong>
            </div>
            <div className="receipt-actions">
              <a
                className="primary-action"
                href="mailto:aneswarboro01@gmail.com?subject=Hiring%20Inquiry%20for%20Aneswar%20Boro&body=Hi%20Aneswar%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
              >
                Message Aneswar
              </a>
              <a className="secondary-action" href="https://www.linkedin.com/in/aneswar-boro-150672170/?originalSubdomain=in">
                View LinkedIn
              </a>
              <a className="email-action" href="mailto:aneswarboro01@gmail.com">
                aneswarboro01@gmail.com
              </a>
            </div>
          </div>
          <p className="footer-note">Delivered with care by Aneswar Boro</p>
        </section>
      </section>
    </main>
  );
}
