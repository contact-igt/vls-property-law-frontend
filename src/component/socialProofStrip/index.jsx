"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./styles.module.css";
import CountUp from "react-countup";

// Mounts CountUp only once scrolled into view. Avoids react-countup's
// enableScrollSpy, which creates the instance during render before its
// ref is attached ("target is null or undefined").
const StatNumber = ({ value, suffix, delay }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref}>
      {visible ? (
        <CountUp
          start={0}
          end={value}
          duration={2}
          delay={delay}
          separator={value >= 1000 ? "," : ""}
          suffix={suffix}
        />
      ) : (
        `0${suffix}`
      )}
    </span>
  );
};

const SocialProof = ({ stats }) => {
  const items =
    stats || [
      { id: 1, number: "25+", label: "Bootcamps Conducted" },
      { id: 2, number: "1,200+", label: "Advocates Trained" },
      { id: 3, number: "250+", label: "Judicial Officers Trained" },
      { id: 4, number: "12+", label: "Legal Practice Areas Covered" },
      { id: 5, number: "200+", label: "Hours of Legal Training" },
    ];

  // Parse number and extract suffix/prefix
  const parseNumber = (numStr) => {
    if (!numStr) return { value: 0, suffix: "" };
    
    // Remove commas and extract number
    const cleanStr = numStr.replace(/,/g, "");
    const match = cleanStr.match(/(\d+)(.*)/);
    
    if (match) {
      return {
        value: parseInt(match[1], 10),
        suffix: match[2] || "",
      };
    }
    
    return { value: 0, suffix: "" };
  };

  return (
    <section className={styles.socialProof}>
      <div className="container">
        <div className={styles.statsRow}>
          {items.map((item, index) => {
            const { value, suffix } = parseNumber(item.number);
            
            return (
              <div key={item.id} className={styles.statItem}>
                <div className={styles.statNumber}>
                  <StatNumber value={value} suffix={suffix} delay={index * 0.2} />
                </div>
                <div className={styles.statLabel}>{item.label ?? item.number}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
