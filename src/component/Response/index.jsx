import Button from "@/common/Button";
import styles from "./styles.module.css";
import { useRouter } from "next/router";
import Image from "next/image";

const Response = () => {
  const { pathname, query } = useRouter();
  const isSuccess =
    pathname === "/thank-you" ||
    query?.response === "thank-you" ||
    query?.response === "success";

  return (
    <section className={`pt-5 mt-5 ${styles.responseSection}`}>
      <div className="container">
        <div className={`text-center ${styles.responseIcon}`}>
          <Image
            src={isSuccess ? "/assets/Response/success.png" : "/assets/Response/error.png"}
            alt="icon"
            width={120}
            height={120}
            priority
          />
        </div>
        <div className={`text-center ${styles.responseInfo}`}>
          <h5 className={isSuccess ? styles.successText : styles.errorText}>
            {isSuccess ? "Registration Submitted" : "Submission Failed"}
          </h5>
          <p>
            {isSuccess
              ? "Thank you. Your course registration and assessment have been submitted to VLS."
              : "We could not submit your details. Please try again or contact VLS support."}
          </p>
        </div>
        <div className={`d-flex flex-md-row flex-column justify-content-center gap-3 ${styles.responseCta}`}>
          <Button name="Back to Home" link="/" icon="arrow-left" />
          {!isSuccess && <Button name="Call Support" link="tel:+919500207811" icon="phone" />}
        </div>
      </div>
    </section>
  );
};
export default Response;
