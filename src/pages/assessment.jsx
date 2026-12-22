import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import {
  propertyLawAssessment,
  PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT,
  selectPropertyLawAssessmentQuestions,
} from "@/constants/Home/assessment";
import styles from "@/styles/Assessment.module.css";
import { trackEvent } from "@/utils/tracking";

const QUESTION_IDS_KEY = "PropertyLawAssessmentQuestionIds";
const ANSWERS_KEY = "PropertyLawAssessmentAnswers";

const getSavedQuestions = () => {
  try {
    const rawIds = sessionStorage.getItem(QUESTION_IDS_KEY);
    if (!rawIds) return null;
    const ids = JSON.parse(rawIds);
    if (!Array.isArray(ids) || ids.length !== PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT) return null;
    if (new Set(ids).size !== PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT) return null;

    const questionsById = new Map(propertyLawAssessment.map((question) => [question.id, question]));
    const questions = ids.map((id) => questionsById.get(id));
    return questions.every(Boolean) ? questions : null;
  } catch {
    return null;
  }
};

export default function AssessmentPage() {
  const router = useRouter();
  const [registration, setRegistration] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const savedRegistration = sessionStorage.getItem("PropertyLawAssessmentRegistration");
      if (!savedRegistration) {
        router.replace("/");
        return;
      }

      setRegistration(JSON.parse(savedRegistration));

      let selectedQuestions = getSavedQuestions();
      if (!selectedQuestions) {
        selectedQuestions = selectPropertyLawAssessmentQuestions();
        sessionStorage.setItem(QUESTION_IDS_KEY, JSON.stringify(selectedQuestions.map((question) => question.id)));
        sessionStorage.removeItem(ANSWERS_KEY);
      }
      setQuestions(selectedQuestions);

      const savedAnswers = sessionStorage.getItem(ANSWERS_KEY);
      if (savedAnswers) {
        const parsedAnswers = JSON.parse(savedAnswers);
        if (parsedAnswers && typeof parsedAnswers === "object") {
          const selectedIds = new Set(selectedQuestions.map((question) => question.id));
          setAnswers(Object.fromEntries(
            Object.entries(parsedAnswers).filter(([questionId, optionIndex]) =>
              selectedIds.has(questionId)
              && Number.isInteger(optionIndex)
              && optionIndex >= 0
              && optionIndex < selectedQuestions.find((question) => question.id === questionId).options.length,
            ),
          ));
        }
      }
    } catch {
      router.replace("/");
    }
  }, [router]);

  const submitAssessment = async (event) => {
    event.preventDefault();
    const unanswered = questions.filter((question) => answers[question.id] === undefined);
    if (unanswered.length) {
      setError(`Please answer all questions. ${unanswered.length} remaining.`);
      document.getElementById(unanswered[0].id)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!registration || questions.length !== PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT) {
      setError("Your assessment could not be loaded. Please return to the registration form.");
      return;
    }

    setSubmitting(true);
    setError("");
    const assessmentAnswers = questions.map((question) => ({
      question_id: question.id,
      question_text: question.question,
      selected_option_id: `option-${answers[question.id] + 1}`,
      selected_answer: question.options[answers[question.id]],
    }));
    const assessmentScore = questions.reduce(
      (sum, question) => sum + (answers[question.id] === question.answer ? 1 : 0),
      0,
    );
    const isWaitlist = registration.registration_mode === "waitlist";
    const registrationPayload = { ...registration };
    delete registrationPayload.registration_mode;
    const payload = {
      ...registrationPayload,
      assessment_answers: assessmentAnswers,
      assessment_score: assessmentScore,
      assessment_total: questions.length,
    };

    try {
      const response = await fetch("/api/property-law/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("We couldn't submit your assessment. Please try again.");
      // Record the conversion only after the registration endpoint confirms success.
      trackEvent("assessment_registration_success", {
        content_name: "Property Law Course Registration",
        registration_mode: isWaitlist ? "waitlist" : "course",
      }, "Lead");
      localStorage.setItem("AssessmentDetails", JSON.stringify({
        name: registration.name,
        email: registration.email,
        score: assessmentScore,
        totalQuestions: questions.length,
        registration_mode: isWaitlist ? "waitlist" : "course",
        programm_date: registration.programm_date,
      }));
      sessionStorage.removeItem("PropertyLawAssessmentRegistration");
      sessionStorage.removeItem(QUESTION_IDS_KEY);
      sessionStorage.removeItem(ANSWERS_KEY);
      router.push("/assessment-thank-you");
    } catch (submitError) {
      setError(submitError.message || "Submission failed. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <div className={styles.logo}>
          <Image src="/assets/home/vls_logo.png" alt="VLS Law Academy" width={64} height={64} priority />
        </div>
        <form className={styles.card} onSubmit={submitAssessment}>
          <p className={styles.eyebrow}>PROPERTY LAW - {PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT} QUESTIONS FROM {propertyLawAssessment.length}</p>
          <h1>Property Law Assessment</h1>
          <p className={styles.intro}>Answer the 8 selected questions. Your questions and answers stay saved in this browser while you complete the assessment.</p>
          <div className={styles.rule} />
          <div className={styles.questions}>
            {questions.map((item, index) => (
              <fieldset className={`${styles.question} ${index === 0 ? styles.featured : ""}`} id={item.id} key={item.id}>
                <legend><span>{String(index + 1).padStart(2, "0")}</span>{item.question}</legend>
                <div className={styles.options}>
                  {item.options.map((option, optionIndex) => (
                    <label className={`${styles.option} ${answers[item.id] === optionIndex ? styles.selected : ""}`} key={option}>
                      <input
                        type="radio"
                        name={item.id}
                        checked={answers[item.id] === optionIndex}
                        onChange={() => setAnswers((current) => {
                          const updated = { ...current, [item.id]: optionIndex };
                          sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(updated));
                          return updated;
                        })}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button className={styles.submit} disabled={submitting || !registration || questions.length !== PROPERTY_LAW_ASSESSMENT_QUESTION_COUNT}>
            {submitting ? "Submitting..." : "Submit Assessment"}
          </button>
          <p className={styles.note}>
            {registration?.registration_mode === "waitlist"
              ? "Complete all 8 questions to join the waitlist."
              : "Complete all 8 questions to submit your course registration."}
          </p>
        </form>
      </div>
    </main>
  );
}
