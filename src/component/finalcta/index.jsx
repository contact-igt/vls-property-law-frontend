import { useRef } from "react";
import { DynamicIcon } from "lucide-react/dynamic";
import ContactForm from "@/component/contactform";
import styles from "./styles.module.css";
import { programConfig } from "@/constants/Home";
import { isRegistrationOpen } from "@/utils/programStatus";

const FinalCta = ({ ipAddress, config = programConfig }) => {
  const formWrapRef = useRef(null);
  const activeConfig = config || programConfig;
  const isRegOpen = isRegistrationOpen(activeConfig);
  return (
    <section className={styles.finalCtaSec}>
      <div className="container">
        <div className={styles.ctaContent}>
          <div className={styles.leftContent}>
            <div className={styles.eyebrow}>
              <DynamicIcon name="scale" size={20} />
              <span>{isRegOpen ? "Course Registration" : "Join the Waitlist"}</span>
            </div>

            <h2>
              Property law is one of the fastest-growing legal{" "}
              <span>practice areas in Tamil Nadu.</span>
            </h2>

            <p>Start by understanding how the field actually works.</p>

            <div className={styles.trustBadges}>
              <div className={styles.badge}>
                <DynamicIcon name="video" size={20} />
                <div>
                  <strong>Live course</strong>
                  <span>Interactive learning</span>
                </div>
              </div>
              {isRegOpen && (
                <>
                  <div className={styles.badge}>
                    <DynamicIcon name="calendar" size={20} />
                    <div>
                      <strong>{activeConfig?.date || "Saturday, 2 January 2027"}</strong>
                      <span>Save the date</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className={styles.rightForm} ref={formWrapRef}>
            <div className={styles.formCard}>
              <ContactForm
                ipAddress={ipAddress}
                formId="final_cta_contact_form"
                className={styles.ctaFormShell}
                config={activeConfig}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
