"use client";

import Button from "@/common/Button";
import styles from "./styles.module.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import Title from "@/common/Title";
import { programConfig } from "@/constants/Home";
import { isRegistrationOpen } from "@/utils/programStatus";
import { useRouter } from "next/router";
import { trackEvent } from "@/utils/tracking";

const ContactForm = ({
  ipAddress,
  formId = "contact_form",
  className = "",
  config = programConfig,
}) => {
  const router = useRouter();

  const activeConfig = config || programConfig;
  const isRegOpen = isRegistrationOpen(activeConfig);

  const getUTM = (key) => {
    if (typeof window === "undefined") return "";
    try {
      return localStorage.getItem(key) || "";
    } catch {
      return "";
    }
  };

  // ---------------- FORM ----------------
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      mobile: "",
      yearsOfPractice: "",
      professional_status: "",
      advisor_call_requested: "",
      preferred_call_time: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Name required").matches(/^[a-zA-Z ]*$/, "Invalid name"),
      email: Yup.string()
        .required("Email required")
        .email("Enter valid email")
        .test(
          "lowercase",
          "Email must be lowercase",
          (v) => !v || v === v.toLowerCase(),
        ),
      mobile: Yup.string()
        .required("Mobile required")
        .matches(/^[0-9]{10}$/, "Invalid mobile number"),
      yearsOfPractice: Yup.string()
        .required("Years of practice required")
        .matches(/^[0-9]{1,2}$/, "Enter valid years"),
      professional_status: Yup.string().required("Professional status required"),
      advisor_call_requested: Yup.string().required("Please select yes or no"),
      preferred_call_time: Yup.string().when("advisor_call_requested", {
        is: "Yes",
        then: (schema) => schema.required("Preferred time to call required"),
        otherwise: (schema) => schema,
      }),
    }),

    onSubmit: async (values) => {
      try {
        trackEvent("assessment_registration_start", { content_name: "Property Law Course Registration" });
        sessionStorage.removeItem("PropertyLawAssessmentQuestionIds");
        sessionStorage.removeItem("PropertyLawAssessmentAnswers");
        const registration = {
          ...values,
          mobile: `+91${values.mobile}`,
          program_type: "Course",
          page_name: activeConfig?.pageName || "property-law",
          programm_date: activeConfig?.date || "TBA",
          registration_mode: isRegOpen ? "course" : "waitlist",
          payment_status: isRegOpen ? "attempted" : "waitlist",
          ip_address: ipAddress || "",
          client_key: "vls_law",
          utm_source: getUTM("utm_source"),
          utm_medium: getUTM("utm_medium"),
          utm_campaign: getUTM("utm_campaign"),
          utm_term: getUTM("utm_term"),
          utm_content: getUTM("utm_content"),
        };
        const response = await fetch("/api/property-law/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(registration),
        });
        const result = await response.json();
        if (!response.ok || !result?.data?.id) throw new Error(result?.message || "Unable to save your registration.");
        sessionStorage.setItem(
          "PropertyLawAssessmentRegistration",
          JSON.stringify({
            ...registration,
            registration_id: result.data.id,
          }),
        );
        router.push("/assessment");
      } catch (error) {
        formik.setStatus(error.message || "Unable to save your registration. Please try again.");
        console.error("Unable to save registration details for assessment", error);
      }
    },
  });

  // ---------------- UI ----------------
  return (
    <div className={`${styles?.formcardbottom} ${className}`} id={formId}>
        <form
          id="contactForm"
          className="contact-form"
          onSubmit={formik.handleSubmit}
        >
          <div className={styles.formtitle}>
              <Title
                title1={isRegOpen ? "Register" : "Join"}
                spantitle={isRegOpen ? "Now" : "Waitlist"}
                subtitle={
                  isRegOpen
                    ? `(${activeConfig?.name || "Property Law Course"})`
                    : `(${activeConfig?.name || "Decoding of Practice"})`
                }
              />
            </div>
            {/* <div className={styles.chipWrap}>
              <div className={styles.chip}>Early Access Enrollment</div>
              <div className={styles.smallText}>Limited seats available</div>
            </div> */}

            <div className={styles.inputgrp}>
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Full name"
                {...formik.getFieldProps("name")}
              />
              {formik.touched.name && formik.errors.name && (
                <small style={{ fontSize: "12px" }}>{formik.errors.name}</small>
              )}
            </div>

            <div className={styles.inputgrp}>
              <label>
                Email<span>*</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Email address"
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email && (
                <small style={{ fontSize: "12px" }}>{formik.errors.email}</small>
              )}
            </div>

            <div className={styles.inputgrp}>
              <label>
                Mobile Number<span>*</span>
              </label>
              <div className="position-relative">
                <input
                  type="text"
                  className={`${styles.inputmobile} form-control `}
                  placeholder="Mobile number"
                  {...formik.getFieldProps("mobile")}
                />
                <input
                  className={`${styles.inputmobilecode} form-control position-absolute`}
                  readOnly
                  value={"+91"}
                />
              </div>
              {formik.touched.mobile && formik.errors.mobile && (
                <small style={{ fontSize: "12px" }}>{formik.errors.mobile}</small>
              )}
            </div>

            <div className={styles.inputgrp}>
              <label>Years of Practice</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 0, 1, 5"
                {...formik.getFieldProps("yearsOfPractice")}
              />
              {formik.touched.yearsOfPractice && formik.errors.yearsOfPractice && (
                <small style={{ fontSize: "12px" }}>{formik.errors.yearsOfPractice}</small>
              )}
            </div>

            <div className={styles.inputgrp}>
              <label htmlFor="professional_status">Professional status</label>
              <select id="professional_status" className="form-select" {...formik.getFieldProps("professional_status")}>
                <option value="">Select your status</option>
                <option>Law student</option>
                <option>Law graduate</option>
                <option>Judicial-service aspirant</option>
                <option>Junior advocate</option>
                <option>Practising advocate</option>
                <option>Other</option>
              </select>
              {formik.touched.professional_status && formik.errors.professional_status && (
                <small style={{ fontSize: "12px" }}>{formik.errors.professional_status}</small>
              )}
            </div>

            <div className={styles.inputgrp}>
              <label>Would you like a free 1-on-1 call with our VLS (Academic Advisor)?</label>
              <div className={styles.choiceGrid}>
                {["Yes", "No"].map((choice) => (
                  <label className={`${styles.choiceCard} ${formik.values.advisor_call_requested === choice ? styles.choiceSelected : ""}`} key={choice}>
                    <input type="radio" name="advisor_call_requested" value={choice} checked={formik.values.advisor_call_requested === choice} onChange={formik.handleChange} />
                    <span>{choice === "Yes" ? "Yes, I'd like a call" : "No"}</span>
                  </label>
                ))}
              </div>
              {formik.touched.advisor_call_requested && formik.errors.advisor_call_requested && (
                <small style={{ fontSize: "12px" }}>{formik.errors.advisor_call_requested}</small>
              )}
            </div>

            {formik.values.advisor_call_requested === "Yes" && (
              <div className={styles.inputgrp}>
                <label>Preferred time to call (required)</label>
                <div className={styles.timeChoices}>
                  {["10:00 AM – 11:00 AM", "11:00 AM – 12:00 PM", "12:00 PM – 1:00 PM", "1:00 PM – 2:00 PM", "2:00 PM – 3:00 PM", "3:00 PM – 4:00 PM", "4:00 PM – 5:00 PM", "5:00 PM – 6:00 PM", "6:00 PM – 7:00 PM"].map((time) => (
                    <label className={`${styles.timeChoice} ${formik.values.preferred_call_time === time ? styles.choiceSelected : ""}`} key={time}>
                      <input type="radio" name="preferred_call_time" value={time} checked={formik.values.preferred_call_time === time} onChange={formik.handleChange} />
                      <span>{time}</span>
                    </label>
                  ))}
                </div>
                {formik.touched.preferred_call_time && formik.errors.preferred_call_time && (
                  <small style={{ fontSize: "12px" }}>{formik.errors.preferred_call_time}</small>
                )}
              </div>
            )}
            {/* <div className={`mt-3 mb-2`}>
              <div className={styles.seatBar}>Seats filling fast</div>
            </div> */}

            <div className={`mt-4 d-md-flex justify-content-center`}>
              <Button
                name="Continue to Assessment"
                isLoading={formik.isSubmitting}
                type={"submit"}
                icon="arrow-right"
                iconPosition={"right"}
              />
            </div>
            {formik.status && <p role="alert">{formik.status}</p>}

            <div className={`mt-3 d-flex justify-content-center`}>
              <p className={styles.bottomNote}>Secure Access</p>
            </div>
        </form>
      </div>
  );
};

export default ContactForm;
