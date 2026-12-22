export const DATE_TIME_ANNOUNCEMENT_TEXT = "Date and time will be announced shortly.";

export const isRegistrationOpen = (programConfig) => {
  if (programConfig?.sessionStatus !== "announced") return false;
  if (!programConfig?.courseStartAt) return false;

  const courseStartDate = new Date(programConfig.courseStartAt);
  if (Number.isNaN(courseStartDate.getTime())) return false;

  return new Date() < courseStartDate;
};

export const isWaitlistMode = (programConfig) => {
  return !isRegistrationOpen(programConfig);
};

export const getPrimaryCtaText = (programConfig) => {
  return isRegistrationOpen(programConfig) ? "Register Here" : "Join Waitlist";
};

export const getSectionCtaText = (programConfig, fallback = "Register Now") => {
  return isRegistrationOpen(programConfig) ? fallback : "Join Waitlist";
};

export const getSessionDisplay = (programConfig) => {
  if (!isRegistrationOpen(programConfig)) return DATE_TIME_ANNOUNCEMENT_TEXT;

  return programConfig?.sessionStatus === "announced" && programConfig?.date
    ? [programConfig.date, programConfig.time].filter(Boolean).join(" - ")
    : DATE_TIME_ANNOUNCEMENT_TEXT;
};
