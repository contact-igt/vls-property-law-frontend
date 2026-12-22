import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/Assessment.module.css";

export default function AssessmentThankYouPage() {
  const [details, setDetails] = useState(null);
  useEffect(() => {
    try { setDetails(JSON.parse(localStorage.getItem("AssessmentDetails") || "null")); } catch { setDetails(null); }
  }, []);
  const isWaitlist = details?.registration_mode === "waitlist";
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <div className={styles.logo}><Image src="/assets/home/vls_logo.png" alt="VLS Law Academy" width={64} height={64} priority /></div>
        <section className={`${styles.card} ${styles.thanks}`}>
          <div className={styles.check} aria-hidden="true">✓</div>
          <p className={styles.eyebrow}>{isWaitlist ? "WAITLIST SUBMITTED" : "REGISTRATION SUBMITTED"}</p>
          <h1>{isWaitlist ? "Thank you for joining the waitlist." : "Thank you for registering for the course."}</h1>
          <p className={styles.thanksCopy}>
            {isWaitlist
              ? "Your form and assessment have been recorded. The VLS team will contact you with programme updates."
              : "Your form and assessment responses have been recorded. The VLS team will share course updates using the details you provided."}
          </p>
          <div className={styles.summary}>
            <span>Course</span><strong>Property Law Course</strong>
            {details?.programm_date && <><span>Course date</span><strong>{details.programm_date}</strong></>}
            <span>Status</span><strong>{isWaitlist ? "Waitlisted" : "Submitted"}</strong>
            {details && <><span>Assessment score</span><strong>{details.score} / {details.totalQuestions}</strong></>}
          </div>
          <Link href="/" className={styles.back}>Back to course page</Link>
        </section>
      </div>
    </main>
  );
}
